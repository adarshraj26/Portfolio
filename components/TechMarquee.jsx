"use client";

import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGoogle,
  SiHuggingface,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FiCloud } from "react-icons/fi";

const ROW_ONE = [
  { name: "React",        icon: SiReact,       color: "#61DAFB" },
  { name: "Next.js",      icon: SiNextdotjs,   color: "#94A3B8" },
  { name: "TypeScript",   icon: SiTypescript,  color: "#3178C6" },
  { name: "JavaScript",   icon: SiJavascript,  color: "#F7DF1E" },
  { name: "Node.js",      icon: SiNodedotjs,   color: "#339933" },
  { name: "Express.js",   icon: SiExpress,     color: "#94A3B8" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Prisma ORM",   icon: SiPrisma,      color: "#6366F1" },
  { name: "MongoDB",      icon: SiMongodb,     color: "#47A248" },
  { name: "AWS Cloud",    icon: FiCloud,       color: "#FF9900" },
];

const ROW_TWO = [
  { name: "Python",       icon: SiPython,      color: "#3776AB" },
  { name: "PyTorch",      icon: SiPytorch,     color: "#EE4C2C" },
  { name: "Hugging Face", icon: SiHuggingface, color: "#FFD21E" },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
  { name: "OpenAI API",   icon: SiOpenai,      color: "#10A37F" },
  { name: "Gemini AI",    icon: SiGoogle,      color: "#4285F4" },
  { name: "Flutter",      icon: SiFlutter,     color: "#02569B" },
  { name: "Firebase",     icon: SiFirebase,    color: "#FFCA28" },
  { name: "Docker",       icon: SiDocker,      color: "#2496ED" },
  { name: "Git",          icon: SiGit,         color: "#F05032" },
];

function MarqueeChip({ item }) {
  const Icon = item.icon;
  return (
    <div
      className="group flex items-center gap-2.5 px-4 py-2 rounded-full flex-shrink-0
                 dark:bg-slate-800/75 bg-white/95
                 border dark:border-slate-700/60 border-slate-200
                 shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-default"
      style={{
        boxShadow: "0 4px 16px -6px rgba(var(--theme-accent-rgb), 0.14)",
      }}
    >
      <Icon className="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" style={{ color: item.color }} />
      <span className="text-xs sm:text-sm font-semibold dark:text-slate-200 text-slate-700 whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

/**
 * TechMarquee — Kinetic dual-row infinite horizontal stack ribbon
 * placed below Hero; pauses cleanly on hover.
 */
export default function TechMarquee() {
  return (
    <div
      aria-label="Core technology stack ribbon"
      className="relative py-6 overflow-hidden border-y dark:border-slate-800/80 border-indigo-100/80
                 dark:bg-slate-900/60 bg-white/80 select-none"
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10
                      bg-gradient-to-r dark:from-[#0f172a] from-[#f4f7ff] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10
                      bg-gradient-to-l dark:from-[#0f172a] from-[#f4f7ff] to-transparent" />

      <div className="space-y-3 marquee-track">
        {/* Row 1 — left to right scroll */}
        <div className="flex w-max gap-3 animate-marquee will-change-transform">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <MarqueeChip key={`r1-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2 — reverse scroll */}
        <div className="flex w-max gap-3 animate-marquee-reverse will-change-transform">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <MarqueeChip key={`r2-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
