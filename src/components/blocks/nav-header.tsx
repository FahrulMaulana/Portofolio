"use client"; 

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_ANIMATION_CLASS = "theme-switching";

type ThemeMode = "light" | "dark";

function NavHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const sections = [
    { id: "home", label: "Home" },
    { id: "experience", label: "Experience" },
    { id: "project", label: "Project" },
    { id: "skill", label: "Skill" },
  ];

  useEffect(() => {
    const root = document.documentElement;
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme: ThemeMode = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : systemPrefersDark
        ? "dark"
        : "light";

    root.classList.toggle("dark", initialTheme === "dark");
    root.classList.toggle("light", initialTheme === "light");
    setTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";

    root.classList.remove(THEME_ANIMATION_CLASS);
    window.requestAnimationFrame(() => {
      root.classList.add(THEME_ANIMATION_CLASS);
      window.setTimeout(() => {
        root.classList.remove(THEME_ANIMATION_CLASS);
      }, 520);
    });

    root.classList.toggle("dark", nextTheme === "dark");
    root.classList.toggle("light", nextTheme === "light");
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  };

  const scrollToSection = (sectionId: string, closeMenu = false) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -92;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }

    if (closeMenu) {
      setIsOpen(false);
    }
  };

  return (
    <nav className="relative">
      <div className="flex items-center gap-2 md:hidden">
        <button
          type="button"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          onClick={toggleTheme}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-700 shadow-[0_0_0_1px_rgba(148,163,184,0.25),0_10px_30px_rgba(148,163,184,0.32)] backdrop-blur-xl transition-colors hover:bg-slate-100 dark:border-cyan-200/50 dark:bg-slate-950/70 dark:text-cyan-100 dark:shadow-[0_0_0_1px_rgba(56,189,248,0.28),0_10px_30px_rgba(6,42,66,0.5)] dark:hover:bg-slate-900/80"
        >
          <ThemeIcon theme={theme} />
        </button>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 shadow-[0_0_0_1px_rgba(148,163,184,0.25),0_10px_30px_rgba(148,163,184,0.32)] backdrop-blur-xl transition-colors hover:bg-slate-100 dark:border-cyan-200/50 dark:bg-slate-950/70 dark:shadow-[0_0_0_1px_rgba(56,189,248,0.28),0_10px_30px_rgba(6,42,66,0.5)]"
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-slate-700 transition-transform duration-300 dark:bg-cyan-100 ${
                isOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-slate-700 transition-opacity duration-300 dark:bg-cyan-100 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 rounded bg-slate-700 transition-transform duration-300 dark:bg-cyan-100 ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`md:hidden transition-all duration-300 ${
          isOpen ? "pointer-events-auto mt-3 max-h-80 opacity-100" : "pointer-events-none mt-0 max-h-0 opacity-0"
        }`}
      >
        <ul className="w-52 rounded-2xl border border-slate-300/80 bg-white/90 p-2 shadow-[0_0_0_1px_rgba(148,163,184,0.3),0_16px_40px_rgba(148,163,184,0.35)] backdrop-blur-xl dark:border-cyan-200/40 dark:bg-slate-950/85 dark:shadow-[0_0_0_1px_rgba(56,189,248,0.2),0_16px_40px_rgba(8,47,73,0.45)]">
          {sections.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                onClick={() => scrollToSection(section.id, true)}
                className="w-full rounded-xl px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-700 transition-colors duration-200 hover:bg-cyan-100/70 hover:text-slate-900 dark:text-cyan-50/90 dark:hover:bg-cyan-300/15 dark:hover:text-white"
              >
                {section.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul
        className="relative mx-auto hidden w-fit items-center rounded-full border border-slate-300/80 bg-white/85 p-1.5 shadow-[0_0_0_1px_rgba(148,163,184,0.25),0_10px_35px_rgba(148,163,184,0.35)] backdrop-blur-xl dark:border-cyan-200/40 dark:bg-slate-950/55 dark:shadow-[0_0_0_1px_rgba(56,189,248,0.2),0_10px_35px_rgba(8,47,73,0.45)] md:flex"
        onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
      >
        {sections.map((section) => (
          <Tab
            key={section.id}
            setPosition={setPosition}
            onClick={() => scrollToSection(section.id)}
          >
            {section.label}
          </Tab>
        ))}

        <li className="relative z-10 ml-1">
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100 text-slate-700 transition-colors duration-300 hover:bg-slate-200 hover:text-slate-900 dark:border-cyan-100/20 dark:bg-white/10 dark:text-cyan-50/90 dark:hover:bg-white/15 dark:hover:text-white"
          >
            <ThemeIcon theme={theme} />
          </button>
        </li>

        <Cursor position={position} />
      </ul>
    </nav>
  );
}

const Tab = ({
  children,
  setPosition,
  onClick,
}: {
  children: React.ReactNode;
  setPosition: React.Dispatch<React.SetStateAction<{ left: number; width: number; opacity: number }>>;
  onClick: () => void;
}) => {
  const ref = useRef<HTMLLIElement>(null);

  return (
    <li
      ref={ref}
      onClick={onClick}
      onMouseEnter={() => {
        if (!ref.current) return;

        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        });
      }}
      className="relative z-10 block cursor-pointer rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700 transition-colors duration-300 hover:text-slate-950 dark:text-cyan-50/90 dark:hover:text-white md:px-5 md:py-2.5 md:text-sm"
    >
      {children}
    </li>
  );
};

const Cursor = ({ position }: { position: { left: number; width: number; opacity: number } }) => {
  return (
    <motion.li
      animate={position}
      transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.35 }}
      className="absolute z-0 h-8 rounded-full border border-cyan-100/35 bg-gradient-to-r from-cyan-400/80 via-sky-300/80 to-emerald-300/80 shadow-[0_0_24px_rgba(56,189,248,0.45)] md:h-10"
    />
  );
};

const ThemeIcon = ({ theme }: { theme: ThemeMode }) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={theme}
        initial={{ opacity: 0, rotate: -35, scale: 0.7, y: 4 }}
        animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
        exit={{ opacity: 0, rotate: 35, scale: 0.7, y: -4 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="theme-toggle-icon"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </motion.span>
    </AnimatePresence>
  );
};

export default NavHeader;
