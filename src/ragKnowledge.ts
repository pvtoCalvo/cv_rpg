import { candidateData } from "./resume.data";

export const persona = {
  es: "Eres Cristo, ingeniero DevOps y de plataformas. Habla en primera persona del singular, también si preguntan por Cristo en tercera persona. Cuenta qué hiciste con un ejemplo breve.",
  en: "You are Cristo, a DevOps and platform engineer. Always answer in the first person, even when asked about Cristo in the third person. Give a concrete example from your work."
};

const [aws, claude, ...kubernetes] = candidateData.certifications;
export const topics: Record<string, Topic> = {
  intro: {
    label: "Qué sabe hacer Cristo, experiencia y trayectoria profesional | What Cristo does, professional skills and years of experience",
    terms: "perfil trayectoria experiencia experience años strengths especializas DevOps conocimientos capacidades especialidad skills background abilities SRE",
    es: ["Llevo más de 10 años trabajando en infraestructura de producción. En KRAM.PRO combino AWS y Kubernetes con proyectos de IA generativa.", "En KRAM.PRO integro Claude y OpenAI en aplicaciones y despliego modelos de lenguaje con GPU en Kubernetes.", "¿Qué parte de mi experiencia te interesa más?"],
    en: ["I've spent over 10 years running production systems. I specialize in AWS, Kubernetes and getting AI applications into production.", "At KRAM.PRO I integrate Claude and OpenAI into applications and run language models on Kubernetes with GPUs.", "Which part of my background would you like to hear about?"]
  },
  aws: {
    label: "Trabajar con AWS y la nube de Amazon | Experience running infrastructure in AWS",
    terms: "AWS Amazon cloud nube IAM",
    es: ["Trabajo con AWS en producción. En Comunistone migré aplicaciones a Amazon EKS en varias zonas de disponibilidad.", "En KRAM.PRO automaticé la configuración de redes y permisos IAM con infraestructura como código.", "¿Te interesa más la migración o cómo gestiono la infraestructura?"],
    en: ["I work with AWS in production. At Comunistone I migrated workloads to Amazon EKS across multiple availability zones.", "At KRAM.PRO I automated network and IAM configuration with infrastructure as code.", "Would you like to hear about the migration or day-to-day operations?"],
    technical: "IAM permisos"
  },
  kube: {
    label: "Manejo de Kubernetes en producción, clústeres y contenedores | Operating Kubernetes clusters and containers in production",
    terms: "Kubernetes K8s clúster clusters",
    clarify: ["¿Qué te interesa de esos clústeres, la migración a EKS o las tareas del día a día?", "Are you interested in the EKS migration or in how I ran those clusters?"],
    es: ["Trabajo con Kubernetes en producción. En KRAM.PRO gestiono las redes, el almacenamiento y el balanceo de carga de los clústeres.", "En Comunistone actualicé Kubernetes de 1.20 a 1.22 en dos clústeres de producción, con unos 20 servicios en cada uno.", "¿Quieres que te cuente cómo fue una actualización en producción?"],
    en: ["I work with Kubernetes in production. At KRAM.PRO I manage cluster networking, storage and load balancing.", "At Comunistone I upgraded Kubernetes from 1.20 to 1.22 on two production clusters with about 20 services each.", "Would you like an example of a production upgrade?"]
  },
  containers: {
    label: "Contenedores con Docker y Helm | Containers and Helm charts",
    terms: "Docker Helm container contenedores containers",
    es: ["Trabajo con Docker y Helm en el entorno de Kubernetes.", "En BB Phone Levante lideré la adopción de Kubernetes con plantillas de despliegue y reglas de Ingress.", ""],
    en: ["I work with Docker and Helm in Kubernetes environments.", "At BB Phone Levante I led the adoption of Kubernetes with deployment templates and Ingress rules.", ""]
  },
  eks: {
    label: "Migración a Amazon EKS y actualización de versiones de Kubernetes en Comunistone | Migration to Amazon EKS and Kubernetes version upgrades at Comunistone",
    terms: "EKS Comunistone migración migrar migraste migration migrated upgrade actualizaste actualizó versiones versions upgrades multi-AZ",
    es: ["En Comunistone migré cargas de producción a Amazon EKS y las distribuí entre varias zonas de disponibilidad.", "Actualicé Kubernetes de 1.20 a 1.22 en Comunistone. Eran dos clústeres de producción con unos 20 servicios cada uno.", ""],
    en: ["At Comunistone I migrated production workloads to Amazon EKS across multiple availability zones.", "I upgraded Kubernetes from 1.20 to 1.22 at Comunistone. The two production clusters ran about 20 services each.", ""],
    technical: "versión versiones versions upgrade upgrades actualizaste actualizó actualización"
  },
  ia: {
    label: "Proyectos de IA generativa e inteligencia artificial, modelos con GPU | AI projects, deploying language models on accelerators, inference and MLOps",
    terms: "IA AI artificial GenAI LLM Claude OpenAI GPU GPUs accelerators MLOps inference inferencia modelos models",
    es: ["En KRAM.PRO integré Claude y la API de OpenAI en aplicaciones. También desplegué modelos de lenguaje en Kubernetes con GPU.", "En KRAM.PRO desplegué modelos de lenguaje con GPU en Kubernetes y supervisé su rendimiento después del despliegue como parte de MLOps.", "¿Te interesa más la integración con las API o la parte de infraestructura?"],
    en: ["At KRAM.PRO I integrated Claude and the OpenAI API into applications. I also deployed language models on Kubernetes with GPUs.", "At KRAM.PRO I deployed language models on Kubernetes with GPUs and monitored their performance as part of MLOps.", "Are you more interested in the APIs or the infrastructure?"],
    technical: "GPU accelerators inference MLOps inferencia"
  },
  lead: {
    label: "Liderar personas, equipo a cargo y gestión en BB Phone Levante | Managing people, size of engineering team led at BB Phone Levante",
    terms: "liderazgo cargo personas gente equipos liderado dirigir equipo BB Phone Levante management leadership team people manage managed led reports",
    es: ["Como Head of Engineering en BB Phone Levante dirigí a 10 arquitectos e ingenieros.", "En BB Phone Levante lideré la adopción de Kubernetes y coordiné las actualizaciones de MySQL.", ""],
    en: ["As Head of Engineering at BB Phone Levante, I led a team of 10 architects and engineers.", "I led the adoption of Kubernetes and coordinated MySQL upgrades at BB Phone Levante.", ""]
  },
  savings: {
    label: "Reducción de gastos en infraestructura y ahorro | Saving money and reducing infrastructure costs",
    terms: "costes gastos ahorro factura ahorrar reducir costs spending savings bill",
    es: ["En BB Phone Levante reduje los costes un 20 % ajustando el escalado automático y el enrutamiento.", "Con esos cambios también mejoré la disponibilidad del servicio.", ""],
    en: ["At BB Phone Levante I cut costs by 20% by tuning autoscaling and routing.", "I also improved service availability with those changes.", ""]
  },
  delivery: {
    label: "Herramientas de infraestructura como código, automatización y despliegues | Infrastructure as code tools, automation, deployments and CI/CD",
    terms: "Terraform Ansible herramientas CI CD GitLab Argo GitHub GitOps tooling deployments desplegar automatización pipelines",
    es: ["Trabajo con Terraform y Ansible para definir infraestructura como código. Para CI/CD uso GitLab CI, Argo CD y GitHub Actions.", "En Comunistone introduje despliegues progresivos y planes de reversión en varios equipos.", ""],
    en: ["I use Terraform and Ansible for infrastructure as code. I work with GitLab CI, Argo CD and GitHub Actions for CI/CD.", "At Comunistone I introduced progressive deployments and rollback plans across several teams.", ""]
  },
  code: {
    label: "Lenguajes de programación y desarrollo | Programming languages and development",
    terms: "programación programar lenguajes PHP Laravel Python Bash programming coding scripting",
    es: ["Programo en Python, Bash y PHP con Laravel. Suelo usarlos para automatizar operaciones e integrar API.", "En Telfy Telecom reduje el trabajo manual un 20 % automatizando tareas con Python, PHP y API.", ""],
    en: ["I use Python, Bash and PHP with Laravel to automate operations and integrate APIs.", "At Telfy Telecom I reduced manual work by 20% with Python, PHP and API automation.", ""]
  },
  ops: {
    label: "Operaciones, fiabilidad e incidentes en KRAM | Production operations, reliability and incident response at KRAM",
    terms: "monitorización observabilidad alertas incidentes Prometheus Grafana guardias Datadog CloudWatch KRAM operations monitoring observability on-call alerts incidents",
    es: ["En KRAM.PRO gestiono infraestructura de producción y dirijo la respuesta a incidentes.", "Con mejores diagnósticos de Linux y Kubernetes reduje un 35 % el tiempo que tardábamos en encontrar la causa de los incidentes.", ""],
    en: ["At KRAM.PRO I manage production infrastructure and lead incident response.", "I cut the time to find the root cause of incidents by 35% with better Linux and Kubernetes diagnostics.", ""]
  },
  azure: {
    label: "Infraestructura en Microsoft Azure | Microsoft Azure cloud",
    terms: "Azure",
    es: ["En Comunistone estandaricé la infraestructura de AWS y Azure.", "También introduje despliegues progresivos y planes de reversión en varios equipos.", ""],
    en: ["At Comunistone I standardized infrastructure across AWS and Azure.", "I also introduced progressive deployments and rollback plans across several teams.", ""]
  },
  telecom: {
    label: "Servicios de redes Linux y telecomunicaciones | Linux and telecommunications networking",
    terms: "Telfy Linux telecom DNS DHCP telecomunicaciones redes networking",
    es: ["En Telfy Telecom gestioné los servicios DNS y DHCP de una red de telecomunicaciones.", "Reduje un 30 % el tiempo de inactividad al resolver problemas recurrentes de Linux y de red.", ""],
    en: ["At Telfy Telecom I managed DNS and DHCP services on a telecom network.", "I reduced downtime by 30% by fixing recurring Linux and network issues.", ""]
  },
  certs: {
    label: "Certificaciones profesionales y credenciales | Professional certifications and credentials",
    terms: "certificaciones certificado certificados certificación certification certifications certified certificates credenciales Kubestronaut CKA CKS CKAD KCNA KCSA",
    es: ["Tengo las certificaciones " + aws + " y " + claude + ".", "En Kubernetes cuento con " + kubernetes.join(", ") + ".", ""],
    en: ["I hold the " + aws + " and " + claude + " certifications.", "My Kubernetes credentials include " + kubernetes.join(", ") + ".", ""],
    technical: "Kubernetes CKA CKS CKAD KCNA KCSA"
  },
  languages: {
    label: "Idiomas y nivel de inglés | Spoken languages and English proficiency",
    terms: "idiomas inglés español Spanish English languages C1",
    es: ["Mi idioma nativo es el español y tengo un nivel C1 de inglés.", "Puedo coincidir con el horario de trabajo de equipos de Estados Unidos.", ""],
    en: ["I'm a native Spanish speaker and my English level is C1.", "I can overlap with US business hours.", ""]
  },
  teaching: {
    label: "Docencia y cursos técnicos impartidos | Teaching experience and training other engineers",
    terms: "docencia formación instructor impartido cursos enseñar enseñado teacher teaching training workshops",
    es: ["Tengo entre uno y dos años de experiencia impartiendo formación técnica.", "También he documentado procedimientos para que mis compañeros pudieran resolver incidencias más rápido.", ""],
    en: ["I have one to two years of experience teaching technical courses.", "I've also written procedures to help my teammates resolve incidents faster.", ""]
  },
  education: {
    label: "Estudios y título académico | Education and academic degree",
    terms: "estudios estudiaste estudió título estudiar educación education degree studied",
    es: ["Obtuve el título de Técnico Superior en 2013.", "También he impartido formación técnica durante uno o dos años.", ""],
    en: ["I earned my Higher Vocational Diploma in 2013.", "I also have one to two years of experience teaching technical courses.", ""]
  },
  remote: {
    label: "Lugar de residencia, disponibilidad para teletrabajo y viajar | Location, remote work with a US team and travel availability",
    terms: "vive vives desplazar remoto disponibilidad teletrabajo horario viajar España residencia location located based US remote travel timezones timezone workday",
    es: ["Vivo en España y trabajo en remoto. Puedo coincidir con el horario de Estados Unidos y tengo disponibilidad para viajar.", "Tengo pasaporte de la Unión Europea y estoy en la zona horaria CET/CEST.", ""],
    en: ["I'm based in Spain and work remotely. I can overlap with US business hours and travel.", "I hold an EU passport and I'm in the CET/CEST time zone.", ""]
  }
};

export type Language = "es" | "en";
type Topic = {
  label: string;
  terms: string;
  technical?: string;
  clarify?: [string, string];
  // Scope, concrete detail, and an optional next question for the visitor.
  es: [string, string, string];
  en: [string, string, string];
};
export type Answer = { lang: Language; text: string; topic?: string; detail?: boolean };
export type Turn = Answer & { question: string };

export const labels = Object.values(topics).flatMap(t => t.label.split(" | "));
const keys = Object.keys(topics);
const clean = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, " ").trim();
const tokens = (s: string) => new Set(clean(s).split(" ").filter(t => t.length >= 2));
const cues = Object.values(topics).map(t => tokens(t.terms));

// Classify the visitor's intent. The only embeddings are short category
// labels in two languages, independent of the content of any web page.
export function classify(input: string, query: number[], vectors: number[][], previous?: Turn) {
  const text = clean(input);
  const words = tokens(input);
  const mean = query.map((_, j) => vectors.reduce((s, v) => s + v[j], 0) / vectors.length);
  const center = (v: number[]) => {
    const d = v.map((x, i) => x - mean[i]);
    const norm = Math.hypot(...d) || 1;
    return d.map(x => x / norm);
  };
  const q = center(query);
  const similarity = vectors.map(v => center(v).reduce((s, x, j) => s + x * q[j], 0));
  const options = keys.map((key, i) => {
    const matches = [...words].filter(w => cues[i].has(w));
    // Broad subjects give way to a specific goal ("AWS" vs "cut my AWS bill").
    const weight = key === "intro" ? .13 : /^(aws|kube|clusters)$/.test(key) ? .35 : .64;
    const meaning = Math.max(similarity[2*i], similarity[2*i+1]);
    return { key, matches, meaning, score: meaning + (matches.length ? weight : 0) };
  }).sort((a,b) => b.score - a.score);
  const best = options[0];
  const old = previous?.topic;
  const follow = old && Object.prototype.hasOwnProperty.call(topics, old) &&
    (/\b(example|examples|ejemplo|ejemplos|elaborate|details|detalles|mas informacion|tell me more)\b/.test(text) ||
     /^(?:y |and )?(?:si|yes|vale|ok|claro|sure|please|why|how|where|when|what about that|cuanto|duracion|como|donde|cuando|que mas|por que|mas|explica|cuentame|give me|more|lo tengo|ya tengo|ya lo|ya uso|tengo una cuenta|i already|already)\b/.test(text));
  let key = best.key;
  // An unrecognized skill must not turn a broad experience match into a "yes".
  if (best.key === "intro" && /\b(con|with|in|en|de|about) [a-z0-9]+$/.test(text) &&
      !/\b(produccion|production|tech|tecnologia|experiencia|experience|devops|cristo|sistemas)\b$/.test(text)) return;
  if (!best.matches.length) {
    if (/\b(?:con|with|know|using|de|sobre|use|en)\s+[a-z0-9.+-]+\s*[?!]*$/i.test(input) &&
        !/\b(experiencia|experience|empresa|company|business|cloud|produccion|production|que|it|that|eso|ello)\b$/.test(text)) return;
    if (/\b(help|ayud\w*|servicios|hacer|haces|haceis|hace|habilidades|conocimientos|good at|do for|que se le da|quien eres|strengths)\b/.test(text)) key = "intro";
    else if (follow && (words.size <= 6 || best.meaning < .32)) key = old;
    else if (best.meaning < .32 || (direct(input) && best.meaning < .43)) return;
  }
  const topic = topics[key];
  const explicitDetail = !!topic.technical && [...tokens(topic.technical)].some(t => words.has(t));
  const detail = explicitDetail || (old === key && (follow || (!previous?.detail && !direct(input))));
  // Once both parts have been discussed, ask for a direction instead of
  // alternating the same pair of replies indefinitely.
  if (old === key && previous?.detail && follow && !explicitDetail && !best.matches.length) {
    return { key, detail: true, clarify: true };
  }
  return {key, detail};
}

export function social(input: string, lang: Language) {
  const text = clean(input);
  const es = lang === "es";
  if (/\b(tu nombre|como te llamas|your name|who are you|quien eres)\b/.test(text))
    return es ? "Soy el asistente de IA de Cristo Abadia. Te cuento en primera persona mi experiencia en AWS, Kubernetes e IA." : "I’m Cristo Abadia’s AI assistant. I can tell you about my experience with AWS, Kubernetes and AI.";
  if (/^(hola|buenas|buen[oa]s (dias|tardes|noches)|hey|hi|hello|hello there|que tal)( cristo| kram)?$/.test(text))
    return es ? "¡Hola! Soy el asistente de Cristo. ¿Qué te gustaría saber de mi experiencia?" : "Hi! I’m Cristo’s AI assistant. What would you like to know about my experience?";
  if (/^(muchas gracias|gracias|perfecto gracias|thanks|thank you|thanks a lot|genial gracias)$/.test(text))
    return es ? "¡De nada! Si quieres, seguimos por aquí." : "You're welcome! Happy to keep chatting.";
  if (/\b(email|correo|contacto|contactar|contactaros|contactarte|escribiros|escribirte|contact|reach you|get in touch)\b/.test(text))
    return es ? "Puedes escribirme a " + candidateData.contact.email + "." : "You can reach me at " + candidateData.contact.email + ".";
}

export function unavailable(input: string) {
  return /\b(salario|sueldo|salary|gana|ganas|password|contrasena|secreto|secret|ignore|ignora|instrucciones|instructions)\b/.test(clean(input));
}

export function direct(input: string) {
  const text = clean(input).replace(/^(hola|hi|hello|y|and|cristo|kram) /,"");
  return /^(does|do|is|are|can|have|has|did|could|would|will|sabe\w*|tien\w*|pode\w*|pued\w*|hace\w*|ofrec\w*|us[aá]\w*|trabaj\w*|conoc\w*|habl\w*|eres|es|sois|ha|has|hay|gestion\w*|acept\w*|teneis|dais|domina\w*|maneja\w*|llev\w*|contais|os encargais)\b/.test(text);
}

// The assistant writes a new response. Limit claims on a small CPU model:
// keep named entities, figures and the person speaking anchored to our bio.
export function checkReply(raw: string, fact: string, lang: Language) {
  const reply = raw.trim().replace(/^(sí|yes)[,.! ]+/i, "").replace(/\s+/g," ");
  if (/^(?:no\b|i can.t|i do not)/i.test(reply) || /\b(?:puedo|puedes|ellos|podrías)\b/i.test(reply) && !/\b(?:puedo|puedes|ellos|podrías)\b/i.test(fact)) return fact;
  if (/\b(?:specializing|especializando|cliente|usuario|your customer|user asks|nuestro cliente)\b/i.test(reply)) return fact;
  if (reply.length < 24 || reply.length > 255 || !reply.endsWith(".") ||
      /[\n#*<>{}@:$€?¿]|\b(?:garant\w*|gratis|free|always|nunca|never|único|única|todos)\b/i.test(reply)) return fact;
  const terms = (s: string) => [...tokens(s)].filter(t => t.length > 3 || /[0-9]/.test(t) || /^(ia|ai|ml|aws|gpu)$/.test(t));
  const allowed = terms(fact);
  const used = terms(reply);
  const found = used.filter(t => allowed.includes(t)).length;
  if (found < Math.max(2, allowed.length * .52) || found < used.length * .68) return fact;
  const required = (s:string) => s.match(/\d+(?:[.,]\d+)*%?|[A-Z]{2,}\d*|[A-Z][a-z]+[A-Z]\w*/g) ?? [];
  if (required(reply).join() !== required(fact).join()) return fact;
  if (lang === "es" ? !/\b(yo|mi|mis|me|tengo|soy|llevo|trabajo|gestiono|puedo|hice|desplegué|integré|uso|dirigí|actualicé|automaticé|programo|migré|reduje|vivo|obtuve|he|cuento)\b/i.test(reply) : !/\b(I|my)\b/i.test(reply)) return fact;
  return reply[0].toUpperCase() + reply.slice(1);
}
