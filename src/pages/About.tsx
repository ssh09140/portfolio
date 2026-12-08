import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  activities,
  certifications,
  education,
  experience,
  profile,
  skills,
} from "../data/profile";
import { published } from "../data/projects";
import { ContactLinks, Entries, useMeta } from "../components/Common";
import s from "../styles/Site.module.css";
export default function About() {
  useMeta("About Me");
  return (
    <>
      <div className={s.pageTitle}>
        <h1>About Me.</h1>
        <p>
          {profile.name} · {profile.target}
        </p>
      </div>
      <section className={s.row}>
        <h2>Profile</h2>
        <div>
          <h3>{profile.english}</h3>
          {profile.introduction.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ContactLinks />
        </div>
      </section>
      <section className={s.row}>
        <h2>Tech Stack</h2>
        <div>
          {skills.map((g) => (
            <div className={s.skillGroup} key={g.group}>
              <h3>{g.group}</h3>
              <ul className={s.tags}>
                {g.items.map((i) => (
                  <li key={i.name}>
                    {i.name}
                    {i.status && <small> · {i.status}</small>}
                  </li>
                ))}
              </ul>
              {g.items
                .filter((i) => i.usage)
                .map((i) => (
                  <small key={i.name}>
                    {i.name} · {i.usage}
                  </small>
                ))}
            </div>
          ))}
        </div>
      </section>
      <Entries title="Education" entries={education} />
      <Entries title="Experience" entries={experience} />
      <Entries title="Activities" entries={activities} />
      <Entries
        title="Certifications"
        entries={certifications.map((c) => ({
          title: c.name,
          date: c.date,
          note: c.issuer,
        }))}
      />
      <section className={s.row}>
        <h2>Project Experience</h2>
        <div>
          {published.map((p) => (
            <Link
              className={s.lineLink}
              to={"/projects/" + p.slug}
              key={p.slug}
            >
              <span>
                {p.title} <small>{p.type}</small>
              </span>
              <span>
                {p.dates}
                <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
