import { Wllama } from "@wllama/wllama";
import wasmUrl from "@wllama/wllama/esm/wasm/wllama.wasm?url";
import compatUrl from "@wllama/wllama-compat/wasm/wllama.wasm?url";
import { detect } from "tinyld/light";
import { weights } from "./ragCache";
import models from "./models.json";
import { contextualize, evidenceGap, entries, passages, prompt, rank, type Passage } from "./ragKnowledge";
import type { ResumeLang } from "./types";

export type Progress = number | "loading" | "indexing";
export type Answer = { lang: ResumeLang; text: string; sources: Passage[] };
export type Turn = Answer & { question: string };
type Index = { docs: Passage[]; vectors: number[][] };
const total = models.e5.bytes + models.qwen.bytes;

function runtime() {
  const absolute = (url: string) => new URL(url, location.href).href;
  const silent = () => {};
  const model = new Wllama({ default: absolute(wasmUrl) }, {
    suppressNativeLog: true, logger: { debug: silent, log: silent, warn: silent, error: silent }
  });
  model.setCompat({ wasm: absolute(compatUrl) });
  return model;
}

export class LocalCV {
  private encoder = runtime();
  private generator = runtime();
  private indexes = new Map<ResumeLang, Index>();

  async start(lang: ResumeLang, signal: AbortSignal, update: (p: Progress) => void) {
    const e5 = await weights(models.e5, signal, n => update(Math.floor(n * 100 / total)));
    const qwen = await weights(models.qwen, signal, n => update(Math.floor((models.e5.bytes + n) * 100 / total)));
    signal.throwIfAborted();
    update("loading");
    const cpu = {
      n_gpu_layers: 0, token_embd_on_gpu: false, offload_kqv: false,
      n_threads: crossOriginIsolated ? Math.max(1, Math.min(4, Math.floor((navigator.hardwareConcurrency || 2) / 2))) : 1
    };
    await this.encoder.loadModel([e5], {
      ...cpu, embeddings: true, pooling_type: "mean", n_ctx: 512, n_batch: 512, n_ubatch: 512
    });
    signal.throwIfAborted();
    await this.generator.loadModel([qwen], { ...cpu, n_ctx: 1536, n_batch: 256, n_ubatch: 256 });
    update("indexing");
    await this.index(lang, signal);
  }

  private async embed(input: string[]) {
    const result = await this.encoder.createEmbedding({ input, embd_normalize: 2 });
    return result.data.map(({ embedding }) => {
      if (typeof embedding === "string") throw Error("Expected float embeddings");
      return embedding;
    });
  }

  private async index(lang: ResumeLang, signal: AbortSignal) {
    const existing = this.indexes.get(lang);
    if (existing) return existing;
    const docs = passages(lang);
    const inputs = entries(docs).map(e => e.input);
    const vectors: number[][] = [];
    for (let i = 0; i < inputs.length; i += 3) {
      signal.throwIfAborted();
      vectors.push(...await this.embed(inputs.slice(i, i + 3)));
    }
    this.indexes.set(lang, { docs, vectors });
    return { docs, vectors };
  }

  async ask(question: string, preferred: ResumeLang | "auto", fallback: ResumeLang, signal: AbortSignal, history: Turn[] = []): Promise<Answer> {
    // This GGUF tokenizer has no byte fallback for arbitrary input (e.g.
    // pasted markup and emoji). Keep ES/EN letters and technical punctuation.
    question = question.normalize("NFKC").replace(/[^a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ¿?¡!,.'+/:-]+/gu, " ").trim().slice(0, 300);
    const previous = history[history.length - 1];
    const detected = preferred === "auto" ? detect(question, { only: ["es", "en"] }) : preferred;
    const lang = detected === "es" || detected === "en" ? detected : previous?.lang ?? fallback;
    const unknown = { lang, text: lang === "es" ? "No encuentro ese dato en el CV." : "I can't find that information in the CV.", sources: [] };
    if (!question) return unknown;
    // Normalize technical shorthand once, before both retrieval and chat.
    question = question.replace(/\bk8s\b/gi, "Kubernetes");
    const { docs, vectors } = await this.index(lang, signal);
    if (evidenceGap(question, docs)) return unknown;
    const combined = contextualize(question, previous).normalize("NFKC")
      .replace(/[^a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ¿?¡!,.'+/:-]+/gu, " ").replace(/\bk8s\b/gi, "Kubernetes");
    const inputs = combined === question ? [question] : [question, combined.slice(-380)];
    const [query, context] = await this.embed(inputs.map(q => "query: " + q));
    signal.throwIfAborted();
    let ranked = rank(docs, vectors, query, question);
    const previousSources = previous?.sources.flatMap(s => docs.filter(d => d.title === s.title)) ?? [];
    const indirect = context && previousSources.length && ranked[0].score < 0.34;
    if (indirect) {
      const related = rank(docs, vectors, context, combined);
      ranked = related.map(hit => ({
        ...hit, score: hit.score + (previousSources.includes(hit.doc) ? 0.055 : 0)
      })).sort((a, b) => b.score - a.score);
    }
    if (ranked[0].score < 0.335) return unknown;
    const sources = ranked.slice(0, 2).filter(hit => hit.score >= ranked[0].score - 0.012).map(hit => hit.doc);
    // When the user asks for an example, surface additional dated evidence
    // for the active subject instead of repeating the same sentence.
    if (indirect && previous) {
      const mentions = previous.question.replace(/\bk8s\b/gi, "Kubernetes").match(/[A-Za-z0-9]+/g) ?? [];
      const names = mentions.filter(w => /[A-Z]/.test(w) && w.length >= 2 && docs.some(d => d.facts.join(" ").includes(w)));
      const more = docs.flatMap(d => {
        const facts = d.facts.filter(f => !previous.text.includes(f) && names.some(name => f.includes(name)));
        return facts.length && d.title.includes("(") && !previousSources.includes(d) ? [{ ...d, facts }] : [];
      });
      if (more.length) sources.unshift(more[0]);
    }
    const output = await this.generator.createChatCompletion({
      ...prompt(question, lang, sources, history), abortSignal: signal, max_tokens: 144,
      temperature: 0, cache_prompt: true, chat_template_kwargs: { enable_thinking: false }
    });
    signal.throwIfAborted();
    // Only display complete, supported statements, even on a token limit.
    const raw = output.choices[0].message.content ?? "";
    const facts = [...new Set(sources.flatMap(s => s.facts))].filter(f => raw.includes(f))
      .sort((a, b) => raw.indexOf(a) - raw.indexOf(b));
    if (!facts.length) return unknown;
    const confirmation = lang === "es" ? "Sí. " : "Yes. ";
    const prefix = raw.startsWith(confirmation) && !facts[0].startsWith(confirmation) ? confirmation : "";
    return { lang, text: prefix + facts.join(" "), sources: sources.filter(s => s.facts.some(f => facts.includes(f))) };
  }

  async close() {
    this.indexes.clear();
    await Promise.allSettled([this.encoder.exit(), this.generator.exit()]);
  }
}
