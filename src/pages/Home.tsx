import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { certifications, education, profile, skills } from "../data/profile";
import { External, useMeta } from "../components/Common";
import ProjectList from "../components/ProjectList";
import s from "../styles/Site.module.css";

export default function Home() {
  useMeta(profile.english);
  const { hash } = useLocation();
  return (
    <>
      <section className={s.hero}>
        <div>
          <motion.p
            className={s.kicker}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            HELLO, I’M
          </motion.p>
          <h1>
            {profile.english}
            <span>.</span>
          </h1>
          <p className={s.heroRole}>{profile.role}</p>
          <p className={s.heroCopy}>{profile.headline}</p>
          <div className={s.actions}>
            <Link className={s.primary} to="/#portfolio">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link className={s.inline} to="/#about">
              About Me
            </Link>
            <External
              label="GitHub"
              url={profile.contacts.find((c) => c.label === "GitHub")?.url}
            />
          </div>
        </div>
        <aside className={s.identity}>
          <div className={s.shell}>
            <ChevronRight size={16} /> whoami
          </div>
          <dl>
            <dt>Name</dt>
            <dd>{profile.name}</dd>
            <dt>Major</dt>
            <dd>{profile.major}</dd>
            <dt>Stack</dt>
            <dd>{profile.core.join(" / ")}</dd>
          </dl>
        </aside>
      </section>
      <section
        id="about"
        className={s.row}
        tabIndex={-1}
        aria-labelledby="about-title"
      >
        <h2 id="about-title">About Me</h2>
        <div>
          <p>{profile.introduction}</p>
          <dl className={s.credentials}>
            <dt>전공</dt>
            <dd>{profile.major}</dd>
            {education.length > 0 && (
              <>
                <dt>교육</dt>
                <dd>
                  {education.map((entry) => (
                    <div key={entry.title}>
                      {entry.title} <small>{entry.date}</small>
                    </div>
                  ))}
                </dd>
              </>
            )}
            {certifications.length > 0 && (
              <>
                <dt>자격증</dt>
                <dd>
                  {certifications.map((cert) => (
                    <div key={cert.name}>
                      {cert.name} <small>{cert.date}</small>
                    </div>
                  ))}
                </dd>
              </>
            )}
          </dl>
          <div className={s.actions}>
            <Link className={s.inline} to="/resume">
              이력서 보기 <ArrowRight size={14} />
            </Link>
            {profile.resumePdf && (
              <a
                className={s.inline}
                href={profile.resumePdf}
                target="_blank"
                rel="noreferrer"
              >
                PDF 보기 ↗
              </a>
            )}
          </div>
        </div>
      </section>
      <section
        id="skills"
        className={s.row}
        tabIndex={-1}
        aria-labelledby="skills-title"
      >
        <h2 id="skills-title">Skills</h2>
        <div>
          <h3 className={s.skillLabel}>주력 기술</h3>
          <ul className={s.coreSkills}>
            {profile.core.map((name) => <li key={name}>{name}</li>)}
          </ul>
          <h3 className={s.skillLabel}>사용 경험</h3>
          {skills.map(({ group, items }) => (
            <div className={s.skillGroup} key={group}>
              <h4>{group}</h4>
              <ul className={s.tags}>
                {items.filter(({ name }) => !profile.core.includes(name)).map(({ name }) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section
        id="portfolio"
        className={s.block}
        tabIndex={-1}
        aria-labelledby="portfolio-title"
      >
        <h2 id="portfolio-title">Portfolio</h2>
        <ProjectList key={hash.startsWith("#project-") ? hash : "list"} />
      </section>
    </>
  );
}
