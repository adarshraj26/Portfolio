"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRecruiterMode } from "./RecruiterModeContext";

const BASE_SECTIONS = [
  { id: "hero",         label: "Home" },
  { id: "about",        label: "About" },
  { id: "skills",       label: "Skills" },
  { id: "coding",       label: "Coding" },
  { id: "experience",   label: "Experience" },
  { id: "projects",     label: "Projects" },
  { id: "code-highlights", label: "Code" },
  { id: "achievements", label: "Achievements" },
  { id: "education",    label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact",      label: "Contact" },
];

/**
 * SectionRail — Minimal floating desktop indicator on the upper-right rail
 * showing live scroll position across portfolio sections with spring dot indicator.
 */
export default function SectionRail() {
  const { recruiterMode } = useRecruiterMode();
  const [activeId, setActiveId] = useState("hero");

  const sections = recruiterMode
    ? [
        BASE_SECTIONS[0],
        { id: "recruiter-brief", label: "Brief" },
        ...BASE_SECTIONS.slice(1),
      ]
    : BASE_SECTIONS;

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [recruiterMode]); // eslint-disable-line react-hooks/exhaustive-deps

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Section progress rail"
      className="fixed right-5 top-28 z-30 hidden xl:flex flex-col items-center gap-2
                 px-1.5 py-2.5 rounded-full
                 dark:bg-slate-900/65 bg-white/80 backdrop-blur-md
                 border dark:border-slate-700/50 border-slate-200 shadow-lg"
    >
      {sections.map((s) => {
        const isActive = activeId === s.id;
        return (
          <button
            key={s.id}
            onClick={() => jumpTo(s.id)}
            aria-label={`Jump to ${s.label}`}
            className="group relative flex items-center justify-center w-4 h-4 focus:outline-none"
          >
            {/* Hover tooltip on the left */}
            <span
              className="pointer-events-none absolute right-7 px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap
                         dark:bg-slate-800 bg-slate-900 text-white shadow-md
                         opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0
                         transition-all duration-150"
            >
              {s.label}
            </span>

            {isActive ? (
              <motion.span
                layoutId="section-rail-dot"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: "var(--theme-accent)",
                  boxShadow: "0 0 10px rgba(var(--theme-accent-rgb), 0.75)",
                }}
              />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full dark:bg-slate-600 bg-slate-300 group-hover:scale-125 group-hover:dark:bg-slate-400 group-hover:bg-slate-500 transition-all" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
