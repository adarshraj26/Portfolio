"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FiBriefcase, FiCheck, FiCopy, FiDownload, FiMail, FiMapPin, FiPlay, FiZap } from "react-icons/fi";
import { HandNote } from "./MotionDoodles";

const SUMMARY_TEXT = `Adarsh Raj — Full Stack & AI Software Engineer (MCA '25, Pimpri Chinchwad University)
• Availability: Immediate Joiner (India / Remote)
• Experience: Software Developer Intern @ Flying Devs (React + AWS DynamoDB: +15% engagement, -20% query latency) & HashedBit Innovations (React + Node/Express: +30% dev velocity)
• Top Projects: Multilingual Complaint Auto-Routing System (93.3% accuracy, FAISS), SensAI (Next.js + Gemini AI + Prisma), JobTracker (TypeScript + MERN)
• Core Stack: React, Next.js, TypeScript, Node.js, Express, MongoDB, PostgreSQL, AWS (Lambda, DynamoDB), Python
• Contact: contact.adarshraj26@gmail.com | github.com/adarshraj26`;

export default function RecruiterBrief() {
  const [copied, setCopied] = useState(false);

  const copySummary = () => {
    navigator.clipboard?.writeText(SUMMARY_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="recruiter-brief" className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-2xl p-6 sm:p-8 overflow-hidden
                   dark:bg-slate-800/75 bg-white
                   border-2 border-amber-500/40 shadow-[0_12px_40px_rgba(245,158,11,0.12)]"
      >
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-cyan-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-500 dark:text-amber-300 border border-amber-500/30">
                <FiBriefcase className="w-3.5 h-3.5" />
                Recruiter Fast-Scan Brief
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-500 dark:text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Immediate Joiner
              </span>
              <button
                onClick={() => window.__startRecruiterTour?.()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm hover:scale-[1.03] active:scale-95 transition-transform"
                style={{
                  background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                }}
              >
                <FiPlay className="w-3 h-3 fill-current" />
                30s Recruiter Tour
              </button>
              <HandNote color="text-amber-400">ready for impact!</HandNote>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl p-3 dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-700/50 border-slate-200">
                <p className="text-[11px] font-mono uppercase dark:text-slate-400 text-slate-500 mb-1">
                  Target Roles
                </p>
                <p className="font-semibold dark:text-white text-slate-900">
                  Full Stack / Backend / AI Engineer
                </p>
              </div>
              <div className="rounded-xl p-3 dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-700/50 border-slate-200">
                <p className="text-[11px] font-mono uppercase dark:text-slate-400 text-slate-500 mb-1 flex items-center gap-1">
                  <FiZap className="w-3 h-3 text-cyan-400" /> Verified Impact
                </p>
                <p className="font-semibold dark:text-white text-slate-900">
                  +15% Engagement · -20% Latency · +30% UI Speed
                </p>
              </div>
              <div className="rounded-xl p-3 dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-700/50 border-slate-200">
                <p className="text-[11px] font-mono uppercase dark:text-slate-400 text-slate-500 mb-1 flex items-center gap-1">
                  <FiMapPin className="w-3 h-3 text-emerald-400" /> Education &amp; Location
                </p>
                <p className="font-semibold dark:text-white text-slate-900">
                  MCA &apos;25 (PCU Pune) · India / Remote
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["React.js", "Next.js", "TypeScript", "Node.js", "AWS DynamoDB", "MongoDB", "Python", "AI / ML"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium dark:bg-slate-900/70 bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-slate-700/60 border-slate-200"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex sm:flex-row lg:flex-col gap-2.5 flex-shrink-0">
            <button
              onClick={() => window.__openResume?.()}
              className="btn-primary text-xs px-5 py-2.5 justify-center"
            >
              <FiDownload className="w-4 h-4" />
              View / Download Resume
            </button>

            <button
              onClick={copySummary}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold
                         border dark:border-amber-500/40 border-amber-400
                         dark:bg-amber-500/10 bg-amber-50 dark:text-amber-300 text-amber-700
                         hover:bg-amber-500/20 transition-colors"
            >
              {copied ? <FiCheck className="w-4 h-4 text-emerald-400" /> : <FiCopy className="w-4 h-4" />}
              {copied ? "Summary Copied!" : "Copy 1-Min Brief"}
            </button>

            <a
              href="https://mail.google.com/mail/?view=cm&to=contact.adarshraj26@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold
                         dark:bg-slate-900/80 bg-slate-100 dark:text-slate-200 text-slate-700
                         border dark:border-slate-700 border-slate-200
                         hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
            >
              <FiMail className="w-4 h-4" />
              Schedule / Email
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
