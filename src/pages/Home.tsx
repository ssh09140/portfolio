import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../data/profile";
import { published } from "../data/projects";
import {
  ContactLinks,
  External,
  ProjectCard,
  Reveal,
  safeUrl,
  useMeta,
} from "../components/Common";
import s from "../styles/Site.module.css";

export default function Home() {
  useMeta(profile.english);
  const featured = published.filter((p) => p.featured).slice(0, 3);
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
            <Link className={s.primary} to="/projects">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link className={s.inline} to="/about">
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
          <Link className={s.inline} to="/resume">
            Resume <ArrowRight size={14} />
          </Link>
        </aside>
      </section>
      <section className={s.block}>
        <div className={s.sectionHead}>
          <h2>Selected Projects</h2>
          <Link className={s.inline} to="/projects">
            View All Projects <ArrowRight size={16} />
          </Link>
        </div>
        <div className={s.selected}>
          {featured.map((p) => (
            <Reveal key={p.slug}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <Reveal>
        <section className={s.row}>
          <h2>About</h2>
          <div>
            <p>{profile.summary}</p>
            <p>{profile.value}</p>
            <Link className={s.inline} to="/about">
              About Me <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </Reveal>
      {profile.contacts.some((c) => safeUrl(c.url, true)) && (
        <section className={s.row}>
          <h2>Contact</h2>
          <div className={s.actions}>
            <ContactLinks />
          </div>
        </section>
      )}
    </>
  );
}
