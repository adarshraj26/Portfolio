"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  FiCheck,
  FiCode,
  FiCopy,
  FiCpu,
  FiDatabase,
  FiExternalLink,
  FiLayers,
  FiZap,
} from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const SNIPPETS = [
  {
    id: "dynamodb",
    file: "dynamodb-query.ts",
    title: "AWS DynamoDB GSI Query",
    project: "Flying Devs · Production Web App",
    impact: "-20% Retrieval Latency",
    icon: FiDatabase,
    badgeColor: "from-amber-400 to-orange-500",
    repoUrl: "https://github.com/adarshraj26",
    lines: [
      { code: "import { QueryCommand } from '@aws-sdk/lib-dynamodb';", type: "import" },
      { code: "", type: "plain" },
      { code: "// Replaced full-table Scan with projected GSI Query", type: "comment" },
      { code: "export async function fetchActiveInventory(zoneId: string, cursor?: string) {", type: "keyword" },
      { code: "  const command = new QueryCommand({", type: "plain" },
      { code: "    TableName: process.env.INVENTORY_TABLE!,", type: "plain" },
      { code: "    IndexName: 'GSI_ZoneStatus_UpdatedAt',", type: "highlight" },
      { code: "    KeyConditionExpression: 'zoneId = :z AND begins_with(sk, :prefix)',", type: "highlight" },
      { code: "    ProjectionExpression: 'itemId, title, dailyRate, #status',", type: "highlight" },
      { code: "    ExpressionAttributeNames: { '#status': 'status' },", type: "plain" },
      { code: "    ExpressionAttributeValues: { ':z': zoneId, ':prefix': 'ACTIVE#' },", type: "plain" },
      { code: "    Limit: 24,", type: "plain" },
      { code: "    ExclusiveStartKey: cursor ? JSON.parse(atob(cursor)) : undefined,", type: "plain" },
      { code: "  });", type: "plain" },
      { code: "", type: "plain" },
      { code: "  const { Items = [], LastEvaluatedKey } = await docClient.send(command);", type: "plain" },
      { code: "  return {", type: "keyword" },
      { code: "    items: Items,", type: "plain" },
      { code: "    nextCursor: LastEvaluatedKey ? btoa(JSON.stringify(LastEvaluatedKey)) : null,", type: "plain" },
      { code: "  };", type: "plain" },
      { code: "}", type: "keyword" },
    ],
    annotations: [
      {
        tag: "Lines 7–9",
        title: "GSI + ProjectionExpression",
        body: "Eliminated costly table scans and stripped unused payload attributes before wire transfer, cutting DynamoDB retrieval latency by 20%.",
        highlightRange: [7, 9],
      },
      {
        tag: "Line 13",
        title: "Stateless Cursor Pagination",
        body: "Encoded LastEvaluatedKey into an opaque base64 cursor so infinite scroll / page jumps stay O(1) without offset scans.",
        highlightRange: [12, 13],
      },
      {
        tag: "Production Result",
        title: "Predictable Read Units",
        body: "Bounded reads to 24 items per query, preventing cold-cache spikes and keeping React UI updates snappy.",
        highlightRange: [16, 19],
      },
    ],
  },
  {
    id: "faiss",
    file: "complaint-router.py",
    title: "FAISS + Composite Officer Routing",
    project: "Multilingual Complaint Auto-Routing",
    impact: "93.3% Accuracy · Sub-ms Search",
    icon: FiCpu,
    badgeColor: "from-rose-500 to-pink-600",
    repoUrl: "https://github.com/adarshraj26",
    lines: [
      { code: "def rank_officers(query_vec: np.ndarray, zone: str, lang: str) -> list[dict]:", type: "keyword" },
      { code: "    # 1. L2-normalize so Inner Product == Cosine Similarity in FAISS", type: "comment" },
      { code: "    faiss.normalize_L2(query_vec)", type: "highlight" },
      { code: "    scores, ids = faiss_index.search(query_vec, k=5)", type: "highlight" },
      { code: "", type: "plain" },
      { code: "    candidates = []", type: "plain" },
      { code: "    for sim, ticket_id in zip(scores[0], ids[0]):", type: "keyword" },
      { code: "        officer = resolve_officer(ticket_id)", type: "plain" },
      { code: "        load_penalty = min(officer.active_cases / officer.max_capacity, 1.0)", type: "highlight" },
      { code: "        zone_bonus = 0.20 if officer.zone == zone else 0.0", type: "plain" },
      { code: "        lang_bonus = 0.15 if lang in officer.languages else 0.0", type: "plain" },
      { code: "", type: "plain" },
      { code: "        composite = (0.55 * float(sim)) + zone_bonus + lang_bonus - (0.25 * load_penalty)", type: "highlight" },
      { code: "        candidates.append({'officer': officer.name, 'score': round(composite, 3)})", type: "plain" },
      { code: "", type: "plain" },
      { code: "    return sorted(candidates, key=lambda c: c['score'], reverse=True)", type: "keyword" },
    ],
    annotations: [
      {
        tag: "Lines 3–4",
        title: "Normalized FAISS Inner-Product",
        body: "384-d MiniLM multilingual vectors are L2-normalized before search, turning cosine similarity into sub-millisecond inner product lookups.",
        highlightRange: [3, 4],
      },
      {
        tag: "Lines 9–13",
        title: "Multi-Factor Composite Score",
        body: "Balances historical semantic similarity (55%) with geo-zone match, spoken language fit, and an active workload penalty.",
        highlightRange: [9, 13],
      },
      {
        tag: "Tradeoff Chosen",
        title: "Transparent Determinism",
        body: "Municipal dispatchers can audit why an officer was recommended instead of trusting an opaque black-box score.",
        highlightRange: [14, 16],
      },
    ],
  },
  {
    id: "sensai",
    file: "sensai-career.ts",
    title: "Next.js + Gemini Structured Analysis",
    project: "SensAI · AI Career Coach",
    impact: "Typed JSON · Zero Parse Failures",
    icon: FiLayers,
    badgeColor: "from-cyan-400 to-blue-600",
    repoUrl: "https://github.com/adarshraj26/SensAI",
    lines: [
      { code: "const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);", type: "plain" },
      { code: "", type: "plain" },
      { code: "export async function generateIndustryInsights(industry: string) {", type: "keyword" },
      { code: "  const model = genAI.getGenerativeModel({", type: "plain" },
      { code: "    model: 'gemini-1.5-flash',", type: "highlight" },
      { code: "    generationConfig: { responseMimeType: 'application/json' },", type: "highlight" },
      { code: "  });", type: "plain" },
      { code: "", type: "plain" },
      { code: "  const result = await model.generateContent(buildInsightPrompt(industry));", type: "plain" },
      { code: "  const parsed = InsightSchema.parse(JSON.parse(result.response.text()));", type: "highlight" },
      { code: "", type: "plain" },
      { code: "  return db.industryInsight.upsert({", type: "plain" },
      { code: "    where: { industry },", type: "plain" },
      { code: "    update: { ...parsed, nextUpdate: addDays(new Date(), 7) },", type: "highlight" },
      { code: "    create: { industry, ...parsed, nextUpdate: addDays(new Date(), 7) },", type: "plain" },
      { code: "  });", type: "plain" },
      { code: "}", type: "keyword" },
    ],
    annotations: [
      {
        tag: "Lines 5–6",
        title: "Enforced JSON Mime Output",
        body: "Instructs Gemini to emit strict JSON directly, avoiding fragile regex markdown stripping in production.",
        highlightRange: [5, 6],
      },
      {
        tag: "Line 10",
        title: "Runtime Schema Validation",
        body: "Validates every AI payload through Zod before persisting to PostgreSQL via Prisma so dashboard charts never crash.",
        highlightRange: [10, 10],
      },
      {
        tag: "Line 14",
        title: "7-Day Cache + Cron Refresh",
        body: "Caches industry benchmarks in Postgres and refreshes weekly via Inngest background jobs, slashing repeat API cost.",
        highlightRange: [14, 15],
      },
    ],
  },
];

function getLineColor(type) {
  switch (type) {
    case "comment":
      return "dark:text-slate-500 text-slate-400 italic";
    case "keyword":
      return "dark:text-purple-300 text-indigo-700 font-medium";
    case "import":
      return "dark:text-cyan-300 text-sky-700";
    case "highlight":
      return "dark:text-emerald-300 text-emerald-700 font-medium";
    default:
      return "dark:text-slate-200 text-slate-800";
  }
}

/**
 * CodeHighlights — Sleek 3-tab VS Code snippet showcase highlighting
 * real production engineering decisions, tradeoffs, and measurable gains.
 */
export default function CodeHighlights() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoverRange, setHoverRange] = useState(null);
  const [copied, setCopied] = useState(false);

  const snippet = SNIPPETS[activeIdx];

  function copyCode() {
    const raw = snippet.lines.map((l) => l.code).join("\n");
    navigator.clipboard?.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <SectionWrapper id="code-highlights" alternate>
      <SectionHeading
        label="Engineering Craft"
        title="Clean Code"
        highlight="Highlights"
        variant="underline"
        note="real decisions!"
        subtitle="Real patterns I've shipped — inspect the tradeoffs behind latency cuts, vector search, and typed AI pipelines."
      />

      <div className="max-w-5xl mx-auto">
        {/* Top File Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {SNIPPETS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveIdx(idx);
                  setHoverRange(null);
                }}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-150
                  ${isActive
                    ? "text-white border-transparent shadow-md"
                    : "dark:bg-slate-800/70 bg-white dark:text-slate-300 text-slate-700 dark:border-slate-700/60 border-slate-200 hover:border-cyan-500/40"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="code-tab-indicator"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                    }}
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10 font-mono">{tab.file}</span>
              </button>
            );
          })}
        </div>

        {/* Main Bento Split: Editor + Annotated Decisions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={snippet.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="grid lg:grid-cols-12 gap-5 items-stretch"
          >
            {/* Left: VS Code Editor Window (7 cols) */}
            <div
              className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden
                         dark:bg-slate-900 bg-white
                         border dark:border-slate-700/60 border-slate-200 shadow-lg"
            >
              {/* Editor Titlebar */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b dark:border-slate-800 border-slate-200 dark:bg-slate-950/60 bg-slate-50">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <FiCode className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0" />
                    <span className="text-xs font-mono font-semibold dark:text-slate-200 text-slate-800 truncate">
                      {snippet.file}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-gradient-to-r ${snippet.badgeColor} text-white`}
                  >
                    <FiZap className="w-2.5 h-2.5" />
                    {snippet.impact}
                  </span>

                  <button
                    onClick={copyCode}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono
                               dark:bg-slate-800 bg-white dark:text-slate-300 text-slate-700
                               border dark:border-slate-700 border-slate-200
                               hover:border-cyan-500/50 transition-colors"
                    aria-label="Copy snippet"
                  >
                    {copied ? <FiCheck className="w-3 h-3 text-emerald-400" /> : <FiCopy className="w-3 h-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Code Lines */}
              <div className="flex-1 overflow-x-auto py-3 px-2 font-mono text-[11px] sm:text-xs leading-6">
                {snippet.lines.map((line, i) => {
                  const lineNo = i + 1;
                  const isFocused =
                    hoverRange && lineNo >= hoverRange[0] && lineNo <= hoverRange[1];
                  return (
                    <div
                      key={lineNo}
                      className={`flex items-start px-2 rounded transition-colors duration-150 ${
                        isFocused
                          ? "dark:bg-cyan-500/15 bg-sky-100/90"
                          : line.type === "highlight"
                            ? "dark:bg-emerald-500/[0.06] bg-emerald-50/70"
                            : ""
                      }`}
                    >
                      <span className="w-7 flex-shrink-0 select-none text-right pr-3 dark:text-slate-600 text-slate-400 tabular-nums">
                        {lineNo}
                      </span>
                      <pre className={`whitespace-pre ${getLineColor(line.type)}`}>
                        {line.code || " "}
                      </pre>
                    </div>
                  );
                })}
              </div>

              {/* Editor Status Bar */}
              <div className="flex items-center justify-between px-4 py-2 border-t dark:border-slate-800 border-slate-200 dark:bg-slate-950/60 bg-slate-50 text-[11px] font-mono dark:text-slate-400 text-slate-600">
                <span>{snippet.project}</span>
                <a
                  href={snippet.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 dark:text-cyan-400 text-sky-600 hover:underline font-semibold"
                >
                  GitHub <FiExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Right: Annotated Engineering Decisions (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="px-1">
                <p className="text-xs font-mono uppercase tracking-widest dark:text-slate-400 text-slate-500">
                  {snippet.title} · Hover to highlight lines
                </p>
              </div>

              {snippet.annotations.map((note) => (
                <div
                  key={note.title}
                  onMouseEnter={() => setHoverRange(note.highlightRange)}
                  onMouseLeave={() => setHoverRange(null)}
                  className="flex-1 rounded-2xl p-4 cursor-default
                             dark:bg-slate-800/70 bg-white
                             border dark:border-slate-700/60 border-slate-200
                             hover:border-cyan-500/50 transition-colors duration-150 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold dark:text-white text-slate-900">
                      {note.title}
                    </h4>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold dark:bg-cyan-500/15 bg-sky-50 dark:text-cyan-300 text-sky-700 border dark:border-cyan-500/25 border-sky-200">
                      {note.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
