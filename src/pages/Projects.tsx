import { useState } from "react";
import { motion } from "motion/react";
import { published, type ProjectType } from "../data/projects";
import { ProjectCard, useMeta } from "../components/Common";
import s from "../styles/Site.module.css";
export default function Projects() {
  useMeta(
    "Projects",
    "개인 및 팀 프로젝트 목록과 개발 과정, 사용 기술을 살펴보세요.",
  );
  const [filter, setFilter] = useState<ProjectType | "All">("All");
  const shown = published.filter((p) => filter === "All" || p.type === filter);
  return (
    <>
      <div className={s.pageTitle}>
        <h1>Projects.</h1>
        <p>서비스를 만들며 내린 결정과 구현 과정을 담았습니다.</p>
      </div>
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
        className={s.grid}
        initial={{ opacity: 0.6, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </motion.div>
    </>
  );
}
