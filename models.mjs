// Download during the build. Only server-side requests go to Hugging Face.
import { createHash } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { setTimeout as wait } from "node:timers/promises";
import models from "./src/models.json" with { type: "json" };

const directory = "public/models";
await mkdir(directory, { recursive: true });

async function digest(file) {
  const sha = createHash("sha256");
  for await (const chunk of createReadStream(file)) sha.update(chunk);
  return sha.digest("hex");
}

// This specific E5 export has a [384, 2] token_types.weight tensor but omits
// token_type_count. Insert that uint32 in the GGUF metadata and re-align the
// tensor data to 32 bytes. Both input and output are pinned by SHA-256.
function repairE5(raw) {
  const key = Buffer.from("tokenizer.ggml.token_type_count");
  const field = Buffer.alloc(key.length + 16);
  field.writeBigUInt64LE(BigInt(key.length));
  key.copy(field, 8);
  field.writeUInt32LE(4, key.length + 8);
  field.writeUInt32LE(2, key.length + 12);
  const head = raw.subarray(0, 24);
  head.writeBigUInt64LE(head.readBigUInt64LE(16) + 1n, 16);
  const end = 6594414;
  const padding = (32 - (end + field.length) % 32) % 32;
  return Buffer.concat([head, field, raw.subarray(24, end), Buffer.alloc(padding), raw.subarray(6594432)]);
}

for (const [id, model] of Object.entries(models)) {
  const target = directory + "/" + model.file;
  if (await digest(target).catch(() => null) === model.sha256) continue;
  const tmp = target + ".part";
  for (let attempt = 1; ; attempt++) {
    try {
      console.log("Preparing", model.file);
      if (process.argv[2]) {
        await pipeline(createReadStream(process.argv[2] + "/" + id + ".gguf"), createWriteStream(tmp));
      } else {
        const response = await fetch(model.url, { signal: AbortSignal.timeout(900000) });
        if (!response.ok) throw Error("Download failed: HTTP " + response.status);
        await pipeline(response.body, createWriteStream(tmp));
      }
      if (id === "e5") {
        if (await digest(tmp) !== model.original) throw Error("Unexpected E5 export");
        await writeFile(tmp, repairE5(await readFile(tmp)));
      }
      if (await digest(tmp) !== model.sha256) throw Error("Invalid SHA-256: " + id);
      await rename(tmp, target);
      break;
    } catch (error) {
      await rm(tmp, { force: true });
      if (attempt === 3 || process.argv[2]) throw error;
      await wait(attempt * 2000);
    }
  }
}
