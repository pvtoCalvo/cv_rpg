import { useEffect, useMemo, useRef, useState } from "react";
import { AskCV } from "./AskCV";
import { Icon } from "./Icon";
import { PrintResume } from "./PrintResume";
import { buildProfileResume, buildResumeJson, buildResumeMarkdown, getSectionOrder, pdfPaths } from "./resume.builders";
import { initWebMCP } from "./webmcp";
import { cvPaths, languages, updateMetadata } from "./seo";
import type { ExperienceEntry, ProfileResume, ResumeLang } from "./types";

const sections = [
  { id: "experience", icon: "map", en: "Experience", es: "Experiencia" },
  { id: "skills", icon: "flask", en: "Skills", es: "Habilidades" },
  { id: "achievements", icon: "trophy", en: "Achievements", es: "Logros" },
  { id: "profile", icon: "profile", en: "Profile", es: "Perfil" }
] as const;

const copy = {
  en: {
    skip: "Skip to content", nav: "Résumé", lang: "Language", print: "Download PDF",
    printHint: "Download the one-page CV in English", mail: "Contact me",
    level: "LVL", xp: "Experience", log: "Quest log", quest: "Quest", ongoing: "In progress",
    done: "Completed", later: "Later quests", skills: "Skills unlocked", all: "All skills", general: "Containers and scripting",
    specialty: "Generative AI · MLOps · AWS · Kubernetes", platform: "Platform and reliability",
    certs: "Certifications", results: "Impact", profile: "About me", languages: "Languages",
    work: "Work authorization", preferences: "Location and availability", guides: "Cloud guides"
  },
  es: {
    skip: "Saltar al contenido", nav: "Currículum", lang: "Idioma", print: "Descargar PDF",
    printHint: "Descargar el CV de una página en español", mail: "Contacto",
    level: "NIV", xp: "Experiencia", log: "Mis misiones", quest: "Misión", ongoing: "En curso",
    done: "Completada", later: "Misiones posteriores", skills: "Habilidades desbloqueadas", all: "Ver todas", general: "Contenedores y programación",
    specialty: "IA generativa · MLOps · AWS · Kubernetes", platform: "Plataforma y fiabilidad",
    certs: "Certificaciones", results: "Impacto", profile: "Sobre mí", languages: "Idiomas",
    work: "Permiso de trabajo", preferences: "Ubicación y disponibilidad", guides: "Guías de nube"
  }
};

// Indices in the hybrid résumé's competency list, from the first job to the latest.
const skillStages = [[15, 11], [9, 10, 17, 16], [3, 6, 7, 18, 19, 12, 13, 2], [5, 20, 21, 0, 1, 14]];
const generalSkills = [4, 8];

function stageSkills(resume: ProfileResume, stage: number) {
  return skillStages[stage].map((index) => resume.competencies[index]);
}

function readSection() {
  return sections.find(({ id }) => window.location.hash === `#${id}`) ?? sections[0];
}

function CareerHeader({ resume, stage, interactive }: { resume: ProfileResume; stage: number; interactive: boolean }) {
  const t = copy[resume.lang];
  const xp = Math.round(((stage + 1) / resume.experience.length) * 100);
  return (
    <div className="hero">
      <div className="sky" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>
      <div className="wrap">
        <div className="hud">
          <div className="hearts"><Icon name="heart" /><Icon name="heart" /><Icon name="heart" /></div>
          <span className="level">{t.level} {1 + stage * 7}</span>
          <div className="meter" role="progressbar" aria-label={t.xp} aria-valuenow={xp}>
            <div style={{ width: `${xp}%` }} />
          </div>
          <span className="xp">{xp}% XP</span>
        </div>
        <h1>{resume.name}</h1>
        <p className="headline">{resume.headline}</p>
        <p className="specialty"><Icon name="chip" />{t.specialty}</p>
        <ul className="credentials" aria-label={t.certs}>
          {resume.certifications.slice(0, 2).map((cert) => (
            <li key={cert}><Icon name="star" />{cert}</li>
          ))}
        </ul>
        <div className="contacts">
          <a className="button" href={`mailto:${resume.contact.email}`}><Icon name="mail" />{t.mail}</a>
          <a className="button" href={`https://${resume.contact.linkedin}`} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" />LinkedIn<Icon name="external" />
          </a>
          {interactive && <AskCV lang={resume.lang} />}
        </div>
      </div>
    </div>
  );
}

function Highlights({ job, showCompany = false }: { job: ExperienceEntry; showCompany?: boolean }) {
  if (!job.highlights) return null;
  const Heading = showCompany ? "h2" : "h3";
  return (
    <section className="highlights">
      <Heading>
        <Icon name="chip" />
        {job.highlights.title}
        {showCompany && <small>{job.company.split(" / ")[0]}</small>}
      </Heading>
      <ul className="bullets">
        {job.highlights.bullets.map((line) => <li key={line}>{line}</li>)}
      </ul>
    </section>
  );
}

function QuestLog({ resume, selected, onSelect, expanded }: {
  expanded: boolean;
  resume: ProfileResume;
  selected: number;
  onSelect: (index: number) => void;
}) {
  const t = copy[resume.lang];
  return (
    <div className="journey">
      <section aria-labelledby="log-title">
        <h2 className="section-title" id="log-title"><Icon name="scroll" />{t.log}</h2>
        <ol className="quest-log">
          {resume.experience.map((job, index) => {
            const n = resume.experience.length - 1 - index;
            const label = (
              <>
                <span className={`sprite location stage-${n}`} aria-hidden="true" />
                <span className="quest-label">
                  <span className="company">{job.company}</span>
                  <span className="dates">{job.dates.replace(" - ", " – ")}</span>
                </span>
                <span className="short-name" aria-hidden="true">{job.company.split(/[ .]/)[0]}</span>
                <Icon name="caret" />
              </>
            );
            return (
              <li key={job.company}>
                {expanded ? (
                  <a className="quest-button" href={`#job-${index}`}>{label}</a>
                ) : (
                  <button className="quest-button" type="button" aria-pressed={selected === index}
                    aria-controls="quest-details" onClick={() => onSelect(index)}>{label}</button>
                )}
              </li>
            );
          })}
        </ol>
      </section>
      {expanded ? (
        <div className="career-history">
          {resume.experience.map((job, index) => (
            <JobDetails key={job.company} resume={resume} selected={index} id={`job-${index}`} />
          ))}
        </div>
      ) : <JobDetails resume={resume} selected={selected} />}
    </div>
  );
}

function JobDetails({ resume, selected, id }: { resume: ProfileResume; selected: number; id?: string }) {
  const t = copy[resume.lang];
  const stage = resume.experience.length - 1 - selected;
  const quest = resume.experience[selected];
  const titleId = id ? `${id}-title` : "role-title";
  return (
    <article id={id ?? "quest-details"} aria-labelledby={titleId} className="panel quest-detail">
      <header className="quest-header" aria-live="polite" aria-atomic="true">
        <div>
          <div className="quest-meta">
            <Icon name="flag" />{t.quest} {String(stage + 1).padStart(2, "0")}
            <span className={selected === 0 ? "status active" : "status"}>{selected === 0 ? t.ongoing : t.done}</span>
          </div>
          <h2 id={titleId}>{quest.role}</h2>
          <div className="job-info">
            <strong>{quest.company}</strong>
            <span><Icon name="calendar" />{quest.dates.replace(" - ", " – ")}</span>
          </div>
        </div>
        <div className="avatar" key={stage} aria-hidden="true">
          <span className={`sprite player stage-${stage}`} />
        </div>
      </header>
      <Highlights job={quest} />
      {quest.highlights && <h3 className="platform-title">{t.platform}</h3>}
      <ul className="bullets">
        {quest.bullets.map((line) => <li key={line}>{line}</li>)}
      </ul>
      <section className="rewards">
        <div className="rewards-heading">
          <h3><Icon name="flask" />{t.skills}</h3>
          <a href="#skills">{t.all}<Icon name="caret" /></a>
        </div>
        <ul className="tags">
          {stageSkills(resume, stage).map((skill) => <li key={skill}>{skill.split(" (")[0]}</li>)}
        </ul>
      </section>
    </article>
  );
}

function Skills({ resume, selected }: { resume: ProfileResume; selected: number }) {
  const t = copy[resume.lang];
  const jobs = resume.experience.map((job, index) => {
    const stage = resume.experience.length - index - 1;
    return { company: job.company, stage, skills: stageSkills(resume, stage) };
  });
  const unlocked = jobs.slice(selected);
  const later = jobs.slice(0, selected);
  const count = (items: typeof jobs) => items.reduce((total, job) => total + job.skills.length, 0);

  const renderJobs = (items: typeof jobs) => (
    <div className="skill-grid">
      {items.map(({ company, stage, skills }) => (
        <article className="panel" key={company}>
          <h3><span className={`sprite location stage-${stage}`} />{company}</h3>
          <ul className="tags">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );

  return (
    <section>
      <h2 className="section-title">
        <Icon name="flask" />{sections[1][resume.lang]} · {count(unlocked) + generalSkills.length}/{count(jobs) + generalSkills.length}
      </h2>
      {renderJobs(unlocked)}
      <div className="panel additional-skills">
        <h3>{t.general}</h3>
        <ul className="tags">
          {generalSkills.map((index) => <li key={index}>{resume.competencies[index]}</li>)}
        </ul>
      </div>
      {later.length > 0 && (
        <>
          <h2 className="section-title"><Icon name="flag" />{t.later}</h2>
          {renderJobs(later)}
        </>
      )}
    </section>
  );
}

function Achievements({ resume }: { resume: ProfileResume }) {
  const t = copy[resume.lang];
  return (
    <div className="journey achievements">
      <section>
        <h2 className="section-title"><Icon name="trophy" />{t.certs}</h2>
        <ul className="badges">
          {resume.certifications.map((cert) => <li key={cert}><Icon name="star" />{cert}</li>)}
        </ul>
      </section>
      <section className="panel">
        {resume.experience.filter((job) => job.highlights).map((job) => (
          <Highlights key={job.company} job={job} showCompany />
        ))}
        <h2>{t.results}</h2>
        <ul className="bullets">
          {resume.impact.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </section>
    </div>
  );
}

function Profile({ resume }: { resume: ProfileResume }) {
  const t = copy[resume.lang];
  const sectionTitle = (key: string) => resume.sectionOrder.find(({ id }) => id === key)?.title;
  return (
    <div className="journey">
      <section>
        <h2 className="section-title"><Icon name="profile" />{t.profile}</h2>
        <div className="panel profile">
          <h3>{resume.name}</h3>
          <p>{resume.headline}</p>
          <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
          <a href={`https://${resume.contact.linkedin}`}>{resume.contact.linkedin}</a>
          <dl>
            <dt>{t.languages}</dt><dd>{resume.languages.join(" · ")}</dd>
            <dt>{t.work}</dt><dd>{resume.contact.work_authorization}</dd>
            <dt>{t.preferences}</dt><dd>{resume.contact.work_preferences}</dd>
          </dl>
        </div>
      </section>
      <section className="panel">
        <h2>{sectionTitle("summary")}</h2>
        <ul className="bullets">
          {resume.summary.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <h2>{sectionTitle("education")}</h2>
        <ul className="bullets">
          <li>{resume.education}</li>
          <li>{resume.teaching}</li>
        </ul>
        <h2>{resume.focusTitle}</h2>
        <ul className="bullets">
          {resume.focusBullets.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </section>
    </div>
  );
}

function readLang(): ResumeLang {
  const url = new URL(window.location.href);
  const preference = url.searchParams.get("lang");
  if (preference === "es" || preference === "en") return preference;
  if (url.protocol === "file:") return document.documentElement.lang === "es" ? "es" : "en";
  return /^\/es(?:\/|$)/.test(url.pathname) ? "es" : "en";
}

// Serve the full, linked CV until the interactive quest view is ready.
export default function App({ staticLang }: { staticLang?: ResumeLang }) {
  const [lang, setLang] = useState<ResumeLang>(() => staticLang ?? readLang());
  const [selected, setSelected] = useState(0);
  const [section, setSection] = useState(() => staticLang ? sections[0] : readSection());
  const nav = useRef<HTMLElement>(null);
  const resume = useMemo(() => buildProfileResume("hybrid", lang, "extended"), [lang]);
  const t = copy[lang];
  const stage = resume.experience.length - 1 - selected;
  const langRef = useRef(lang);
  langRef.current = lang;

  useEffect(() => {
    updateMetadata(resume);
  }, [resume]);

  useEffect(() => {
    const navigate = () => {
      setSection(readSection());
      if (window.matchMedia("(max-width: 860px)").matches) {
        nav.current?.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    void initWebMCP({
      getActiveProfile: () => "hybrid",
      setActiveProfile: () => undefined,
      getActiveLang: () => langRef.current,
      setActiveLang: setLang,
      getSections: getSectionOrder,
      getResumeJson: buildResumeJson,
      getResumeMarkdown: buildResumeMarkdown
    });
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}>{t.skip}</a>
      <header className="top">
        <div className="wrap toolbar">
          <a className="brand" href="#experience">
            <img alt="" width="38" height="38" src="/sword.svg" />
            <span>CV <b>Quest</b></span>
          </a>
          <nav ref={nav} className="primary-nav" aria-label={t.nav}>
            {sections.map((entry) => (
              <a key={entry.id} href={`#${entry.id}`} aria-current={section === entry ? "page" : undefined}>
                <Icon name={entry.icon} />{entry[lang]}
              </a>
            ))}
          </nav>
          <div className="tools">
            <div className="languages" role="group" aria-label={t.lang}>
              {languages.map((option) => (
                <a key={option} lang={option} hrefLang={option} href={cvPaths[option]}
                  aria-current={option === lang ? "page" : undefined}
                  onClick={(event) => {
                    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    setLang(option);
                  }}>{option.toUpperCase()}</a>
              ))}
            </div>
            <a className="button save" title={t.printHint} aria-label={t.print}
              href={pdfPaths[lang]} download={`Cristo-Abadia-CV-${lang.toUpperCase()}.pdf`}>
              <Icon name="download" /><span>{t.print}</span><span className="compact">PDF</span>
            </a>
          </div>
        </div>
        <CareerHeader resume={resume} stage={stage} interactive={!staticLang} />
      </header>
      <main className="wrap" id="main-content" tabIndex={-1}>
        {(staticLang ? sections : [section]).map(({ id }) => (
          <div key={id} id={staticLang ? id : undefined}>
            {id === "experience" && <QuestLog resume={resume} selected={selected} onSelect={setSelected} expanded={!!staticLang} />}
            {id === "skills" && <Skills resume={resume} selected={selected} />}
            {id === "achievements" && <Achievements resume={resume} />}
            {id === "profile" && <Profile resume={resume} />}
          </div>
        ))}
      </main>
      <footer className="wrap footer">
        <span>{resume.name}</span>
        <a href={lang === "es" ? "/comparaciones/?lang=es" : "/comparaciones/"}><Icon name="book" />{t.guides}<Icon name="external" /></a>
      </footer>
      {!staticLang && <PrintResume resume={resume} />}
    </>
  );
}
