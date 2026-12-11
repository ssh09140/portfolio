import { useState } from "react";
import { motion } from "motion/react";
import { published, type ProjectType } from "../data/projects";
import { ProjectLinks, Tags } from "./Common";
import Gallery from "./Gallery";
import s from "../styles/Site.module.css";
export default function ProjectList() {
  const [filter, setFilter] = useState<ProjectType | "All">("All");
  const shown = published.filter((p) => filter === "All" || p.type === filter);
  return (
    <>
      <div className={s.filters} aria-label="프로젝트 유형">
        {(["All", "Personal", "Team"] as const).map((t) => (
          <button
            key={t}
            aria-pressed={t === filter}
            onClick={() => setFilter(t)}
          >
            {t}{" "}
            <small>
              {t === "All"
                ? published.length
                : published.filter((p) => p.type === t).length}
            </small>
          </button>
        ))}
      </div>
      <motion.div
        key={filter}
        initial={{ opacity: 0.6, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {shown.map((p) => (
          <article
            key={p.slug}
            id={"project-" + p.slug}
            tabIndex={-1}
            aria-labelledby={"title-" + p.slug}
            className={s.project}
          >
            <div>
              <p className={s.cardMeta}>
                {p.type}
                {p.teamSize && ` · ${p.teamSize}인`} · {p.dates}
              </p>
              <h3 id={"title-" + p.slug}>{p.title}</h3>
              {p.images.length > 0 && <Gallery images={p.images} />}
            </div>
            <div className={s.projectBody}>
              <p className={s.projectLead}>{p.summary}</p>
              {p.contribution && <p>{p.contribution}</p>}
              {p.issues?.map((issue) => (
                <div key={issue.title}>
                  <h4>{issue.title}</h4>
                  <p>
                    {issue.cause} {issue.solution}
                  </p>
                </div>
              ))}
              {p.decisions && <p>{p.decisions}</p>}
              {!p.decisions && !p.issues?.length && p.architecture && (
                <p>{p.architecture}</p>
              )}
              {p.aiUsage && (
                <div>
                  <h4>기획과 설계에 AI를 활용한 과정</h4>
                  <p>{p.aiUsage}</p>
                </div>
              )}
              <Tags names={p.tech} />
              <ProjectLinks project={p} />
            </div>
          </article>
        ))}
      </motion.div>
    </>
  );
}
