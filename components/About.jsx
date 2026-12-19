"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiCloud, FiCode, FiZap } from "react-icons/fi";
import { useInView } from "react-intersection-observer";
import CodingProfiles from "./CodingProfiles";
import GitHubStatsFloat from "./GitHubStatsFloat";
import { HandCircle, HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

/* ── Synced About stats (matches 12 projects, 2 internships, 3+ hackathons) ── */
const stats = [
  {
    value: "2+",
    label: "Years Building",
    sub: "Full-stack & AI apps",
    icon: FiCode,
    gradient: "from-cyan-400 to-blue-500",
    glow: "rgba(34, 211, 238, 0.22)",
    iconBox: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  },
  {
    value: "12+",
    label: "Projects Built",
    sub: "Web, SaaS & ML",
    icon: FiZap,
    gradient: "from-indigo-400 to-purple-500",
    glow: "rgba(129, 140, 248, 0.22)",
    iconBox: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  },
  {
    value: "2",
    label: "SWE Internships",
    sub: "Flying Devs & HashedBit",
    icon: FiBriefcase,
    gradient: "from-emerald-400 to-teal-500",
    glow: "rgba(16, 185, 129, 0.22)",
    iconBox: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  {
    value: "3+",
    label: "Hackathons",
    sub: "SIH, Odisha & Flipkart",
    icon: FiCloud,
    gradient: "from-amber-400 to-orange-500",
    glow: "rgba(245, 158, 11, 0.22)",
    iconBox: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <SectionWrapper id="about" alternate floating={<GitHubStatsFloat />}>
      <SectionHeading
        label="About Me"
        title="Who I"
        highlight="Am"
        variant="circle"
        note="builder at heart!"
        subtitle="A glimpse into my background, skills, and what drives me."
      />

      <div ref={ref} className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 7 cols — Bento Narrative Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7 relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6 sm:p-8
                     border dark:border-slate-700/60 border-slate-200 shadow-sm
                     flex flex-col justify-between gap-6"
        >
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
          <div className="pointer-events-none absolute -right-10 -top-10 w-32 h-32 rounded-full bg-cyan-500/10 blur-2xl" />

          <div className="relative space-y-5">
            <p className="text-base sm:text-lg dark:text-slate-300 text-slate-700 leading-relaxed">
              I&apos;m a{" "}
              <span className="font-serif italic text-xl sm:text-[1.35rem] font-semibold text-cyan-400">
                Full Stack Developer
              </span>{" "}
              with a passion for building{" "}
              <span className="font-hand text-2xl font-bold dark:text-sky-300 text-sky-600">
                scalable web apps
              </span>{" "}
              and{" "}
              <HandCircle stroke="#A5B4FC" delay={0.25}>
                <span className="font-semibold dark:text-indigo-300 text-indigo-600">
                  AI-driven solutions
                </span>
              </HandCircle>{" "}
              that make a real difference.
            </p>

            <p className="text-base sm:text-lg dark:text-slate-400 text-slate-600 leading-relaxed">
              Skilled in{" "}
              <span className="font-serif italic font-semibold dark:text-slate-100 text-slate-900">
                React, Node.js, cloud technologies
              </span>
              , and modern web development practices. I thrive in collaborative environments
              and love solving complex problems with{" "}
              <span className="font-hand text-xl sm:text-2xl font-bold text-emerald-400">
                clean, efficient code.
              </span>
            </p>

            <p className="text-base sm:text-lg dark:text-slate-400 text-slate-600 leading-relaxed">
              Completed my{" "}
              <span className="font-serif italic font-semibold dark:text-slate-100 text-slate-900">
                MCA from Pimpri Chinchwad University
              </span>{" "}
              (2023–2025), and continuously building products that deliver{" "}
              <span className="font-hand text-xl sm:text-2xl font-bold text-pink-400">
                delightful user experiences.
              </span>
            </p>
          </div>

          <div className="relative space-y-4 pt-4 border-t dark:border-slate-700/50 border-slate-200">
            <HandNote color="text-cyan-400">
              always learning &amp; shipping!
            </HandNote>

            <div className="flex flex-wrap gap-2">
              {[
                "🎓 MCA Graduate",
                "💼 Open to Work",
                "📍 India",
                "⚡ AI Enthusiast",
              ].map((fact) => (
                <span
                  key={fact}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium
                             dark:bg-slate-900/70 bg-slate-100
                             dark:text-slate-300 text-slate-700
                             border dark:border-slate-700/60 border-slate-200"
                >
                  {fact}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right 5 cols — Unified Bento Stat Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {stats.map(({ value, label, sub, icon: Icon, gradient, glow, iconBox }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 + i * 0.08, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-5
                         border dark:border-slate-700/60 border-slate-200
                         hover:border-cyan-500/40 shadow-sm
                         hover:shadow-[0_14px_34px_-10px_rgba(6,182,212,0.22)]
                         transition-all duration-300 flex flex-col justify-between"
            >
              <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${gradient} opacity-80 group-hover:opacity-100`} />
              <div
                className="pointer-events-none absolute -right-6 -top-6 w-20 h-20 rounded-full blur-xl opacity-15 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: glow }}
              />
              <span className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <TwinkleStar size={12} color="#22D3EE" />
              </span>

              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${iconBox}`}>
                <Icon className="w-4 h-4" />
              </div>

              <div>
                <p className="text-3xl font-black dark:text-white text-slate-900 font-mono leading-none mb-1.5">
                  {value}
                </p>
                <p className="text-xs font-bold dark:text-slate-200 text-slate-800">
                  {label}
                </p>
                <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-0.5">
                  {sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <CodingProfiles />
    </SectionWrapper>
  );
}
