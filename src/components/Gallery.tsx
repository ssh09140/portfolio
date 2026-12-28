import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X, Expand } from "lucide-react";
import { type Shot } from "../data/projects";
import s from "../styles/Site.module.css";

export default function Gallery({
  images,
  coverAction,
}: {
  images: Shot[];
  coverAction?: ReactNode;
}) {
  const captionId = useId();
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const node = dialog.current;
    return () => {
      if (node?.open) node.close();
    };
  }, []);
  if (!images.length) return coverAction ?? null;
  const current = images[index] || images[0];
  const step = (direction: number) =>
    setIndex((i) => (i + direction + images.length) % images.length);
  return (
    <div>
      <div className={s.thumbs}>
        {images.map((shot, i) => (
          <div key={shot.src}>
            <button
              onClick={(e) => {
                opener.current = e.currentTarget;
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <img loading="lazy" src={shot.src} alt={shot.alt} />
              <span>
                {shot.caption}
                <Expand size={15} />
              </span>
            </button>
            {i === 0 && coverAction}
          </div>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={captionId}
        className={s.dialog}
        onClose={() => opener.current?.focus()}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div>
          <div className={s.sectionHead}>
            <small>
              {index + 1} / {images.length}
            </small>
            <button aria-label="닫기" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <img src={current.src} alt={current.alt} />
          <div className={s.sectionHead}>
            <p id={captionId}>{current.caption}</p>
            {images.length > 1 && (
              <div className={s.actions}>
                <button aria-label="이전 이미지" onClick={() => step(-1)}>
                  <ArrowLeft />
                </button>
                <button aria-label="다음 이미지" onClick={() => step(1)}>
                  <ArrowRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
