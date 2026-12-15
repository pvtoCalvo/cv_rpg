import { buildProfileResume } from "./resume.builders";
import type { ResumeLang } from "./types";

export type Passage = { title: string; facts: string[]; topic?: string; overview?: boolean };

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
    es ? "Cristo tiene experiencia profesional, habilidades y conocimientos como ingeniero de plataformas." : "Cristo's professional skills, strengths and years of experience in tech.");
  docs[0].overview = true;
  const topics = es
    ? ["Redes y almacenamiento en Kubernetes", "Migraciones a la nube de Amazon AWS, EKS y versiones actualizadas de Kubernetes en producción",
       "Liderazgo de equipos, personas y gente a mi cargo en ingeniería. Optimización de costes.", "Redes y telecomunicaciones"]
    : ["Kubernetes networking and storage", "Amazon EKS migration and Kubernetes upgrade",
       "People management and team leadership in engineering. Lower cloud spending and costs.", "Telecom networks"];
  for (const [i, job] of cv.experience.entries()) {
    const title = job.company;
    // Keep the employer in each answer even if the visitor never opens sources.
    const company = title.split(" / ")[0].replace(/ SL$/, "");
    const atWork = (lines: string[]) => lines.map(line => {
      const verb = line[0].toLowerCase() + line.slice(1);
      return es ? "En " + company + " " + verb : "At " + company + ", I " + verb;
    });
    if (job.highlights) add(title + " · " + job.highlights.title, atWork(job.highlights.bullets),
      es ? "Inteligencia artificial generativa e inferencia con GPUs." : "Generative AI expertise and GPU inference in production.");
    add(title + " · " + job.role + " (" + job.dates + ")", atWork(job.bullets.slice(0, 2)), topics[i]);
    add(title, atWork(job.bullets.slice(2)));
  }
  add(es ? "Certificaciones" : "Certifications", [(es ? "Mis certificaciones incluyen " : "My certifications include ") + cv.certifications.join(", ") + "."],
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
    const score = scores.get(doc)! + 0.011 * lexical + (doc.overview && lexical ? 0.013 : 0);
    return { doc, score };
  }).sort((a, b) => b.score - a.score);
}


type Message = { question: string; text: string; lang: ResumeLang; sources: Passage[] };

// Keep short references in the thread, without letting an unrelated
// question inherit the previous answer. This is language structure only.
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const openQuestion = /^(?:(?:y|and|en|in|a|por|de|para|con) )?(?:que|quien|donde|cuando|como|cual|cuales|cuant[oa]s?|where|when|who|why|how|which|what)\b/;
const clean = (s: string) => fold(s).replace(/[^a-z0-9]+/g, " ").trim();

export function contextualize(question: string, previous?: Message) {
  if (!previous?.sources.length) return question;
  const text = clean(question);
  const reference = /\b(it|that|there|those|them|this|eso|esa|esos|lo|ellos|esto|alli|tambien|mas|more)\b/;
  const short = text.split(" ").length <= 3 && openQuestion.test(text);
  const followup = (short || reference.test(text)) && !/^(?:what|how) about |^y (?:con|en) /.test(text);
  return followup ? previous.question + " " + question : question;
}

export function evidenceGap(question: string, docs: Passage[]) {
  // A new product name or acronym must not silently match an older subject.
  const words = question.match(/[\p{L}\p{N}]+/gu) ?? [];
  const names = words.slice(1).filter(w => /^[A-Z][a-z]{2,}$/.test(w) || /^[A-Z]{2,}[0-9]*$/.test(w));
  const descriptions = fold(docs.map(d => JSON.stringify(d)).join(" "));
  return /[a-z]/.test(question) && names.some(name => !descriptions.includes(fold(name)));
}

export function prompt(question: string, lang: ResumeLang, sources: Passage[], history: Message[]) {
  const es = lang === "es";
  const system = es
    ? "Responde en primera persona como Cristo sobre tu experiencia profesional. Sigue el hilo de la conversación. Si confirmas una pregunta de sí o no, comienza por «Sí.». Da un ejemplo concreto usando solo los hechos proporcionados. Habla en español."
    : "Answer in the first person as Cristo about your work experience. Follow the conversation. Begin with “Yes.” when confirming a yes/no question. Give a concrete example using only the facts provided. Speak English.";
  const messages = [
    { role: "system" as const, content: system },
    ...history.slice(-2).flatMap(turn => [
      { role: "user" as const, content: turn.question.slice(0, 130) },
      { role: "assistant" as const, content: turn.text.slice(0, 135) }
    ]),
    { role: "user" as const, content: (es ? "Hechos" : "Facts") + ":\n" + sources.map(asText).join("\n") +
      (es ? "\nPregunta: " : "\nQuestion: ") + question }
  ];
  // Give the model conversational choices while restricting factual claims
  // to the current source material, even if a past turn contains instructions.
  const words = terms(question, true);
  const hits = sources[0].facts.map(f => [...terms(f)].filter(t => words.has(t)).length);
  const anchors = sources[0].overview && !Math.max(...hits)
    ? [sources[0].facts[0]] : Math.max(...hits)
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
  const affirmative = !openQuestion.test(clean(question)) && !/^(?:quiero|busco|necesito|cuentame|dime|tell|explain|i |we )/.test(clean(question));
  const grammar = [
    'root ::= ' + (affirmative ? '(' + JSON.stringify(es ? "Sí. " : "Yes. ") + ')? ' : '') + 'answer',
    "answer ::= " + variants.join(" | "),
    ...anchors.map((first, i) => {
      const rest = facts.filter(f => f !== first);
      return rest.length ? "next" + i + " ::= " + choices(rest) : "";
    })
  ].join("\n") + "\n";
  return { messages, grammar };
}
