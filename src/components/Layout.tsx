import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/profile";
import { ContactLinks } from "./Common";
import s from "../styles/Site.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const [open, setOpen] = useState(false);
  const location = useLocation(),
    toggle = useRef<HTMLButtonElement>(null),
    previousPath = useRef(location.pathname);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme:dark)");
    const sync = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("ssh-theme");
      } catch {
        /* use system theme */
      }
      const value =
        saved === "dark" || saved === "light"
          ? saved
          : media.matches
            ? "dark"
            : "light";
      document.documentElement.dataset.theme = value;
      setDark(value === "dark");
    };
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      setOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
      previousPath.current = location.pathname;
    }
  }, [location.pathname]);
  const changeTheme = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("ssh-theme", theme);
    } catch {
      /* allow session-only preference */
    }
  };
  return (
    <>
      <a href="#main" className={s.skip}>
        본문으로 이동
      </a>
      <header
        className={s.header}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <div className={s.bar}>
          <Link
            className={s.logo}
            to="/"
            aria-label="SSH 홈"
            onClick={() => setOpen(false)}
          >
            <span aria-hidden="true">›</span>
            {profile.initials}.
          </Link>
          <div className={s.navTools}>
            <nav id="main-nav" data-open={open} aria-label="메인 메뉴">
              {["About", "Projects", "Resume"].map((label) => (
                <NavLink
                  onClick={() => setOpen(false)}
                  key={label}
                  to={"/" + label.toLowerCase()}
                >
                  {label}
                </NavLink>
              ))}
            </nav>
            <button
              className={s.icon}
              aria-label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
              onClick={changeTheme}
            >
              {dark ? <Sun size={19} /> : <Moon size={18} />}
            </button>
            <button
              ref={toggle}
              className={s.menu}
              aria-controls="main-nav"
              aria-expanded={open}
              aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={s.main}>
        {children}
      </main>
      <footer className={s.footer}>
        <span>
          © {new Date().getFullYear()} {profile.english}
        </span>
        <div className={s.actions}>
          <ContactLinks />
          <button
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
                  ? "instant"
                  : "smooth",
              });
              document
                .querySelector<HTMLAnchorElement>("header a")
                ?.focus({ preventScroll: true });
            }}
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </footer>
    </>
  );
}
