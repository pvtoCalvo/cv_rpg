import type { ProfileResume, ResumeLang } from "./types";

export const site = "https://senior-devops.com";
export const cvPaths = { en: "/", es: "/es/" } as const;

export function pageMetadata(resume: ProfileResume) {
  const { lang, name, headline, certifications, contact } = resume;
  const es = lang === "es";
  const url = site + cvPaths[lang];
  const title = es
    ? `${name} | DevOps, IA, AWS y Kubernetes`
    : `${name} | DevOps, AI, AWS & Kubernetes`;
  const description = es
    ? "Senior DevOps / Platform Engineer en España. Experiencia en AWS, Kubernetes, IA generativa con Claude y OpenAI, despliegue de LLM con GPU y MLOps. CV en PDF."
    : "Senior DevOps / Platform Engineer in Spain. AWS, Kubernetes, generative AI with Claude and OpenAI, GPU inference for LLMs and MLOps. Download my CV.";
  const metadata = {
    description,
    "og:type": "profile",
    "og:title": title,
    "og:description": description,
    "og:url": url,
    "og:locale": es ? "es_ES" : "en_US",
    "og:locale:alternate": es ? "en_US" : "es_ES",
    "og:image": site + "/realm.webp",
    "og:image:alt": es ? "El paisaje pixel art de CV Quest" : "The pixel art landscape of CV Quest",
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": site + "/realm.webp"
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: lang,
    name: title,
    description,
    mainEntity: {
      "@type": "Person",
      "@id": site + "/#person",
      name,
      jobTitle: headline,
      url: site + "/",
      sameAs: ["https://" + contact.linkedin],
      knowsLanguage: ["es", "en"],
      knowsAbout: resume.competencies,
      hasCredential: certifications.map((credential) => ({
        "@type": "EducationalOccupationalCredential",
        name: credential
      })),
      worksFor: { "@type": "Organization", name: "KRAM.PRO", url: "https://kram.pro/" }
    }
  };
  return { title, url, metadata, structuredData };
}

export const metaAttribute = (key: string) => key.startsWith("og:") ? "property" : "name";

export function updateMetadata(resume: ProfileResume) {
  const { lang } = resume;
  const page = pageMetadata(resume);
  document.documentElement.lang = lang;
  document.title = page.title;
  if (location.protocol === "file:") return;

  // Switching language keeps the current quest, section and campaign parameters.
  const current = new URL(location.href);
  current.pathname = cvPaths[lang];
  current.searchParams.delete("lang");
  if (current.href !== location.href) history.replaceState(null, "", current);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", page.url);
  for (const [key, value] of Object.entries(page.metadata)) {
    document.querySelector(`meta[${metaAttribute(key)}="${key}"]`)?.setAttribute("content", value);
  }
  const profile = document.querySelector('script[type="application/ld+json"]');
  if (profile) profile.textContent = JSON.stringify(page.structuredData);
}

export const languages: ResumeLang[] = ["en", "es"];
