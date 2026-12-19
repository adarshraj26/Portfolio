"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiGrid,
  FiLayers,
  FiServer,
  FiSettings,
  FiTerminal,
  FiUsers,
} from "react-icons/fi";
import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const skillCategories = [
  {
    category: "Frontend",
    subtitle: "UI Engineering & Design Systems",
    note: "daily driver!",
    noteColor: "text-cyan-400",
    color: "from-cyan-400 to-teal-500",
    glow: "rgba(6, 182, 212, 0.25)",
    ringColor: "rgba(34, 211, 238, 0.45)",
    chartColor: "#06B6D4",
    icon: FiLayers,
    skills: [
      { name: "React.js",          tier: "Core",       usedIn: "Flying Devs, HashedBit, SensAI, JobTracker", icon: SiReact,       brandColor: "#61DAFB" },
      { name: "JavaScript (ES6+)", tier: "Core",       usedIn: "All web apps, async APIs & state workflows",   icon: SiJavascript,  brandColor: "#F7DF1E" },
      { name: "Tailwind CSS",      tier: "Core",       usedIn: "SensAI, Hirrd, Portfolio UI architecture",     icon: SiTailwindcss, brandColor: "#06B6D4" },
      { name: "HTML5",             tier: "Core",       usedIn: "Semantic, accessible web markup",              icon: SiHtml5,       brandColor: "#E34F26" },
      { name: "CSS3",              tier: "Core",       usedIn: "Responsive layouts, animations & theming",     icon: SiCss,         brandColor: "#1572B6" },
    ],
  },
  {
    category: "Backend",
    subtitle: "APIs, Auth & Server Logic",
    note: "REST & ORM!",
    noteColor: "text-indigo-400",
    color: "from-blue-500 to-indigo-500",
    glow: "rgba(99, 102, 241, 0.25)",
    ringColor: "rgba(129, 140, 248, 0.45)",
    chartColor: "#6366F1",
    icon: FiServer,
    skills: [
      { name: "Node.js",    tier: "Core",       usedIn: "HashedBit, JobTracker, Hirrd, Car Rental",    icon: SiNodedotjs, brandColor: "#339933" },
      { name: "Express.js", tier: "Core",       usedIn: "REST APIs, JWT auth & middleware pipelines",  icon: SiExpress,   brandColor: null },
      { name: "REST APIs",  tier: "Core",       usedIn: "Production endpoints across 6+ apps",         icon: FiGlobe,     brandColor: "#38BDF8" },
      { name: "Prisma ORM", tier: "Production", usedIn: "SensAI & Genius AI SaaS PostgreSQL schemas",  icon: SiPrisma,    brandColor: "#5A67D8" },
    ],
  },
  {
    category: "Databases",
    subtitle: "SQL & NoSQL Persistence",
    note: "fast queries!",
    noteColor: "text-purple-400",
    color: "from-violet-500 to-purple-500",
    glow: "rgba(139, 92, 246, 0.25)",
    ringColor: "rgba(167, 139, 250, 0.45)",
    chartColor: "#8B5CF6",
    icon: FiDatabase,
    skills: [
      { name: "MongoDB",  tier: "Core",       usedIn: "HashedBit, JobTracker, Hirrd, Inventory App", icon: SiMongodb,  brandColor: "#47A248" },
      { name: "MySQL",    tier: "Core",       usedIn: "Relational modeling & SQL query optimization",icon: SiMysql,    brandColor: "#4479A1" },
      { name: "DynamoDB", tier: "Production", usedIn: "Flying Devs (-20% retrieval latency), Car Rental", icon: FiDatabase, brandColor: "#F59E0B" },
    ],
  },
  {
    category: "Cloud & DevOps",
    subtitle: "Deployment & Version Control",
    note: "cloud native!",
    noteColor: "text-amber-400",
    color: "from-orange-500 to-amber-500",
    glow: "rgba(249, 115, 22, 0.25)",
    ringColor: "rgba(251, 191, 36, 0.45)",
    chartColor: "#F97316",
    icon: FiCloud,
    skills: [
      { name: "AWS (EC2, S3, Lambda)", tier: "Production", usedIn: "Flying Devs & Serverless Car Rental",   icon: FiCloud,    brandColor: "#FF9900" },
      { name: "Git",                   tier: "Core",       usedIn: "Feature branching & clean commit workflows", icon: SiGit,   brandColor: "#F05032" },
      { name: "GitHub",                tier: "Core",       usedIn: "1,200+ commits & open-source repos",    icon: SiGithub,   brandColor: null },
      { name: "CI/CD",                 tier: "Working",    usedIn: "Automated lint & Vercel deploy pipelines", icon: FiSettings, brandColor: "#38BDF8" },
    ],
  },
  {
    category: "Languages",
    subtitle: "Problem Solving & Scripting",
    note: "DSA + ML!",
    noteColor: "text-emerald-400",
    color: "from-emerald-500 to-green-500",
    glow: "rgba(16, 185, 129, 0.25)",
    ringColor: "rgba(52, 211, 153, 0.45)",
    chartColor: "#10B981",
    icon: FiCode,
    skills: [
      { name: "C++",       tier: "Core",       usedIn: "236+ LeetCode DSA problems & STL",            icon: SiCplusplus, brandColor: "#00599C" },
      { name: "Python",    tier: "Core",       usedIn: "Complaint Auto-Routing ML & NLP pipelines",   icon: SiPython,    brandColor: "#3776AB" },
      { name: "Core Java", tier: "Working",    usedIn: "OOP fundamentals & academic backend projects", icon: FiCode,      brandColor: "#F97316" },
    ],
  },
  {
    category: "AI & Core CS",
    subtitle: "Intelligence, Systems & Workflow",
    note: "smart systems!",
    noteColor: "text-pink-400",
    color: "from-pink-500 to-rose-500",
    glow: "rgba(236, 72, 153, 0.25)",
    ringColor: "rgba(244, 114, 182, 0.45)",
    chartColor: "#EC4899",
    icon: FiCpu,
    skills: [
      { name: "AI/ML Concepts",  tier: "Production", usedIn: "Whisper ASR, 384-d embeddings, FAISS, Gemini", icon: FiCpu,    brandColor: "#EC4899" },
      { name: "Linux",           tier: "Core",       usedIn: "CLI workflows, servers & shell scripting",     icon: SiLinux,  brandColor: "#FCC624" },
      { name: "Agile/Scrum",     tier: "Core",       usedIn: "Sprint delivery at Flying Devs & HashedBit",   icon: FiUsers,  brandColor: "#22D3EE" },
      { name: "Networking & OS", tier: "Working",    usedIn: "HTTP, sockets, concurrency & CS core",         icon: FiServer, brandColor: "#818CF8" },
      { name: "Figma",           tier: "Working",    usedIn: "UI wireframes & responsive layout prototypes", icon: SiFigma,  brandColor: "#F24E1E" },
    ],
  },
];

const TIER_STYLES = {
  Core:       "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  Production: "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
  Working:    "bg-slate-500/15 dark:text-slate-300 text-slate-600 border-slate-500/25",
};

const TOTAL_SKILLS = skillCategories.reduce((s, c) => s + c.skills.length, 0);

const OUTPUT_LINES = [
  { type: "blank" },
  { type: "info", text: "◈  Initializing skill loader v2.5.1..." },
  { type: "info", text: "◈  Fetching manifest .............. done" },
  { type: "blank" },
  { type: "header" },
  { type: "divider" },
  ...skillCategories.map((cat) => ({ type: "skill", cat })),
  { type: "divider" },
  { type: "blank" },
  { type: "summary" },
];

function TerminalLine({ line }) {
  if (line.type === "blank") return <div className="h-2" />;
  if (line.type === "info")
    return <p className="text-amber-400/75 text-xs mt-0.5 font-mono">{line.text}</p>;
  if (line.type === "header")
    return (
      <div className="flex text-xs mt-0.5 font-mono">
        <span className="text-slate-500 uppercase tracking-widest w-36 flex-shrink-0">Category</span>
        <span className="text-slate-500 uppercase tracking-widest">Technologies</span>
      </div>
    );
  if (line.type === "divider")
    return <p className="text-slate-700 text-xs my-0.5 font-mono select-none">{"─".repeat(64)}</p>;
  if (line.type === "skill") {
    const { cat } = line;
    return (
      <div className="flex text-xs py-[3px] items-baseline font-mono">
        <span className="font-semibold w-36 flex-shrink-0" style={{ color: cat.chartColor }}>
          {cat.category}
        </span>
        <span className="text-slate-300">{cat.skills.map((s) => s.name).join(" · ")}</span>
      </div>
    );
  }
  if (line.type === "summary")
    return (
      <p className="text-xs font-mono">
        <span className="text-emerald-400">◈  Loaded: </span>
        <span className="text-cyan-400 font-bold">{skillCategories.length}</span>
        <span className="text-emerald-400"> categories | </span>
        <span className="text-cyan-400 font-bold">{TOTAL_SKILLS}</span>
        <span className="text-emerald-400"> skills | Status: </span>
        <span className="text-cyan-400 font-bold">AVAILABLE FOR HIRE ✓</span>
      </p>
    );
  return null;
}

const SKILLS_CMDS = ["show skills", "skills", "load_skills", "load_skills --verbose"];

function TerminalWindow() {
  const [input, setInput]               = useState("");
  const [history, setHistory]           = useState([]);
  const [streaming, setStreaming]       = useState(null);
  const [linesVisible, setLinesVisible] = useState(0);
  const [running, setRunning]           = useState(false);
  const [blink, setBlink]               = useState(true);
  const [focused, setFocused]           = useState(false);
  const inputRef  = useRef(null);
  const bodyRef   = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    const id = setInterval(() => setBlink((b) => !b), 530);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [history, linesVisible]);

  function clearTimers() {
    timersRef.current.forEach(clearInterval);
    timersRef.current = [];
  }
  useEffect(() => () => clearTimers(), []);

  function startStreaming(cmd) {
    clearTimers();
    setStreaming({ cmd });
    setLinesVisible(0);
    setRunning(true);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setLinesVisible(i);
      if (i >= OUTPUT_LINES.length) {
        clearInterval(timer);
        setHistory((prev) => [...prev, { cmd, type: "skills" }]);
        setStreaming(null);
        setRunning(false);
      }
    }, 120);
    timersRef.current.push(timer);
  }

  function handleSubmit() {
    const cmd   = input.trim();
    const lower = cmd.toLowerCase();
    setInput("");

    if (lower === "clear") {
      setHistory([]);
      setStreaming(null);
      clearTimers();
      setLinesVisible(0);
      setRunning(false);
      return;
    }
    if (lower === "") {
      setHistory((prev) => [...prev, { cmd: "", type: "blank" }]);
      return;
    }
    if (SKILLS_CMDS.includes(lower)) {
      if (running) { clearTimers(); setStreaming(null); setLinesVisible(0); }
      startStreaming(cmd);
      return;
    }
    if (lower === "help") {
      setHistory((prev) => [...prev, { cmd, type: "help" }]);
      return;
    }
    setHistory((prev) => [...prev, { cmd, type: "error" }]);
  }

  return (
    <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700/70 ring-1 ring-slate-800/80">
      <div className="flex items-center gap-3 px-4 py-3 bg-slate-800 border-b border-slate-700/60">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/90" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
          <div className="w-3 h-3 rounded-full bg-green-500/90" />
        </div>
        <span className="text-slate-400 text-xs font-mono mx-auto">adarsh@portfolio: ~</span>
        <span className="text-slate-600 text-xs font-mono">bash</span>
      </div>

      <div
        ref={bodyRef}
        className="bg-slate-950 px-5 sm:px-8 py-6 font-mono text-sm min-h-[320px] max-h-[520px] overflow-y-auto cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        {history.length === 0 && !streaming && (
          <div className="text-xs mb-4 space-y-1">
            <p className="text-slate-400 font-semibold">Welcome to adarsh&apos;s portfolio terminal.</p>
            <p className="text-slate-500">
              Type <span className="text-cyan-400 font-semibold">show skills</span> and press{" "}
              <span className="border border-slate-600 rounded px-1 py-0.5 text-slate-400">Enter</span>{" "}
              to load my skills.
            </p>
            <p className="text-slate-600">Type <span className="text-slate-500">help</span> for all commands.</p>
          </div>
        )}

        {history.map((entry, i) => (
          <div key={i} className="mb-2">
            {entry.cmd !== "" && (
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold select-none">➜</span>
                <span className="text-violet-400 select-none">~</span>
                <span className="text-slate-100">{entry.cmd}</span>
              </div>
            )}
            {entry.type === "skills" && (
              <div className="mt-0.5">
                {OUTPUT_LINES.map((line, idx) => <TerminalLine key={idx} line={line} />)}
              </div>
            )}
            {entry.type === "help" && (
              <div className="mt-1 text-xs space-y-1">
                <p className="text-slate-400">Available commands:</p>
                <p className="pl-3 text-slate-500"><span className="text-cyan-400">show skills</span> — Display technical skills overview</p>
                <p className="pl-3 text-slate-500"><span className="text-cyan-400">help</span> — Show available commands</p>
                <p className="pl-3 text-slate-500"><span className="text-cyan-400">clear</span> — Clear the terminal</p>
              </div>
            )}
            {entry.type === "error" && (
              <p className="text-red-400/80 text-xs mt-0.5">
                bash: <span className="text-red-300">{entry.cmd}</span>: command not found. Type{" "}
                <span className="text-cyan-400">&apos;help&apos;</span> for available commands.
              </p>
            )}
          </div>
        ))}

        {streaming && (
          <div className="mb-2">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold select-none">➜</span>
              <span className="text-violet-400 select-none">~</span>
              <span className="text-slate-100">{streaming.cmd}</span>
            </div>
            <div className="mt-0.5">
              {OUTPUT_LINES.slice(0, linesVisible).map((line, i) => <TerminalLine key={i} line={line} />)}
            </div>
          </div>
        )}

        {!running && (
          <div className="flex items-center gap-2 mt-1" onClick={() => inputRef.current?.focus()}>
            <span className="text-cyan-400 font-bold select-none">➜</span>
            <span className="text-violet-400 select-none">~</span>
            <span className="text-slate-100">{input}</span>
            <span className={`text-cyan-400 font-bold transition-opacity duration-75 ${focused && blink ? "opacity-100" : "opacity-0"}`}>
              █
            </span>
          </div>
        )}

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Terminal input"
          className="absolute opacity-0 pointer-events-none w-px h-px"
        />
      </div>
    </div>
  );
}

const MARQUEE_ITEMS = [
  { label: "React.js",     Icon: SiReact,       color: "#61DAFB" },
  { label: "Node.js",      Icon: SiNodedotjs,   color: "#339933" },
  { label: "MongoDB",      Icon: SiMongodb,     color: "#47A248" },
  { label: "MySQL",        Icon: SiMysql,       color: "#4479A1" },
  { label: "AWS",          Icon: FiCloud,       color: "#FF9900" },
  { label: "Python",       Icon: SiPython,      color: "#3776AB" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { label: "C++",          Icon: SiCplusplus,   color: "#00599C" },
  { label: "JavaScript",   Icon: SiJavascript,  color: "#F7DF1E" },
  { label: "Git",          Icon: SiGit,         color: "#F05032" },
  { label: "Linux",        Icon: SiLinux,       color: "#FCC624" },
  { label: "Figma",        Icon: SiFigma,       color: "#F24E1E" },
];

export default function Skills() {
  const [view, setView]                 = useState("matrix");
  const [activeSkill, setActiveSkill]   = useState(skillCategories[0].skills[0]);

  return (
    <SectionWrapper
      id="skills"
      floating={
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="absolute bottom-20 left-6 hidden xl:block pointer-events-none"
        >
          <div
            className="dark:bg-slate-800/70 bg-white/90 backdrop-blur-sm
                       border dark:border-slate-700/50 border-slate-200
                       rounded-2xl p-4 shadow-card font-mono text-xs
                       w-52 animate-[float_9s_ease-in-out_infinite]"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-amber-400 font-bold">{"{}"}</span>
              <span className="dark:text-slate-400 text-slate-500">package.json</span>
            </div>
            <div className="space-y-1 dark:text-slate-400 text-slate-500">
              <p><span className="text-blue-400">&quot;learning&quot;</span>: [</p>
              <p className="pl-3 text-amber-300">&quot;Next.js 16&quot;,</p>
              <p className="pl-3 text-amber-300">&quot;TypeScript&quot;,</p>
              <p className="pl-3 text-amber-300">&quot;System Design&quot;</p>
              <p>],</p>
              <p><span className="text-blue-400">&quot;streak&quot;</span>: <span className="text-emerald-400">&quot;🔥 ongoing&quot;</span></p>
            </div>
          </div>
        </motion.div>
      }
    >
      <SectionHeading
        label="Skills"
        title="Technical"
        highlight="Expertise"
        variant="serif"
        note="interactive cli!"
        subtitle="Technologies and tools I use to build great products."
      />

      {/* Switcher + Tier Legend */}
      <div className="flex flex-col items-center gap-4 mb-8">
        <div className="inline-flex gap-1.5 p-1.5 rounded-2xl dark:bg-slate-800/75 bg-white border dark:border-slate-700/60 border-slate-200 shadow-md">
          {[
            { id: "matrix", label: "Skill Stack", icon: FiGrid },
            { id: "terminal", label: "Interactive Terminal", icon: FiTerminal },
          ].map(({ id, label, icon: Icon }) => {
            const isActive = view === id;
            return (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`relative flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors
                            ${isActive ? "text-white" : "dark:text-slate-400 text-slate-600 hover:text-cyan-400"}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-glow-cyan -z-0"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Proof Spotlight Strip (updates as you hover/click any skill chip) */}
        {view === "matrix" && activeSkill && (
          <motion.div
            key={activeSkill.name}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full
                       dark:bg-slate-800/70 bg-white border dark:border-cyan-500/25 border-slate-200 shadow-sm text-xs"
          >
            <TwinkleStar size={12} color="#22D3EE" />
            <span className="font-bold dark:text-white text-slate-900">{activeSkill.name}</span>
            <span className="dark:text-slate-500 text-slate-400">·</span>
            <span className="dark:text-slate-300 text-slate-600">{activeSkill.usedIn}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${TIER_STYLES[activeSkill.tier]}`}>
              {activeSkill.tier}
            </span>
          </motion.div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {view === "matrix" ? (
          <motion.div
            key="matrix"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {skillCategories.map((cat, idx) => {
              const CatIcon = cat.icon;
              return (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6
                             border dark:border-slate-700/60 border-slate-200
                             hover:border-cyan-500/40 shadow-sm
                             hover:shadow-[0_16px_40px_-12px_rgba(6,182,212,0.24)]
                             transition-all duration-300 flex flex-col justify-between gap-5"
                >
                  <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${cat.color}`} />
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full blur-2xl opacity-15 group-hover:opacity-40 transition-opacity"
                    style={{ backgroundColor: cat.glow }}
                  />

                  {/* Card Header with orbiting icon crest + HandNote */}
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-11 h-11 flex items-center justify-center flex-shrink-0">
                        <motion.svg
                          viewBox="0 0 48 48"
                          className="absolute inset-0 w-full h-full overflow-visible"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                        >
                          <circle
                            cx="24"
                            cy="24"
                            r="22"
                            fill="none"
                            stroke={cat.ringColor}
                            strokeWidth="1.4"
                            strokeDasharray="3 4"
                          />
                        </motion.svg>
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-sm`}>
                          <CatIcon className="w-4 h-4" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-base dark:text-white text-slate-900 leading-tight">
                          {cat.category}
                        </h3>
                        <p className="font-serif italic text-xs dark:text-slate-400 text-slate-500 mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>

                    <HandNote color={cat.noteColor} className="!text-sm opacity-80 group-hover:opacity-100 flex-shrink-0">
                      {cat.note}
                    </HandNote>
                  </div>

                  {/* Interactive Skill Pill Chips (NO percentages) */}
                  <div className="relative flex flex-wrap gap-2">
                    {cat.skills.map((sk) => {
                      const SkIcon = sk.icon;
                      const isSelected = activeSkill?.name === sk.name;
                      return (
                        <button
                          key={sk.name}
                          type="button"
                          onMouseEnter={() => setActiveSkill(sk)}
                          onClick={() => setActiveSkill(sk)}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold
                                      border transition-all duration-200 text-left
                                      ${isSelected
                                        ? "dark:bg-cyan-500/15 bg-cyan-50 dark:text-cyan-300 text-cyan-700 dark:border-cyan-400/50 border-cyan-400 scale-[1.03] shadow-sm"
                                        : "dark:bg-slate-900/65 bg-slate-50 dark:text-slate-200 text-slate-700 dark:border-slate-700/60 border-slate-200 hover:border-cyan-500/40"
                                      }`}
                        >
                          <SkIcon
                            className="w-3.5 h-3.5 flex-shrink-0"
                            style={sk.brandColor ? { color: sk.brandColor } : undefined}
                          />
                          <span>{sk.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Footer count */}
                  <div className="relative pt-3 border-t dark:border-slate-700/50 border-slate-200/80 flex items-center justify-between text-[11px] font-mono dark:text-slate-400 text-slate-500">
                    <span>{cat.skills.length} technologies</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400">
                      hover skill for proof ✦
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <TerminalWindow />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Infinite Tech Marquee */}
      <div className="mt-10 relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex gap-3 w-max"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(({ label, Icon, color }, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium
                         dark:bg-slate-800/75 bg-white
                         dark:text-slate-300 text-slate-700
                         border dark:border-slate-700/60 border-slate-200 shadow-sm flex-shrink-0"
            >
              <Icon className="w-4 h-4" style={color ? { color } : undefined} />
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
