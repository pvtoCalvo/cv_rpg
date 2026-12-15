import { Wllama } from "@wllama/wllama";
import wasmUrl from "@wllama/wllama/esm/wasm/wllama.wasm?url";
import compatUrl from "@wllama/wllama-compat/wasm/wllama.wasm?url";
import { detect } from "tinyld/light";
import { weights } from "./ragCache";
import models from "./models.json";
import { classify, checkReply, direct, labels, persona, social, topics, unavailable, type Language, type Turn, type Answer } from "./ragKnowledge";
export type { Turn, Answer } from "./ragKnowledge";

export type Progress = number | "loading" | "indexing";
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
  private vectors?: number[][];

  async start(_lang: Language, signal: AbortSignal, update: (p: Progress) => void) {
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
    await this.generator.loadModel([qwen], { ...cpu, n_ctx: 2048, n_batch: 256, n_ubatch: 256 });
    update("indexing");
    this.vectors = [];
    for (let i=0; i<labels.length; i+=4) {
      signal.throwIfAborted();
      this.vectors.push(...await this.embed(labels.slice(i, i + 4)));
    }
  }

  private async embed(input: string[]) {
    const result = await this.encoder.createEmbedding({ input: input.map(s => "query: " + s), embd_normalize: 2 });
    return result.data.map(({ embedding }) => {
      if (typeof embedding === "string") throw Error("Expected float embeddings");
      return embedding;
    });
  }

  async ask(question: string, preferred: Language | "auto", fallback: Language, signal: AbortSignal, history: Turn[] = []): Promise<Answer> {
    const last = history[history.length - 1];
    const previous = history.slice(-3).reverse().find(turn => turn.topic);
    const input = question.normalize("NFKC").replace(/[^a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ¿?¡!,.'+/:-]+/gu, " ").trim()
      .slice(0, 300).replace(/\bk8s\b/gi, "Kubernetes");
    const detected = /[¿¡ñáéíóú]|\b(que|con|quiero|tengo|una|trabajas|haceis|hacemos|trabajais|sabes|sabe|hola|gracias|si|puedo|puedes|necesito|cuanto|aceptais|tienes)\b/i.test(input)
      ? "es" : /\b(what|how|where|your|you|can|hello|hi|thanks|yes|does|with|he)\b/i.test(input)
      ? "en" : detect(input, {only:["es","en"]});
    const lang = preferred === "auto" ? (detected || last?.lang || fallback) as Language : preferred;
    const es = lang === "es";
    const smallTalk = social(input, lang);
    if (smallTalk) return { lang, text: smallTalk };
    const unknown = { lang, text: es ? "No tengo ese dato en mi CV. ¿Quieres que te cuente algo sobre mi experiencia profesional?" : "I don’t have that information in my CV. Would you like to hear about my professional experience?" };
    if (!input || !this.vectors || unavailable(input)) return unknown;
    const [query] = await this.embed([input]);
    signal.throwIfAborted();
    const plan = classify(input, query, this.vectors, previous);
    if (!plan) return unknown;
    const {key, detail} = plan;
    const [scope, example, next] = topics[key][lang];
    if (plan.clarify) {
      const prompts = topics[key].clarify;
      const text = prompts?.[es ? 0 : 1] || (es ? "¿Qué parte te gustaría que concretara?" : "Which part would you like me to expand on?");
      return {lang, topic: key, text, detail: true};
    }
    const fact = detail ? example : scope;
    const messages = [
      { role: "system" as const, content: persona[lang] + (es
        ? " Responde en español, de forma directa y natural. Explica el dato indicado en una o dos frases. No saludes ni añadas preguntas, cifras, nombres o promesas."
        : " Answer in English. Explain the given information naturally in one or two short sentences. Do not add greetings, questions, numbers, names or promises.") },
      ...history.slice(-2).flatMap(turn => [
        { role: "user" as const, content: turn.question.slice(0, 140) },
        { role: "assistant" as const, content: turn.text.slice(0, 205) }
      ]),
      { role: "user" as const, content: input + (es ? "\nResponde con tus palabras a partir de este dato: " : "\nAnswer in your own words using this fact: ") + fact }
    ];
    const output = await this.generator.createChatCompletion({
      messages, abortSignal: signal, max_tokens: 96, temperature: 0,
      cache_prompt: true, chat_template_kwargs: { enable_thinking: false }
    });
    signal.throwIfAborted();
    const body = checkReply(output.choices[0].message.content ?? "", fact, lang);
    const yes = direct(input) && !["price","team"].includes(key) && !/\b(example|ejemplo|more|mas)\b/i.test(input);
    const confirm = yes && /^(Trabajamos|Trabajo|Gestionamos|Ofrecemos|Podemos|Tengo|Hablo|Uso|Damos|He |Llevo|We |I )/.test(body);
    const prefix = yes ? (confirm ? (es ? "Sí, " : "Yes, ") : (es ? "Sí. " : "Yes. ")) : "";
    const sentence = confirm && !body.startsWith("I ") ? body[0].toLowerCase() + body.slice(1) : body;
    const followup = next && !detail && !history.slice(-3).some(t => t.text.includes(next)) ? " " + next : "";
    return { lang, topic:key, detail, text: prefix + sentence + followup };
  }

  async close() {
    this.vectors = undefined;
    await Promise.allSettled([this.encoder.exit(), this.generator.exit()]);
  }
}
