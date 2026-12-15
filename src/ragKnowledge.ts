import { buildProfileResume } from "./resume.builders";
import type { ResumeLang } from "./types";

export type Passage = { title: string; facts: string[]; topic?: string };

// Each unit has a visible source and one or more verbatim facts from the same
// bilingual data used for the printed CV. Topics describe content for E5 only.
export function passages(lang: ResumeLang): Passage[] {
  const cv = buildProfileResume("hybrid", lang, "extended");
  const es = lang === "es";
  const docs: Passage[] = [];
  function add(title: string, facts: string[], topic?: string) {
    docs.push({ title, facts, topic });
  }
  add(cv.name + " · " + cv.headline, cv.summary,
    es ? "Cristo y sus habilidades profesionales, conocimientos y experiencia." : "Cristo's professional skills, strengths and years of experience in tech.");
  const topics = es
    ? ["Redes y almacenamiento en Kubernetes", "Migraciones a la nube de Amazon AWS, EKS y actualización de Kubernetes",
       "Liderazgo de equipos, personas y gente a mi cargo en ingeniería. Optimización de costes.", "Redes y telecomunicaciones"]
    : ["Kubernetes networking and storage", "Amazon EKS migration and Kubernetes upgrade",
       "People management and team leadership in engineering. Lower cloud spending and costs.", "Telecom networks"];
  for (const [i, job] of cv.experience.entries()) {
    const title = job.company;
    if (job.highlights) add(title + " · " + job.highlights.title, job.highlights.bullets,
      es ? "Experiencia en inteligencia artificial generativa e inferencia con GPUs." : "Generative AI expertise and GPU inference in production.");
    add(title + " · " + job.role + " (" + job.dates + ")", job.bullets.slice(0, 2), topics[i]);
    add(title, job.bullets.slice(2));
  }
  add(es ? "Certificaciones" : "Certifications", [cv.certifications.join(", ")],
    es ? "Certificaciones profesionales de arquitectura de AWS y Claude." : "Professional certificates, cloud credentials and certifications.");
  add(es ? "Idiomas" : "Spoken languages", [cv.languages.join(", ")]);
  add(es ? "Estudios y docencia" : "Education and teaching", [cv.education + ".", cv.teaching],
    es ? "Estudios y título académico" : "Academic studies and training of other engineers");
  add(es ? "Ubicación y disponibilidad" : "Location and availability",
    [cv.contact.work_authorization + ".", cv.contact.work_preferences ?? ""],
    es ? "Vivo en España, puedo trabajar en remoto y desplazarme para viajar." : "He is based in Spain and can travel or work remotely in US business hours.");
  add(es ? "Contacto" : "Contact", [cv.contact.email + " · " + cv.contact.linkedin],
    es ? "Pueden contactar conmigo por correo electrónico y LinkedIn." : "Contact information to reach Cristo via email or LinkedIn.");
  add(cv.focusTitle, cv.focusBullets);
  add(es ? "Lenguajes de programación" : "Programming languages",
    [[cv.competencies[8], cv.competencies[19]].join(", ")]);
  for (let i = 0; i < cv.competencies.length; i += 5) {
    add(es ? "Habilidades técnicas" : "Technical skills", [cv.competencies.slice(i, i + 5).join(", ")]);
  }
  for (const result of cv.impact) add(es ? "Impacto en producción" : "Production impact", [result]);
  return docs;
}

export function asText(doc: Passage) {
  return doc.title + " — " + doc.facts.join(" ");
}

function terms(text: string, query = false) {
  const tokens = text.match(/[\p{L}\p{N}]+/gu) ?? [];
  return new Set(tokens.filter(t => t.length > 3 || (t.length >= 2 && (query || t === t.toUpperCase())))
    .map(t => t.toLowerCase()));
}

export function entries(docs: Passage[]) {
  return docs.flatMap(doc => {
    // Don't let URLs dominate semantic matches for a person's name.
    const text = asText(doc);
    const parts = text.includes("@") && doc.topic ? [] : [text];
    if (doc.topic) parts.push(doc.topic);
    return parts.map(part => ({ doc, input: "passage: " + part }));
  });
}

// Hybrid retrieval. Discount the direction shared across all CV embeddings.
// An IDF bonus helps preserve exact terms such as EKS and version numbers.
export function rank(docs: Passage[], vectors: number[][], query: number[], question: string) {
  const tokens = docs.map(d => terms(asText(d) + " " + (d.topic ?? "")));
  const words = [...terms(question, true)].map(t => ({
    t, weight: Math.log((docs.length + 1) / (1 + tokens.filter(set => set.has(t)).length))
  }));
  const adjusted = query.map((x, j) => x - 0.6 * vectors.reduce((s, v) => s + v[j], 0) / vectors.length);
  const scores = new Map<Passage, number>();
  entries(docs).forEach(({ doc }, i) => {
    const sim = vectors[i].reduce((s, v, j) => s + v * adjusted[j], 0);
    scores.set(doc, Math.max(scores.get(doc) ?? -1, sim));
  });
  return docs.map((doc, i) => {
    const lexical = words.reduce((s, { t, weight }) => s + (tokens[i].has(t) ? weight : 0), 0);
    const score = scores.get(doc)! + 0.011 * lexical;
    return { doc, score };
  }).sort((a, b) => b.score - a.score);
}

export function prompt(question: string, lang: ResumeLang, sources: Passage[]) {
  const es = lang === "es";
  const system = es
    ? "Contesta en español con una o dos frases del CV de Cristo relevantes para la pregunta. Conserva los hechos y las cifras originales."
    : "Answer in English using one or two sentences from Cristo's CV relevant to the question. Preserve original facts and numbers.";
  const messages = [
    {role: "system" as const, content: system},
    {role: "user" as const, content: "CV:\n" + sources.map(asText).join("\n") +
      (es ? "\nPregunta: " : "\nQuestion: ") + question}
  ];
  // Constrained decoding: Qwen can compose an answer from the retrieved
  // evidence, but cannot create new claims, job titles or numbers.
  const words = terms(question, true);
  const hits = sources[0].facts.map(f => [...terms(f)].filter(t => words.has(t)).length);
  const anchors = Math.max(...hits)
    ? sources[0].facts.filter((_, i) => hits[i] === Math.max(...hits))
    : sources[0].facts.slice(0, 2);
  const choices = (facts: string[]) => facts.map(x => JSON.stringify(x)).join(" | ");
  const facts = [...new Set(sources.flatMap(source => source.facts))];
  const multi = sources[0].facts.length >= 3 && !Math.max(...hits);
  const variants = anchors.map((first, i) => {
    const rest = facts.filter(f => f !== first);
    const suffix = rest.length ? ' (" " next' + i + ')' + (multi ? '' : '?') : '';
    return JSON.stringify(first) + suffix;
  });
  const grammar = [
    "root ::= " + variants.join(" | "),
    ...anchors.map((first, i) => {
      const rest = facts.filter(f => f !== first);
      return rest.length ? "next" + i + " ::= " + choices(rest) : "";
    })
  ].join("\n") + "\n";
  return { messages, grammar };
}
