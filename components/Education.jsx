"use client";

import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiCalendar, FiCheckCircle, FiMapPin } from "react-icons/fi";
import { HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const education = [
  {
    tag: "MCA",
    degree: "Master of Computer Applications (MCA)",
    institution: "Pimpri Chinchwad University",
    location: "Pune, Maharashtra",
    period: "2023 – 2025",
    status: "Completed",
    color: "from-cyan-400 to-blue-600",
    glowColor: "rgba(34, 211, 238, 0.25)",
    ringColor: "rgba(34, 211, 238, 0.45)",
    pillBg: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    note: "postgrad · AI & cloud!",
    noteColor: "text-cyan-400",
    icon: "🎓",
    highlights: [
      "Focus on Full Stack Development and Cloud Computing",
      "Active participant in technical events and hackathons",
      "Research interest in AI/ML applications",
    ],
  },
  {
    tag: "BCA",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Trident Academy of Creative Technology",
    location: "Bhubaneswar, Odisha",
    period: "2020 – 2023",
    status: "Completed",
    color: "from-violet-400 to-purple-600",
    glowColor: "rgba(167, 139, 250, 0.25)",
    ringColor: "rgba(167, 139, 250, 0.45)",
    pillBg: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    note: "CS foundation!",
    noteColor: "text-purple-400",
    icon: "🏫",
    highlights: [
      "Core foundation in Computer Science and Programming",
      "Participated in inter-college coding competitions",
      "Hands-on projects in Web Development and Java",
    ],
  },
  {
    tag: "HSC",
    degree: "HSC – Science (PCM)",
    institution: "DAV Public School",
    location: null,
    period: "2018 – 2020",
    status: "Completed",
    color: "from-emerald-400 to-teal-600",
    glowColor: "rgba(16, 185, 129, 0.22)",
    ringColor: "rgba(52, 211, 153, 0.45)",
    pillBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    note: "PCM stream!",
    noteColor: "text-emerald-400",
    icon: "📗",
    highlights: [
      "Stream: Science with Physics, Chemistry & Mathematics (PCM)",
      "Strong analytical and mathematical problem-solving foundation",
    ],
  },
  {
    tag: "SSC",
    degree: "SSC",
    institution: "DAV Public School",
    location: null,
    period: "2016 – 2018",
    status: "Completed",
    color: "from-amber-400 to-orange-500",
    glowColor: "rgba(245, 158, 11, 0.22)",
    ringColor: "rgba(251, 191, 36, 0.45)",
    pillBg: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    note: "early spark!",
    noteColor: "text-amber-400",
    icon: "📘",
    highlights: [
      "Built foundational skills in science, mathematics, and languages",
    ],
  },
];

export default function Education() {
  return (
    <SectionWrapper id="education">
      {/* Keep text design and scribbles intact */}
      <SectionHeading
        label="Education"
        title="Academic"
        highlight="Background"
        variant="serif"
        note="from BCA to MCA!"
        subtitle="My educational journey and foundation."
      />

      {/* Quick Academic Summary Strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-3 mb-10"
      >
        {[
          { icon: FiAward, text: "MCA Graduate (2025)", color: "text-cyan-400" },
          { icon: FiBookOpen, text: "BCA Computer Science", color: "text-purple-400" },
          { icon: FiCheckCircle, text: "Full Stack & AI Focus", color: "text-emerald-400" },
        ].map(({ icon: Icon, text, color }) => (
          <span
            key={text}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium
                       dark:bg-slate-800/70 bg-white border dark:border-slate-700/60 border-slate-200
                       dark:text-slate-300 text-slate-700 shadow-sm"
          >
            <Icon className={`w-3.5 h-3.5 ${color}`} />
            {text}
          </span>
        ))}
      </motion.div>

      {/* Spacious Animated Roadmap */}
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical glowing timeline spine */}
        <div className="hidden sm:block absolute left-7 top-6 bottom-6 w-[2px] dark:bg-slate-800 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "220%"] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/3 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
          />
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative flex items-start gap-5 sm:gap-6 group"
            >
              {/* Orbiting Milestone Medallion in its own dedicated left track */}
              <div className="hidden sm:flex relative w-14 h-14 mt-6 flex-shrink-0 items-center justify-center z-10">
                <motion.svg
                  viewBox="0 0 64 64"
                  className="absolute inset-0 w-full h-full overflow-visible"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="29"
                    fill="none"
                    stroke={edu.ringColor}
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                  />
                </motion.svg>
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${edu.color} p-[1.5px] shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <div className="w-full h-full rounded-full dark:bg-slate-900 bg-white flex items-center justify-center text-xl">
                    {edu.icon}
                  </div>
                </div>
                <span className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <TwinkleStar size={14} color="#22D3EE" />
                </span>
              </div>

              {/* Spacious Card */}
              <motion.div
                whileHover={{ y: -3 }}
                className="relative flex-1 min-w-0 overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6 sm:p-7
                           border dark:border-slate-700/60 border-slate-200
                           hover:border-cyan-500/40 shadow-sm
                           hover:shadow-[0_16px_44px_-12px_rgba(6,182,212,0.22)]
                           transition-all duration-300"
              >
                {/* Top 2px gradient accent */}
                <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${edu.color}`} />

                {/* Ambient corner aura */}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: edu.glowColor }}
                />

                {/* Watermark tag */}
                <span className="pointer-events-none select-none absolute bottom-3 right-5 font-mono font-black text-4xl dark:text-white/[0.03] text-slate-900/[0.04]">
                  {edu.tag}
                </span>

                {/* Header */}
                <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <div className={`sm:hidden w-11 h-11 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-xl flex-shrink-0`}>
                      {edu.icon}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${edu.pillBg}`}>
                          {edu.tag}
                        </span>
                        <HandNote color={edu.noteColor} className="!text-base opacity-85 group-hover:opacity-100">
                          {edu.note}
                        </HandNote>
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl dark:text-white text-slate-900 leading-snug">
                        {edu.degree}
                      </h3>
                      <p className={`font-serif italic text-base font-semibold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent mt-0.5`}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  {/* Meta pills */}
                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 flex-shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono dark:bg-slate-900/70 bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-slate-700/50 border-slate-200">
                      <FiCalendar className="w-3 h-3 text-cyan-400" />
                      {edu.period}
                    </span>
                    {edu.location && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono dark:text-slate-400 text-slate-500">
                        <FiMapPin className="w-3 h-3" />
                        {edu.location}
                      </span>
                    )}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="relative space-y-2 pt-3 border-t dark:border-slate-700/50 border-slate-200/80">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm dark:text-slate-300 text-slate-700">
                      <FiBookOpen className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
