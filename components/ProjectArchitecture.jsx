"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiActivity, FiInfo, FiPlay, FiSquare, FiX } from "react-icons/fi";
import { DataFlowConnector } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

/* ── Architecture data for each featured project ── */
const ARCH_PROJECTS = [
  {
    id:       "complaint-routing",
    title:    "Complaint Routing System",
    category: "AI/ML Routing",
    gradient: "from-red-500 to-rose-600",
    rows: [
      [
        {
          id:       "ingestion",
          label:    "Multimodal Ingestion",
          sublabel: "Citizen Inputs",
          icon:     "📝",
          gradient: "from-slate-500 to-slate-600",
          detail:   "Ingests citizen complaints via multilingual text, recorded audio statements, or uploaded video files of local infrastructure issues.",
        },
      ],
      [
        {
          id:       "media-processing",
          label:    "Media Processing",
          sublabel: "ASR & Keyframes",
          icon:     "⚙️",
          gradient: "from-amber-500 to-orange-500",
          detail:   "Processes media assets locally: transcribes speech with Whisper-Tiny, extracts acoustic features using Librosa, and captures video keyframes with OpenCV.",
        },
      ],
      [
        {
          id:       "embeddings",
          label:    "Sentence Transformers",
          sublabel: "Semantic Vector",
          icon:     "🤖",
          gradient: "from-violet-500 to-purple-600",
          detail:   "Maps multilingual texts into a shared 384-dimensional vector space using paraphrase-multilingual-MiniLM-L12-v2, aligning different languages semantically.",
        },
      ],
      [
        {
          id:       "ml-models",
          label:    "Predictive ML Models",
          sublabel: "Priority & ETA",
          icon:     "🧠",
          gradient: "from-red-500 to-rose-500",
          detail:   "Scikit-learn Logistic Regression classifies severity (93.3% accuracy), and a Random Forest Regressor estimates resolution ETA (Mean Absolute Error of ~2.25 days).",
        },
        {
          id:       "faiss-index",
          label:    "FAISS Semantic Index",
          sublabel: "Similarity Search",
          icon:     "🔍",
          gradient: "from-cyan-500 to-blue-500",
          detail:   "Runs sub-millisecond inner-product vector search using Meta's FAISS to find the top-5 most similar historical complaints for context.",
        },
      ],
      [
        {
          id:       "routing-engine",
          label:    "Smart Routing Engine",
          sublabel: "Smart Assignment",
          icon:     "🎯",
          gradient: "from-pink-500 to-rose-600",
          detail:   "Routes complaints using a composite score of semantic cosine similarity, zone preference, language compatibility, and active officer workload.",
        },
      ],
      [
        {
          id:       "streamlit-ui",
          label:    "Streamlit Dashboard",
          sublabel: "Command Center",
          icon:     "📊",
          gradient: "from-emerald-500 to-teal-600",
          detail:   "Provides municipal officers with an interactive command center to review complaints, play audio, view keyframes, inspect predictions, and manage assignments.",
        },
      ],
    ],
  },
  {
    id:       "sensai",
    title:    "SensAI",
    category: "AI Career Coach",
    gradient: "from-cyan-500 to-blue-600",
    rows: [
      [
        {
          id:       "browser",
          label:    "User Browser",
          sublabel: "Entry Point",
          icon:     "🌐",
          gradient: "from-slate-500 to-slate-600",
          detail:   "Users access the platform via any modern browser. Next.js handles server-side rendering for fast first-paint and good SEO, then React takes over for client interactions.",
        },
      ],
      [
        {
          id:       "nextjs",
          label:    "Next.js + React",
          sublabel: "Frontend",
          icon:     "⚛️",
          gradient: "from-cyan-500 to-blue-500",
          detail:   "Built with Next.js App Router and React 18. Tailwind CSS provides responsive, utility-first design. Client components manage local state; server components fetch data directly.",
        },
      ],
      [
        {
          id:       "api",
          label:    "Next.js API Routes",
          sublabel: "Server Layer",
          icon:     "⚙️",
          gradient: "from-blue-500 to-indigo-600",
          detail:   "Server-side API routes handle authentication (Clerk), input validation, rate limiting, and coordinate between AI and database layers. Runs on the Node.js runtime.",
        },
      ],
      [
        {
          id:       "prisma",
          label:    "Prisma ORM",
          sublabel: "Data Layer",
          icon:     "🔄",
          gradient: "from-violet-500 to-purple-600",
          detail:   "Type-safe ORM manages PostgreSQL schema, migrations, and queries. Enforces data integrity with relationship tracking and provides a clean query API.",
        },
        {
          id:       "gemini",
          label:    "Gemini AI",
          sublabel: "AI Engine",
          icon:     "🤖",
          gradient: "from-amber-500 to-orange-500",
          detail:   "Google Gemini API powers AI features: resume generation, AI mock interview Q&A, cover letter drafting, and career insights. Prompts are structured server-side for consistent outputs.",
        },
      ],
      [
        {
          id:       "db",
          label:    "PostgreSQL",
          sublabel: "Database",
          icon:     "🗄️",
          gradient: "from-emerald-500 to-teal-600",
          detail:   "Relational database stores user profiles, resumes, interview sessions, and career progression data. Full ACID compliance guarantees data consistency.",
        },
      ],
    ],
  },
  {
    id:       "jobtracker",
    title:    "JobTracker",
    category: "Application Tracker",
    gradient: "from-blue-500 to-indigo-600",
    rows: [
      [
        {
          id:       "browser",
          label:    "User Browser",
          sublabel: "Entry Point",
          icon:     "🌐",
          gradient: "from-slate-500 to-slate-600",
          detail:   "React SPA served globally from Vercel's edge network for low-latency access. Browser handles client-side routing via React Router.",
        },
      ],
      [
        {
          id:       "react",
          label:    "React + TypeScript",
          sublabel: "Frontend",
          icon:     "⚛️",
          gradient: "from-blue-500 to-cyan-500",
          detail:   "Single-page app with TypeScript for full type safety. Features interactive dashboards, kanban application boards, analytics charts, and document management UI.",
        },
      ],
      [
        {
          id:       "express",
          label:    "Express.js REST API",
          sublabel: "Backend",
          icon:     "🚀",
          gradient: "from-indigo-500 to-violet-600",
          detail:   "RESTful API built with Node.js and Express. JWT-based authentication, Zod schema validation, organized route controllers, and middleware error handling.",
        },
      ],
      [
        {
          id:       "mongo",
          label:    "MongoDB Atlas",
          sublabel: "Database",
          icon:     "🗄️",
          gradient: "from-emerald-500 to-green-600",
          detail:   "Flexible document store for job applications, status history, notes, and user files. MongoDB Atlas provides managed cloud hosting, automated backups, and global clusters.",
        },
      ],
    ],
  },
  {
    id:       "hirrd",
    title:    "Hirrd",
    category: "Job Portal",
    gradient: "from-sky-500 to-cyan-500",
    rows: [
      [
        {
          id:       "browser",
          label:    "User Browser",
          sublabel: "Entry Point",
          icon:     "🌐",
          gradient: "from-slate-500 to-slate-600",
          detail:   "Job seekers and employers access the platform through the browser. The app detects user roles and renders a distinct dashboard for each.",
        },
      ],
      [
        {
          id:       "react",
          label:    "React",
          sublabel: "Frontend",
          icon:     "⚛️",
          gradient: "from-sky-500 to-cyan-500",
          detail:   "React SPA with Tailwind CSS. Role-based routing shows job seekers a discovery feed while employers see their listing and applicant management dashboard.",
        },
      ],
      [
        {
          id:       "node",
          label:    "Node.js",
          sublabel: "Backend",
          icon:     "🖥️",
          gradient: "from-cyan-500 to-teal-500",
          detail:   "Node.js server handles authentication, job CRUD operations, application submissions, multi-criteria search, and filtering logic with pagination.",
        },
      ],
      [
        {
          id:       "mongo",
          label:    "MongoDB",
          sublabel: "Database",
          icon:     "🗄️",
          gradient: "from-emerald-500 to-green-600",
          detail:   "NoSQL database storing job listings, applications, and user profiles. Flexible schema easily extends to both employer and job seeker data shapes.",
        },
      ],
    ],
  },
  {
    id:       "carrental",
    title:    "Car Rental",
    category: "Cloud Platform",
    gradient: "from-emerald-500 to-teal-500",
    rows: [
      [
        {
          id:       "browser",
          label:    "User Browser",
          sublabel: "Entry Point",
          icon:     "🌐",
          gradient: "from-slate-500 to-slate-600",
          detail:   "React app served from AWS S3 + CloudFront CDN for globally distributed, low-latency delivery with no server management.",
        },
      ],
      [
        {
          id:       "react",
          label:    "React",
          sublabel: "Frontend",
          icon:     "⚛️",
          gradient: "from-emerald-400 to-teal-500",
          detail:   "React SPA for browsing vehicles, booking management, and account pages. Fully responsive for mobile and desktop users.",
        },
      ],
      [
        {
          id:       "lambda",
          label:    "AWS Lambda",
          sublabel: "Serverless API",
          icon:     "⚡",
          gradient: "from-amber-500 to-orange-500",
          detail:   "Serverless functions auto-scale on demand with zero idle cost. Each Lambda handles a specific operation — listing vehicles, creating bookings, processing payments, sending confirmations.",
        },
      ],
      [
        {
          id:       "dynamo",
          label:    "AWS DynamoDB",
          sublabel: "Database",
          icon:     "🗄️",
          gradient: "from-blue-500 to-indigo-600",
          detail:   "Fully managed NoSQL key-value store with single-digit millisecond latency. Stores vehicle inventory, booking records, and user data with automatic scaling.",
        },
      ],
    ],
  },
];

/* ── Curved SVG split/merge connector for 2-node parallel branches ── */
function BranchFlowConnector({ mode = "split", active = false }) {
  const strokeColor = active
    ? "rgba(var(--theme-accent-rgb), 0.75)"
    : "rgba(var(--theme-accent-rgb), 0.3)";
  const leftPath =
    mode === "split"
      ? "M 140 0 C 140 20, 62 18, 62 38"
      : "M 62 0 C 62 20, 140 18, 140 38";
  const rightPath =
    mode === "split"
      ? "M 140 0 C 140 20, 218 18, 218 38"
      : "M 218 0 C 218 20, 140 18, 140 38";

  return (
    <div className="flex justify-center py-0.5 pointer-events-none select-none w-full">
      <svg width="280" height="38" viewBox="0 0 280 38" className="overflow-visible max-w-full">
        <path d={leftPath} fill="none" stroke={strokeColor} strokeWidth={active ? 2.2 : 1.7} strokeDasharray="4 4" />
        <path d={rightPath} fill="none" stroke={strokeColor} strokeWidth={active ? 2.2 : 1.7} strokeDasharray="4 4" />
        <circle r={active ? 4 : 3} fill="var(--theme-accent)">
          <animateMotion dur={active ? "0.85s" : "1.7s"} repeatCount="indefinite" path={leftPath} />
        </circle>
        <circle r={active ? 4 : 3} fill="var(--theme-accent-2)">
          <animateMotion dur={active ? "0.85s" : "1.7s"} begin="0.25s" repeatCount="indefinite" path={rightPath} />
        </circle>
      </svg>
    </div>
  );
}

/* ── Single architecture node ── */
function ArchNode({ node, isActive, isSimulating = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative flex flex-col items-center text-center px-4 py-3.5 rounded-xl w-full
        min-w-[120px] max-w-[180px] mx-auto
        border transition-all duration-200 cursor-pointer select-none
        ${isSimulating
          ? "dark:bg-slate-700/95 bg-white border-cyan-400 scale-[1.04] shadow-[0_0_28px_rgba(var(--theme-accent-rgb),0.45)]"
          : isActive
            ? "dark:bg-slate-700/90 bg-white border-cyan-400/70 shadow-[0_0_24px_rgba(6,182,212,0.25)]"
            : "dark:bg-slate-800/70 bg-white/80 dark:border-slate-700/50 border-slate-200 hover:border-cyan-500/50 hover:-translate-y-0.5 hover:shadow-md"
        }
      `}
    >
      {/* Top accent bar */}
      <div className={`absolute top-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r ${node.gradient}`} />

      {/* Live simulation indicator dot */}
      {isSimulating && (
        <span className="absolute top-2 left-2 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
      )}

      <span className="text-2xl mb-1.5 mt-0.5">{node.icon}</span>
      <span className="text-xs font-bold dark:text-white text-slate-900 leading-tight">{node.label}</span>
      <span
        className={`mt-1.5 text-[10px] font-mono px-2 py-0.5 rounded-full
                    bg-gradient-to-r ${node.gradient} text-white`}
      >
        {node.sublabel}
      </span>

      {/* Info hint */}
      <FiInfo
        className={`absolute top-2 right-2 w-3 h-3 transition-colors
                    ${isActive || isSimulating ? "text-cyan-400" : "dark:text-slate-600 text-slate-300"}`}
      />
    </button>
  );
}

/* ── Match project or synthesize pipeline ── */
function resolveArchitecture(project) {
  if (!project) return ARCH_PROJECTS[0];
  if (project.archId) {
    const found = ARCH_PROJECTS.find((p) => p.id === project.archId);
    if (found) return found;
  }
  const titleLower = (project.title || "").toLowerCase();
  const byTitle = ARCH_PROJECTS.find((p) => titleLower.includes(p.id) || titleLower.includes(p.title.toLowerCase()));
  if (byTitle) return byTitle;

  const [uiTech = "React", apiTech = "Node.js", dataTech = "Cloud / DB"] = project.tech || [];
  return {
    id: titleLower.replace(/\s+/g, "-"),
    title: project.title,
    category: project.category || "Application",
    gradient: project.gradient || "from-cyan-500 to-blue-600",
    rows: [
      [
        {
          id: "client",
          label: `${uiTech} Client`,
          sublabel: "Presentation",
          icon: "🖥️",
          gradient: "from-cyan-500 to-blue-500",
          detail: `Interactive user interface built with ${uiTech}, providing responsive layouts and fast state updates.`,
        },
      ],
      [
        {
          id: "logic",
          label: `${apiTech} Core`,
          sublabel: "Logic & API",
          icon: "⚙️",
          gradient: "from-indigo-500 to-violet-600",
          detail: project.description || `Core application orchestration powered by ${(project.tech || []).join(", ")}.`,
        },
      ],
      [
        {
          id: "storage",
          label: `${dataTech}`,
          sublabel: "Data / Runtime",
          icon: "🗄️",
          gradient: "from-emerald-500 to-teal-600",
          detail: `Handles persistence, integrations, and key capabilities: ${(project.features || []).slice(0, 2).join("; ")}.`,
        },
      ],
    ],
  };
}

/* ── Shared interactive pipeline renderer with Simulate Data Flow mode ── */
function PipelineFlowView({ arch, compact = false }) {
  const [activeNode, setActiveNode] = useState(arch.rows?.[0]?.[0]?.id ?? null);
  const [simulating, setSimulating] = useState(false);
  const [simRow, setSimRow]         = useState(-1);

  useEffect(() => {
    setSimulating(false);
    setSimRow(-1);
    setActiveNode(compact ? (arch.rows?.[0]?.[0]?.id ?? null) : null);
  }, [arch.id, compact]);

  useEffect(() => {
    if (!simulating) return;
    setSimRow(0);
    setActiveNode(arch.rows[0]?.[0]?.id ?? null);

    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      if (step >= arch.rows.length) {
        setSimulating(false);
        setSimRow(-1);
        clearInterval(timer);
        return;
      }
      setSimRow(step);
      setActiveNode(arch.rows[step]?.[0]?.id ?? null);
    }, 1050);

    return () => clearInterval(timer);
  }, [simulating, arch]);

  const activeDetail = arch.rows.flat().find((n) => n.id === activeNode);
  const simStageLabel = simRow >= 0
    ? arch.rows[simRow]?.map((n) => n.label).join(" + ")
    : null;

  return (
    <div className="space-y-4">
      {/* Simulation control bar & live stage ticker */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
        <button
          onClick={() => {
            if (simulating) {
              setSimulating(false);
              setSimRow(-1);
            } else {
              setSimulating(true);
            }
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200
            ${simulating
              ? "dark:bg-rose-500/15 bg-rose-50 dark:text-rose-300 text-rose-600 dark:border-rose-500/40 border-rose-200"
              : "dark:bg-cyan-500/10 bg-sky-50 dark:text-cyan-300 text-sky-700 dark:border-cyan-500/35 border-sky-200 hover:scale-[1.03]"
            }`}
        >
          {simulating ? (
            <>
              <FiSquare className="w-3 h-3 fill-current" />
              Stop Simulation
            </>
          ) : (
            <>
              <FiPlay className="w-3 h-3 fill-current" />
              Simulate Data Flow
            </>
          )}
        </button>

        <div className="flex items-center gap-1.5 text-[11px] font-mono dark:text-slate-400 text-slate-600">
          <FiActivity className={`w-3.5 h-3.5 ${simulating ? "text-emerald-400 animate-pulse" : "dark:text-slate-500 text-slate-400"}`} />
          {simulating && simStageLabel ? (
            <span>
              Stage <strong className="dark:text-cyan-300 text-sky-600">{simRow + 1}/{arch.rows.length}</strong>: {simStageLabel}
            </span>
          ) : (
            <span>{arch.rows.length} stages • click any node</span>
          )}
        </div>
      </div>

      {/* Flow diagram */}
      <div className="flex flex-col items-center">
        {arch.rows.map((row, rowIdx) => {
          const prevLen = rowIdx > 0 ? arch.rows[rowIdx - 1].length : 1;
          const currLen = row.length;
          const branchMode = prevLen === 1 && currLen > 1 ? "split" : prevLen > 1 && currLen === 1 ? "merge" : null;
          const edgeActive = simulating && (simRow === rowIdx || simRow === rowIdx - 1);

          return (
            <div key={rowIdx} className="w-full flex flex-col items-center">
              {rowIdx > 0 && (
                branchMode ? (
                  <BranchFlowConnector mode={branchMode} active={edgeActive} />
                ) : (
                  <DataFlowConnector height={32} delay={rowIdx * 0.2} />
                )
              )}

              <div className="relative flex items-center justify-center gap-3 w-full">
                {row.map((node) => (
                  <motion.div
                    key={node.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="z-10 flex-1"
                    style={{ maxWidth: compact ? 190 : 180 }}
                  >
                    <ArchNode
                      node={node}
                      isActive={activeNode === node.id}
                      isSimulating={simulating && simRow === rowIdx}
                      onClick={() => {
                        setSimulating(false);
                        setSimRow(-1);
                        setActiveNode(activeNode === node.id ? null : node.id);
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail panel */}
      <AnimatePresence mode="wait">
        {activeDetail && (
          <motion.div
            key={activeDetail.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22 }}
            className="dark:bg-slate-800/80 bg-white rounded-xl p-4 border dark:border-cyan-500/30 border-slate-200"
          >
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0">{activeDetail.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-bold text-sm dark:text-white text-slate-900">
                    {activeDetail.label}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full bg-gradient-to-r ${activeDetail.gradient} text-white`}>
                    {activeDetail.sublabel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                  {activeDetail.detail}
                </p>
              </div>
              <button
                onClick={() => setActiveNode(null)}
                className="dark:text-slate-500 text-slate-400 hover:text-red-400 transition-colors"
                aria-label="Close node detail"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!activeNode && (
        <p className="text-center text-xs dark:text-slate-500 text-slate-400 font-mono">
          Click any node above to inspect its role in the pipeline
        </p>
      )}
    </div>
  );
}

/**
 * EmbeddedArchitectureDiagram — Interactive node-by-node pipeline diagram
 * with animated DataFlowConnector SVGs and live flow simulation, designed for ProjectExplainerModal.
 */
export function EmbeddedArchitectureDiagram({ project }) {
  const arch = resolveArchitecture(project);
  return <PipelineFlowView arch={arch} compact />;
}

/* ── Component ── */
export default function ProjectArchitecture() {
  const [activeProject, setActiveProject] = useState(0);
  const project = ARCH_PROJECTS[activeProject];

  return (
    <SectionWrapper id="architecture" alternate>
      <SectionHeading
        label="Architecture"
        title="Project"
        highlight="Diagrams"
        subtitle="Visualize how each project is built — click any component or simulate live packet flow."
      />

      {/* Project selector tabs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-2 mb-10"
      >
        {ARCH_PROJECTS.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setActiveProject(i)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
              ${activeProject === i
                ? `bg-gradient-to-r ${p.gradient} text-white border-transparent shadow-md scale-105`
                : "dark:bg-slate-800/50 bg-white dark:text-slate-300 text-slate-700 dark:border-slate-700/50 border-slate-200 hover:border-cyan-500/50 hover:text-cyan-400"
              }`}
          >
            <span className="hidden sm:inline">{p.title}</span>
            <span className="sm:hidden">{p.title.split(" ")[0]}</span>
          </button>
        ))}
      </motion.div>

      {/* Diagram area */}
      <div className="max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            <PipelineFlowView arch={project} />
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
