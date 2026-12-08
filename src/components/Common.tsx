import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { profile, type Entry } from "../data/profile";
import { type Project } from "../data/projects";
import s from "../styles/Site.module.css";

export function useMeta(title: string, description = profile.summary) {
  useEffect(() => {
    const pageTitle =
      title === profile.english
        ? title + " · " + profile.role
        : title + " · " + profile.english;
    document.title = pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", pageTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [title, description]);
}
export function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.85, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}
export function safeUrl(url?: string, email = false) {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ||
      (email && parsed.protocol === "mailto:")
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}
export function External({ url, label }: { url?: string; label: string }) {
  const href = safeUrl(url, true);
  return href ? (
    <a
      className={s.inline}
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
    >
      {label}
      <ArrowUpRight size={15} />
    </a>
  ) : null;
}
export function ProjectLinks({ project }: { project: Project }) {
  const items = [
    ["GitHub", project.links?.github],
    ["Live Demo", project.links?.demo],
    ["API", project.links?.api],
    ["Docs", project.links?.docs],
  ] as const;
  return items.some(([, url]) => safeUrl(url)) ? (
    <div className={s.actions}>
      {items.map(([label, url]) => (
        <External key={label} url={url} label={label} />
      ))}
    </div>
  ) : null;
}
export function Tags({ names }: { names: string[] }) {
  return (
    <ul className={s.tags}>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
export function Cover({ project }: { project: Project }) {
  const shot = project.images[0];
  return shot ? (
    <div className={s.cover}>
      <img src={shot.src} alt={shot.alt} loading="lazy" />
    </div>
  ) : (
    <div
      className={s.placeholder}
      aria-label={project.title + " 프로젝트 표지"}
    >
      <span>{project.category}</span>
      <b>{project.title}</b>
    </div>
  );
}
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={s.card}>
      <Link
        className={s.imageLink}
        to={"/projects/" + project.slug}
        aria-label={project.title + " 상세 보기"}
      >
        <Cover project={project} />
      </Link>
      <div className={s.cardMeta}>
        <span>{project.type}</span>
        <span>{project.dates}</span>
      </div>
      <h3>
        <Link to={"/projects/" + project.slug}>
          {project.title}
          <ArrowUpRight size={22} />
        </Link>
      </h3>
      <p>{project.summary}</p>
      <Tags names={project.tech} />
      <ProjectLinks project={project} />
    </article>
  );
}
export function Entries({
  title,
  entries,
}: {
  title: string;
  entries: Entry[];
}) {
  if (!entries.length) return null;
  return (
    <section className={s.row}>
      <h2>{title}</h2>
      <div>
        {entries.map((e) => (
          <div className={s.entry} key={e.title}>
            <strong>{e.title}</strong>
            {e.date && <small>{e.date}</small>}
            {e.note && <p>{e.note}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
export function ContactLinks() {
  return (
    <>
      {profile.contacts.map((c) => (
        <External key={c.label} label={c.label} url={c.url} />
      ))}
    </>
  );
}
