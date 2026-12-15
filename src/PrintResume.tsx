import type { ProfileResume } from "./types";
import "./print.css";

export function PrintResume({ resume }: { resume: ProfileResume }) {
  const es = resume.lang === "es";
  const lists = {
    summary: resume.summary,
    impact: resume.impact,
    focus: resume.focusBullets,
    education: [resume.education, resume.teaching],
    skills: resume.competencies
  };

  return (
    <div className="print-resume">
      <h1>{resume.name}</h1>
      <p className="print-role">{resume.headline}</p>
      {resume.certifications.slice(0, 2).map((cert) => <p key={cert}><strong>{cert}</strong></p>)}
      <p>
        <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
        {" · "}<a href={`https://${resume.contact.linkedin}`}>{resume.contact.linkedin}</a>
        {" · "}{resume.contact.work_authorization}
      </p>
      <p>{resume.contact.work_preferences}</p>
      {resume.sectionOrder.map(({ id, title }) => id === "contact" ? null : (
        <section key={id} className={`print-${id}`}>
          <h2>{title}</h2>
          {id === "experience" ? (
            resume.experience.map((job) => (
              <article key={job.company}>
                <h3>{job.role} · {job.company}</h3>
                <p>{job.dates}</p>
                {job.highlights && (
                  <>
                    <strong>{job.highlights.title}</strong>
                    <ul>{job.highlights.bullets.map((line) => <li key={line}>{line}</li>)}</ul>
                    <strong>{es ? "Plataforma y fiabilidad" : "Platform and reliability"}</strong>
                  </>
                )}
                <ul>{job.bullets.map((line) => <li key={line}>{line}</li>)}</ul>
              </article>
            ))
          ) : id === "certs" ? (
            <p>{resume.certifications.slice(2).join(", ")} · {resume.languages.join(", ")}</p>
          ) : (
            <ul>{lists[id].map((line) => <li key={line}>{line}</li>)}</ul>
          )}
        </section>
      ))}
    </div>
  );
}
