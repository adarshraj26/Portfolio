"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiPause,
  FiPlay,
  FiX,
} from "react-icons/fi";

const TOUR_STOPS = [
  {
    id: "dev-stats",
    badge: "01 · Impact Metrics",
    title: "Production-Ready Numbers",
    summary:
      "12+ shipped projects, 1,200+ GitHub commits, and 300+ DSA problems solved across LeetCode & HackerRank.",
    durationMs: 7500,
  },
  {
    id: "experience",
    badge: "02 · Internships",
    title: "Flying Devs & HashedBit",
    summary:
      "+15% user engagement, -20% DynamoDB retrieval latency, and +30% faster React UI delivery across Agile sprints.",
    durationMs: 7500,
  },
  {
    id: "projects",
    badge: "03 · Flagship Builds",
    title: "AI Routing, SensAI & Clean Code",
    summary:
      "Multilingual Complaint Routing (93.3% ML + FAISS), SensAI career coach, plus interactive Architecture & Code Highlights below.",
    durationMs: 7500,
  },
  {
    id: "contact",
    badge: "04 · Ready to Join",
    title: "Immediate Joiner · Let's Talk",
    summary:
      "Open to Full Stack, Backend, and AI Engineering roles (India / Remote). Grab the PDF resume or send a message directly.",
    durationMs: 7500,
    isFinal: true,
  },
];

/**
 * RecruiterTour — 30-second interactive guided walkthrough for hiring managers.
 * Registers window.__startRecruiterTour() so RecruiterBrief (or any CTA) can launch it.
 */
export default function RecruiterTour() {
  const [active, setActive]   = useState(false);
  const [step, setStep]       = useState(0);
  const [paused, setPaused]   = useState(false);

  useEffect(() => {
    window.__startRecruiterTour = () => {
      setStep(0);
      setPaused(false);
      setActive(true);
    };
    return () => {
      delete window.__startRecruiterTour;
    };
  }, []);

  /* Scroll to the current stop and highlight the section temporarily */
  useEffect(() => {
    if (!active) return;
    const stop = TOUR_STOPS[step];
    const el = document.getElementById(stop.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("ring-2", "ring-cyan-400/60", "rounded-3xl");
      return () => {
        el.classList.remove("ring-2", "ring-cyan-400/60", "rounded-3xl");
      };
    }
  }, [active, step]);

  /* Auto-advance ~7.5s per stop unless paused */
  useEffect(() => {
    if (!active || paused) return;
    const duration = TOUR_STOPS[step]?.durationMs ?? 7500;
    const timer = setTimeout(() => {
      if (step < TOUR_STOPS.length - 1) {
        setStep((s) => s + 1);
      } else {
        setPaused(true);
      }
    }, duration);
    return () => clearTimeout(timer);
  }, [active, paused, step]);

  /* ESC to exit */
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const current = TOUR_STOPS[step];

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[95] w-[calc(100%-2rem)] max-w-xl"
        >
          <div
            className="relative overflow-hidden rounded-2xl p-4 sm:p-5
                       dark:bg-slate-900/95 bg-white/95
                       border-2 dark:border-cyan-500/45 border-sky-400/60
                       shadow-[0_18px_50px_rgba(0,0,0,0.32)]"
          >
            {/* Animated step progress bar */}
            <div className="absolute top-0 left-0 right-0 h-1 dark:bg-slate-800 bg-slate-100">
              {!paused ? (
                <motion.div
                  key={`${step}-running`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: current.durationMs / 1000, ease: "linear" }}
                  style={{
                    originX: 0,
                    background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                  }}
                  className="h-full w-full"
                />
              ) : (
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${((step + 1) / TOUR_STOPS.length) * 100}%`,
                    background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                  }}
                />
              )}
            </div>

            <div className="flex items-start justify-between gap-3 pt-1">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-white"
                    style={{
                      background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                    }}
                  >
                    {current.badge}
                  </span>
                  <span className="text-[11px] font-mono dark:text-slate-400 text-slate-500">
                    30s Recruiter Tour · {step + 1}/{TOUR_STOPS.length}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold dark:text-white text-slate-900">
                  {current.title}
                </h4>
                <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              <button
                onClick={() => setActive(false)}
                aria-label="Close recruiter tour"
                className="p-1.5 rounded-lg dark:text-slate-400 text-slate-500 hover:text-rose-400 transition-colors flex-shrink-0"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t dark:border-slate-800 border-slate-200">
              {/* Step Dots */}
              <div className="flex items-center gap-1.5">
                {TOUR_STOPS.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setStep(idx)}
                    aria-label={`Go to step ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      idx === step
                        ? "w-6 bg-cyan-400"
                        : "w-2 dark:bg-slate-700 bg-slate-300 hover:bg-cyan-400/60"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium
                             dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-700
                             hover:border-cyan-500/40 border border-transparent transition-colors"
                >
                  {paused ? <FiPlay className="w-3 h-3" /> : <FiPause className="w-3 h-3" />}
                  {paused ? "Resume" : "Pause"}
                </button>

                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="p-1.5 rounded-lg dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-700
                             disabled:opacity-35 hover:text-cyan-400 transition-colors"
                  aria-label="Previous stop"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>

                {current.isFinal ? (
                  <button
                    onClick={() => {
                      setActive(false);
                      window.__openResume?.();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white shadow-md"
                    style={{
                      background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                    }}
                  >
                    <FiDownload className="w-3.5 h-3.5" />
                    Open Resume
                  </button>
                ) : (
                  <button
                    onClick={() => setStep((s) => Math.min(TOUR_STOPS.length - 1, s + 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white shadow-md"
                    style={{
                      background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                    }}
                  >
                    Next
                    <FiChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
