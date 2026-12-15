import models from "./models.json";

const store = "cv-quest-wasm-v1";
const block = 64 * 1024 ** 2;
const urlFor = (file: string) => "/models/" + file;
const blocks = (model: typeof models.qwen) => Array.from(
  { length: Math.ceil(model.bytes / block) },
  (_, i) => urlFor(model.file) + "?block=" + i
);

async function openCache() {
  return "caches" in window ? caches.open(store).catch(() => null) : null;
}

export async function cacheState() {
  const cache = await openCache();
  if (!cache) return "empty";
  const urls = new Set((await cache.keys()).map(key => key.url));
  if (!urls.size) return "empty";
  return Object.values(models).flatMap(blocks).every(path => urls.has(location.origin + path))
    ? "ready" : "partial";
}

export async function clearModels() {
  if ("caches" in window) await caches.delete(store);
}

export async function weights(model: typeof models.qwen, signal: AbortSignal, update: (bytes: number) => void) {
  // Large individual Cache Storage entries can fail even with quota available.
  // Keep the blocks as Blobs, avoiding a second ~400 MB JS array buffer.
  const cache = await openCache();
  const keys = blocks(model);
  if (cache) {
    const parts: Blob[] = [];
    for (const key of keys) {
      signal.throwIfAborted();
      const part = await cache.match(key).then(r => r?.blob()).catch(() => null);
      if (!part) break;
      parts.push(part);
    }
    const hit = new Blob(parts);
    if (hit.size === model.bytes) {
      update(hit.size);
      return hit;
    }
  }
  signal.throwIfAborted();
  const response = await fetch(urlFor(model.file), { signal, mode: "same-origin", cache: "no-store" });
  if (!response.ok || !response.body) throw Error("Missing model " + model.file);
  let bytes = 0;
  let previous = -1;
  const stream = response.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      bytes += chunk.byteLength;
      const percent = Math.floor(bytes * 100 / model.bytes);
      if (percent !== previous) update(bytes);
      previous = percent;
      controller.enqueue(chunk);
    }
  }));
  const blob = await new Response(stream).blob();
  if (blob.size !== model.bytes) throw Error("Incomplete model");
  if (cache) {
    for (const [i, key] of keys.entries()) {
      signal.throwIfAborted();
      const part = blob.slice(i * block, (i + 1) * block);
      try {
        await cache.put(key, new Response(part));
      } catch {
        break; // Continue in memory if private browsing or storage limits deny caching.
      }
    }
  }
  return blob;
}
