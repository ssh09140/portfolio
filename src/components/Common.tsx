import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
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
export function ProjectDemo({ project }: { project: Project }) {
  const href = safeUrl(project.links?.demo);
  if (!href) return null;
  return (
    <a
      className={`${s.primary} ${s.demoLink}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} 바로가기 (새 탭)`}
    >
      {project.title} 바로가기
      <ArrowUpRight size={20} aria-hidden="true" />
    </a>
  );
}
export function ProjectLinks({ project }: { project: Project }) {
  const items = [
    ["GitHub", project.links?.github],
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
export function ContactLinks({ contacts = profile.contacts }: { contacts?: typeof profile.contacts }) {
  return (
    <>
      {contacts.map((c) => (
        <External key={c.label} label={c.label} url={c.url} />
      ))}
    </>
  );
}
