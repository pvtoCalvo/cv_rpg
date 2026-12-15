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
      </p>
      {resume.sectionOrder.map(({ id, title }) => (
        <section key={id} className={`print-${id}`}>
          <h2>{title}</h2>
          {id === "experience" ? (
            resume.experience.map((job) => (
              <article key={job.company}>
                <h3>{job.role} · {job.company}</h3>
                <p>{job.dates}</p>
                <ul>{job.bullets.map((line) => <li key={line}>{line}</li>)}</ul>
              </article>
            ))
          ) : id === "certs" ? (
            <p>{resume.certifications.slice(2).join(", ")} · {resume.languages.join(", ")}</p>
          ) : id === "contact" ? (
            <p>
              {resume.contact.email} · {resume.contact.linkedin}<br />
              {es ? "Permiso de trabajo" : "Work authorization"} — {resume.contact.work_authorization} <br />
              {es ? "Ubicación y disponibilidad" : "Location and availability"} — {resume.contact.work_preferences}
            </p>
          ) : (
            <ul>{lists[id].map((line) => <li key={line}>{line}</li>)}</ul>
          )}
        </section>
      ))}
    </div>
  );
}
