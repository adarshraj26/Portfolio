"use client";
import { AnimatePresence, motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { useRecruiterMode } from "./RecruiterModeContext";

export default function RecruiterModeToggle({ mobileSidebar, inline }) {
  const { recruiterMode, setRecruiterMode } = useRecruiterMode();

  if (mobileSidebar) {
    return (
      <button
        onClick={() => setRecruiterMode((v) => !v)}
        className={`w-full flex items-center justify-between gap-2 px-4 py-2 rounded-full shadow border border-amber-500 bg-white dark:bg-slate-900 transition-colors duration-200 focus:outline-none ${
          recruiterMode ? "bg-amber-100 dark:bg-amber-900/50" : ""
        }`}
        title={recruiterMode ? "Disable Recruiter Mode" : "Enable Recruiter Mode"}
      >
        <span className="font-bold text-amber-600 dark:text-amber-400 text-xs">Recruiter Mode</span>
        <span className="flex items-center gap-2">
          <span
            className={`relative w-10 h-6 flex items-center rounded-full transition-colors duration-200 ${
              recruiterMode ? "bg-amber-500" : "bg-amber-200 dark:bg-amber-900/60"
            }`}
          >
            <span
              className={`absolute left-0 top-0 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${
                recruiterMode
                  ? "translate-x-4 border-2 border-amber-600"
                  : "translate-x-0 border border-amber-400"
              }`}
              style={{ boxSizing: "border-box" }}
            />
          </span>
          <FiBriefcase className={`w-4 h-4 ${recruiterMode ? "text-amber-600" : "text-amber-400"}`} />
        </span>
      </button>
    );
  }

  if (inline) {
    return (
      <div className="relative inline-flex items-center">
        <button
          onClick={() => setRecruiterMode((v) => !v)}
          title={recruiterMode ? "Disable Recruiter Mode" : "Enable Recruiter Mode"}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 focus:outline-none ${
            recruiterMode
              ? "bg-amber-500/20 text-amber-400 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]"
              : "dark:bg-slate-800/80 bg-slate-100 dark:text-amber-400 text-amber-600 border-amber-500/35 hover:border-amber-400"
          }`}
        >
          <FiBriefcase className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="hidden xl:inline">{recruiterMode ? "Recruiter: ON" : "Recruiter"}</span>
          <span
            className={`w-2 h-2 rounded-full transition-colors ${
              recruiterMode ? "bg-amber-400 animate-pulse" : "bg-amber-400/50"
            }`}
          />
        </button>

        {/* Handwritten scribble callout + curved arrow pointing straight up to Recruiter button */}
        <AnimatePresence>
          {!recruiterMode && (
            <div className="absolute top-full right-0 mt-1 w-48 sm:w-52 pointer-events-none">
              <motion.button
                type="button"
                onClick={() => setRecruiterMode(true)}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4, scale: 0.95 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="w-full flex flex-col items-end text-right select-none group cursor-pointer pointer-events-auto focus:outline-none"
                aria-label="Enable Recruiter Mode"
              >
                {/* Upward hand-drawn curved arrow aligned right under the Recruiter button */}
                <motion.svg
                  viewBox="0 0 46 36"
                  className="w-8 h-6 mr-6 overflow-visible -mb-0.5"
                  animate={{ y: [0, -2.5, 0] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.path
                    d="M 16 32 C 18 20, 22 12, 28 4"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.85, duration: 0.55 }}
                  />
                  <motion.path
                    d="M 20 8 L 28 3 L 31 12"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.2, duration: 0.3 }}
                  />
                </motion.svg>

                {/* Handwritten text + underline scribble */}
                <div className="relative -rotate-2 px-1 py-0.5 rounded-lg group-hover:scale-105 transition-transform">
                  <span className="font-hand text-[15px] leading-[1.15] font-bold block
                                   dark:text-amber-300 text-amber-700">
                    if you&apos;re a recruiter then please{" "}
                    <span className="relative inline-block dark:text-cyan-300 text-indigo-600">
                      click here.
                      <svg
                        viewBox="0 0 90 10"
                        className="w-full h-2 absolute -bottom-1 left-0 overflow-visible"
                        preserveAspectRatio="none"
                      >
                        <motion.path
                          d="M 2 6 Q 45 1, 88 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 1.35, duration: 0.45 }}
                        />
                      </svg>
                    </span>
                  </span>
                </div>
              </motion.button>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return null;
}
