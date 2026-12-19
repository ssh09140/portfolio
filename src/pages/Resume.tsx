import { Printer, Download, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { published } from "../data/projects";
import {
  activities,
  certifications,
  education,
  experience,
  profile,
} from "../data/profile";
import { ContactLinks, Entries, Tags, useMeta } from "../components/Common";
import s from "../styles/Site.module.css";
export default function Resume() {
  useMeta("Resume");
  return (
    <article className={s.resume}>
      <div className={s.sectionHead}>
        <h1>Resume.</h1>
        <div className={s.resumeActions}>loc
          <button className={s.inline} onClick={() => window.print()}>
            <Printer size={16} />
            인쇄 / PDF 저장
          </button>
          {profile.resumePdf && (
            <>
              <a href={profile.resumePdf} target="_blank" rel="noreferrer">
                <FileText size={16} /> PDF 열람
              </a>
              <a href={profile.resumePdf} download>
                <Download size={16} /> 다운로드
              </a>
            </>
          )}
        </div>
      </div>
      <div className={s.resumeIntro}>
        <h2>
          {profile.name} <small>{profile.english}</small>
        </h2>
        <p>{profile.target}</p>
        <ContactLinks />
        <p>{profile.summary}</p>
        <Tags names={profile.core} />
      </div>
      <Entries
        title="Education"
        entries={[{ title: profile.major + " 전공" }, ...education]}
      />
      <Entries title="Experience" entries={experience} />
      <Entries
        title="Certifications"
        entries={certifications.map((c) => ({
          title: c.name,
          date: c.date,
          note: c.issuer,
        }))}
      />
      <section className={s.row}>
        <h2>Projects</h2>
        <div>
          {published.map((p) => (
            <div className={s.entry} key={p.slug}>
              <h3>
                <Link to={"/#project-" + p.slug}>{p.title}</Link>
              </h3>
              <small>
                {p.dates} · {p.type}
                {p.teamSize && ` · ${p.teamSize}인`}
              </small>
              <p>
                {p.summary} {p.contribution}
              </p>
              <small>{p.tech.join(" · ")}</small>
            </div>
          ))}
        </div>
      </section>
      <Entries title="Activities" entries={activities} />
    </article>
  );
}
