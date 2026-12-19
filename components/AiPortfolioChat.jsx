"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiBriefcase, FiCheckCircle, FiMessageSquare, FiSend, FiTarget, FiX } from "react-icons/fi";
import { SiGoogle } from "react-icons/si";

const SUGGESTED = [
  "What projects has Adarsh built?",
  "Tell me about his internships",
  "Is he available for hire?",
  "Tell me about SensAI",
];

const SAMPLE_JDS = [
  {
    label: "Full Stack (React/Node)",
    text: "Looking for a Full Stack Developer skilled in React.js, Next.js, TypeScript, Node.js, Express, MongoDB/PostgreSQL, and REST APIs. Experience with AWS and Agile sprints is a plus.",
  },
  {
    label: "AI / Python Engineer",
    text: "Hiring an AI Engineer experienced in Python, LLM APIs (Gemini/OpenAI), Hugging Face embeddings, FAISS vector search, Scikit-learn, and building interactive web dashboards.",
  },
];

const WELCOME = {
  role: "assistant",
  content: "Hi! I'm Adarsh's AI assistant. Ask about his work, or switch to Match JD to check how his profile fits your role. 👋",
};

export default function AiPortfolioChat() {
  const [open, setOpen]           = useState(false);
  const [mode, setMode]           = useState("chat"); // "chat" | "jd"
  const [messages, setMessages]   = useState([WELCOME]);
  const [input, setInput]         = useState("");
  const [loading, setLoading]     = useState(false);

  const [jdText, setJdText]       = useState("");
  const [jdLoading, setJdLoading] = useState(false);
  const [jdResult, setJdResult]   = useState(null);
  const [jdError, setJdError]     = useState("");

  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open && mode === "chat") setTimeout(() => inputRef.current?.focus(), 100);
  }, [open, mode]);

  const send = async (text) => {
    const userText = (text ?? input).trim();
    if (!userText || loading) return;
    setInput("");

    const userMsg = { role: "user", content: userText };
    const next = [...messages, userMsg];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch("/api/portfolio-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m.role !== "assistant" || m !== WELCOME) }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply || "Sorry, I couldn't get a response." }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const analyzeJd = async (overrideText) => {
    const text = (overrideText ?? jdText).trim();
    if (text.length < 15 || jdLoading) {
      setJdError("Paste at least a short job description (15+ characters).");
      return;
    }
    setJdError("");
    setJdLoading(true);
    try {
      const res = await fetch("/api/portfolio-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "jd-match", jd: text }),
      });
      const data = await res.json();
      if (!res.ok || !data.match) throw new Error(data.error || "Failed");
      setJdResult(data.match);
    } catch (err) {
      setJdError(err.message || "Could not analyze JD.");
    } finally {
      setJdLoading(false);
    }
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full
                    flex items-center justify-center shadow-xl border
                    transition-colors duration-200
                    ${open
                      ? "bg-slate-800 border-slate-600 text-slate-300"
                      : "bg-gradient-to-br from-cyan-500 to-blue-600 border-transparent text-white shadow-[0_0_24px_rgba(6,182,212,0.4)]"
                    }`}
        aria-label="Open portfolio AI assistant"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <FiX className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <FiMessageSquare className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed bottom-24 right-6 z-40 w-[345px] sm:w-[400px]
                       dark:bg-slate-900 bg-white rounded-2xl shadow-2xl
                       border dark:border-slate-700/60 border-slate-200
                       flex flex-col overflow-hidden"
            style={{ maxHeight: "min(560px, calc(100vh - 120px))" }}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b dark:border-slate-800 border-slate-100 flex-shrink-0 space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <SiGoogle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold dark:text-white text-slate-900 leading-tight">
                    Portfolio Assistant
                  </p>
                  <p className="text-[11px] dark:text-slate-500 text-slate-400">
                    Chat or match a Job Description
                  </p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] text-emerald-400 font-medium">Online</span>
                </div>
              </div>

              {/* Mode switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl dark:bg-slate-800 bg-slate-100">
                {[
                  { id: "chat", label: "Ask AI", icon: FiMessageSquare },
                  { id: "jd", label: "Match JD", icon: FiTarget },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setMode(id)}
                    className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all
                                ${mode === id
                                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm"
                                  : "dark:text-slate-400 text-slate-600 hover:dark:text-slate-200"
                                }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {mode === "chat" ? (
              <>
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed
                          ${msg.role === "user"
                            ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-br-sm"
                            : "dark:bg-slate-800 bg-slate-100 dark:text-slate-200 text-slate-700 rounded-bl-sm"
                          }`}
                      >
                        {msg.content}
                      </div>
                    </motion.div>
                  ))}

                  {loading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                      <div className="dark:bg-slate-800 bg-slate-100 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full dark:bg-slate-500 bg-slate-400"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                  <div ref={bottomRef} />
                </div>

                {messages.length <= 1 && (
                  <div className="px-4 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
                    {SUGGESTED.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="text-[11px] px-2.5 py-1 rounded-full
                                   dark:bg-slate-800 bg-slate-100
                                   dark:text-slate-300 text-slate-600
                                   dark:border-slate-700 border-slate-200 border
                                   hover:border-cyan-500/50 hover:text-cyan-400
                                   transition-colors duration-150"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                <div className="px-3 pb-3 pt-2 border-t dark:border-slate-800 border-slate-100 flex-shrink-0">
                  <div className="flex items-center gap-2 dark:bg-slate-800 bg-slate-50 rounded-xl px-3 py-2 border dark:border-slate-700 border-slate-200">
                    <input
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          send();
                        }
                      }}
                      placeholder="Ask something…"
                      className="flex-1 bg-transparent text-sm dark:text-slate-200 text-slate-800 dark:placeholder-slate-600 placeholder-slate-400 outline-none min-w-0"
                    />
                    <button
                      onClick={() => send()}
                      disabled={!input.trim() || loading}
                      className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 disabled:opacity-30 hover:opacity-90 transition-opacity"
                    >
                      <FiSend className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* ── Match JD Mode ── */
              <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_JDS.map((sample) => (
                    <button
                      key={sample.label}
                      onClick={() => {
                        setJdText(sample.text);
                        analyzeJd(sample.text);
                      }}
                      className="text-[11px] px-2.5 py-1 rounded-full dark:bg-slate-800 bg-slate-100 dark:text-cyan-300 text-cyan-600 border dark:border-slate-700 border-slate-200 hover:border-cyan-500/50 transition-colors"
                    >
                      Try: {sample.label}
                    </button>
                  ))}
                </div>

                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  rows={4}
                  placeholder="Paste a Job Description or role requirements here..."
                  className="w-full p-3 rounded-xl text-xs dark:bg-slate-800 bg-slate-50 border dark:border-slate-700 border-slate-200 dark:text-slate-200 text-slate-800 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none focus:border-cyan-500/60 resize-none"
                />

                {jdError && <p className="text-xs text-rose-400">{jdError}</p>}

                <button
                  onClick={() => analyzeJd()}
                  disabled={jdLoading}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-1.5"
                >
                  <FiBriefcase className="w-3.5 h-3.5" />
                  {jdLoading ? "Analyzing Fit..." : "Analyze Role Fit"}
                </button>

                {jdResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl p-3.5 dark:bg-slate-800/80 bg-slate-50 border dark:border-cyan-500/30 border-cyan-200 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold dark:text-slate-300 text-slate-700">
                        Role Match Score
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {jdResult.matchScore}% Match
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full dark:bg-slate-700 bg-slate-200 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${jdResult.matchScore}%` }}
                        transition={{ duration: 0.6 }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
                      />
                    </div>

                    <p className="text-xs dark:text-slate-300 text-slate-700 leading-relaxed">
                      {jdResult.verdict}
                    </p>

                    {jdResult.matchedSkills?.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {jdResult.matchedSkills.map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-300 text-cyan-700 border dark:border-cyan-500/25 border-cyan-200"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}

                    {jdResult.relevantProjects?.length > 0 && (
                      <div className="space-y-1.5 pt-1 border-t dark:border-slate-700/60 border-slate-200">
                        <p className="text-[10px] font-mono uppercase tracking-wider dark:text-slate-400 text-slate-500">
                          Top Matching Projects
                        </p>
                        {jdResult.relevantProjects.map((proj) => (
                          <div key={proj.name} className="text-[11px]">
                            <span className="font-semibold dark:text-white text-slate-900">{proj.name}: </span>
                            <span className="dark:text-slate-400 text-slate-600">{proj.why}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {jdResult.highlights?.length > 0 && (
                      <ul className="space-y-1 pt-1 border-t dark:border-slate-700/60 border-slate-200">
                        {jdResult.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-1.5 text-[11px] dark:text-slate-300 text-slate-600">
                            <FiCheckCircle className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
