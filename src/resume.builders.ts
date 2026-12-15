import { candidateData, profileConfigs } from "./resume.data";
import { spanishData } from "./resume.es";
import type {
  CandidateData,
  ExperienceEntry,
  ProfileKey,
  ProfileResume,
  ResumeLang,
  ResumeLength,
  SectionMeta
} from "./types";

const ONE_PAGE_BULLETS_PER_ROLE = 3;

function pickOrderedItems<T>(items: T[], order: number[]): T[] {
  return order.map((index) => items[index]).filter((item) => item !== undefined);
}

function buildExperience(data: CandidateData, length: ResumeLength): ExperienceEntry[] {
  return data.experience.map((role) => ({
    ...role,
    bullets: length === "one_page"
      ? role.bullets.slice(0, role.highlights ? 2 : ONE_PAGE_BULLETS_PER_ROLE)
      : role.bullets
  }));
}

function buildCompetencies(data: CandidateData, profile: ProfileKey): string[] {
  return pickOrderedItems(data.core_competencies, profileConfigs[profile].competencyOrder);
}

export function getSectionOrder(profile: ProfileKey, lang: ResumeLang): SectionMeta[] {
  return profileConfigs[profile].sectionOrder[lang];
}

export function buildProfileResume(
  profile: ProfileKey,
  lang: ResumeLang,
  length: ResumeLength
): ProfileResume {
  const config = profileConfigs[profile];
  const data = lang === "es" ? spanishData : candidateData;

  return {
    profile,
    lang,
    length,
    name: data.name,
    headline: data.headline_base,
    contact: data.contact,
    summary: config.summary[lang],
    impact: data.impact_metrics,
    focusTitle: config.focusTitle[lang],
    focusBullets: config.focusBullets[lang],
    competencies: buildCompetencies(data, profile),
    experience: buildExperience(data, length),
    certifications: data.certifications,
    education: data.education,
    teaching: data.teaching,
    languages: data.languages,
    sectionOrder: getSectionOrder(profile, lang)
  };
}

export const pdfPaths = {
  en: "/Cristo-Abadia-CV-EN.pdf",
  es: "/Cristo-Abadia-CV-ES.pdf"
};

export function buildResumeMarkdown(
  profile: ProfileKey,
  lang: ResumeLang,
  length: ResumeLength
): string {
  const resume = buildProfileResume(profile, lang, length);
  const lines: string[] = [];

  lines.push(`# ${resume.name}`);
  lines.push(`**${resume.headline}**`);
  lines.push("");
  resume.certifications.slice(0, 2).forEach((cert) => lines.push(`- ${cert}`));
  lines.push("");

  const contactLabel = lang === "es" ? "Permiso de trabajo" : "Work authorization";
  const preferenceLabel = lang === "es" ? "Preferencia laboral" : "Work preference";
  const contactSegments = [
    resume.contact.email,
    resume.contact.linkedin,
    `${contactLabel}: ${resume.contact.work_authorization}`
  ];

  if (resume.contact.work_preferences) {
    contactSegments.push(`${preferenceLabel}: ${resume.contact.work_preferences}`);
  }

  lines.push(`- ${contactSegments.join(" | ")}`);
  lines.push("");

  resume.sectionOrder.forEach((section) => {
    lines.push(`## ${section.title}`);

    if (section.id === "summary") {
      resume.summary.forEach((item) => lines.push(`- ${item}`));
    }

    if (section.id === "impact") {
      resume.impact.forEach((item) => lines.push(`- ${item}`));
    }

    if (section.id === "focus") {
      resume.focusBullets.forEach((item) => lines.push(`- ${item}`));
    }

    if (section.id === "experience") {
      resume.experience.forEach((role) => {
        lines.push(`### ${role.role} | ${role.company}`);
        lines.push(`- ${role.dates}`);
        if (role.highlights) {
          lines.push("", `**${role.highlights.title}**`);
          role.highlights.bullets.forEach((bullet) => lines.push(`- ${bullet}`));
          lines.push("", `**${lang === "es" ? "Plataforma y fiabilidad" : "Platform and reliability"}**`);
        }
        role.bullets.forEach((bullet) => lines.push(`- ${bullet}`));
      });
    }

    if (section.id === "skills") {
      resume.competencies.forEach((skill) => lines.push(`- ${skill}`));
    }

    if (section.id === "education") {
      lines.push(`- ${resume.education}`, `- ${resume.teaching}`);
    }

    if (section.id === "certs") {
      const certLabel = lang === "es" ? "Certificaciones" : "Certifications";
      const langLabel = lang === "es" ? "Idiomas" : "Languages";
      lines.push(`- ${certLabel}: ${resume.certifications.slice(2).join(", ")}`);
      lines.push(`- ${langLabel}: ${resume.languages.join(", ")}`);
    }

    if (section.id === "contact") {
      lines.push(`- ${resume.contact.email}`);
      lines.push(`- ${resume.contact.linkedin}`);
      lines.push(`- ${contactLabel}: ${resume.contact.work_authorization}`);
      if (resume.contact.work_preferences) {
        lines.push(`- ${preferenceLabel}: ${resume.contact.work_preferences}`);
      }
    }

    lines.push("");
  });

  return lines.join("\n").trim();
}

export function buildResumeJson(
  profile: ProfileKey,
  lang: ResumeLang,
  length: ResumeLength
): ProfileResume {
  return buildProfileResume(profile, lang, length);
}
