import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { published, type Project } from "../data/projects";
import { Cover, ProjectLinks, Tags, useMeta } from "../components/Common";
import Gallery from "../components/Gallery";
import NotFound from "./NotFound";
import s from "../styles/Site.module.css";

function Study({ p }: { p: Project }) {
  useMeta(p.title, p.summary);
  const idx = published.indexOf(p),
    prev = published[(idx - 1 + published.length) % published.length],
    next = published[(idx + 1) % published.length];
  const sections = [
    ["Background", p.background],
    ["My Role", p.role],
    ["Architecture", p.architecture],
    ["Decisions", p.decisions],
    ["Retrospective", p.retrospective],
  ];
  return (
    <>
      <div className={s.pageTitle}>
        <Link to="/projects" className={s.inline}>
          <ArrowLeft size={16} /> Projects
        </Link>
        <h1>{p.title}.</h1>
        <p>{p.summary}</p>
        <ProjectLinks project={p} />
      </div>
      <div className={s.detailCover}>
        <Cover project={p} />
      </div>
      <section className={s.row}>
        <h2>Overview</h2>
        <div>
          <p>
            {p.category} · {p.type} · {p.dates}
            {p.teamSize && " · " + p.teamSize + "명"}
            {p.status === "in-progress" && " · 개발 중"}
          </p>
          <Tags names={p.tech} />
        </div>
      </section>
      {sections
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <section key={label} className={s.row}>
            <h2>{label}</h2>
            <p>{value}</p>
          </section>
        ))}
      {p.features.length > 0 && (
        <section className={s.row}>
          <h2>Features</h2>
          <ul className={s.features}>
            {p.features.map((f) => (
              <li key={f.title}>
                <strong>{f.title}</strong>
                <small>{[f.owner, f.status].filter(Boolean).join(" · ")}</small>
              </li>
            ))}
          </ul>
        </section>
      )}
      {p.issues?.length && (
        <section className={s.row}>
          <h2>Troubleshooting</h2>
          <div>
            {p.issues.map((i) => (
              <article key={i.title}>
                <h3>{i.title}</h3>
                <dl className={s.notes}>
                  {[
                    ["Problem", i.problem],
                    ["Cause", i.cause],
                    ["Solution", i.solution],
                    ["Result", i.result],
                    ["Learning", i.learning],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                </dl>
              </article>
            ))}
          </div>
        </section>
      )}
      <Gallery images={p.images} />
      {published.length > 1 && (
        <nav className={s.pager} aria-label="인접 프로젝트">
          <Link to={"/projects/" + prev.slug}>
            <ArrowLeft size={18} /> {prev.title}
          </Link>
          <Link to={"/projects/" + next.slug}>
            {next.title} <ArrowRight size={18} />
          </Link>
        </nav>
      )}
    </>
  );
}
export default function Detail() {
  const { slug } = useParams();
  const project = published.find((p) => p.slug === slug);
  return project ? <Study key={project.slug} p={project} /> : <NotFound />;
}
