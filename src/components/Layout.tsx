import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/profile";
import { ContactLinks, External } from "./Common";
import s from "../styles/Site.module.css";

const sections = [
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("");
  const isHome = location.pathname === "/";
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
  useLayoutEffect(() => {
    setOpen(false);
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
    }
  }, [location.key, location.hash]);

  useEffect(() => {
    if (!isHome) return;
    const targets = sections.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const update = () => {
      const marker =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) + 2;
      let current = "";
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= marker) current = target.id;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        current = "contact";
      }
      setActive(current);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);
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
              {sections.map(({ id, label }) => (
                <Link
                  key={id}
                  to={"/#" + id}
                  aria-current={
                    isHome && active === id ? "location" : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <NavLink
                className={s.resumeNav}
                to="/resume"
                onClick={() => setOpen(false)}
              >
                Resume <ArrowUpRight size={14} aria-hidden="true" />
              </NavLink>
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
      <footer
        id="contact"
        className={s.footer}
        tabIndex={-1}
        aria-labelledby="contact-title"
      >
        <div className={s.footerContact}>
          <h2 id="contact-title">Contact</h2>
          <div className={s.actions}>
            <ContactLinks contacts={profile.contacts.filter((contact) => contact.label !== "GitHub")} />
            <External label="카카오톡으로 연락하기" url={profile.kakaoOpenProfile} />
          </div>
        </div>
        <div className={s.footerBase}>
          <span>
            © {new Date().getFullYear()} {profile.english}
          </span>
          <Link className={s.inline} to={location.pathname}>
            Back to top <ArrowUp size={15} />
          </Link>
        </div>
      </footer>
    </>
  );
}
