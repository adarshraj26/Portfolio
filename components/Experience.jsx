"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiCheckCircle, FiMapPin, FiZap } from "react-icons/fi";
import { useInView } from "react-intersection-observer";
import { HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const experiences = [
  {
    title: "Software Developer Intern",
    company: "Flying Devs",
    location: "Jamshedpur, Jharkhand",
    period: "May 2025 – Dec 2025",
    type: "Internship",
    color: "from-violet-500 to-purple-500",
    glow: "rgba(139, 92, 246, 0.25)",
    ringColor: "rgba(167, 139, 250, 0.45)",
    note: "AWS + React!",
    noteColor: "text-purple-400",
    metrics: ["+15% User Engagement", "-20% Retrieval Latency", "2+ Prod Modules"],
    responsibilities: [
      "Developed and deployed features for a React.js + DynamoDB web app, boosting user engagement by 15% through UI optimizations and faster query handling",
      "Implemented AWS DynamoDB queries that reduced data retrieval time by 20%, improving overall application performance",
      "Collaborated with cross-functional teams to deliver 2+ production-ready modules within project deadlines",
    ],
    skills: ["React.js", "AWS DynamoDB", "AWS", "UI Optimization", "Agile"],
  },
  {
    title: "Software Developer Intern",
    company: "HashedBit Innovations",
    location: "Pune, India",
    period: "April 2024 – August 2024",
    type: "Internship",
    color: "from-cyan-500 to-blue-500",
    glow: "rgba(34, 211, 238, 0.25)",
    ringColor: "rgba(34, 211, 238, 0.45)",
    note: "MERN + SQL!",
    noteColor: "text-cyan-400",
    metrics: ["+30% Dev Velocity", "RESTful APIs", "MongoDB & PostgreSQL"],
    responsibilities: [
      "Built reusable, accessible UI components using React.js, improving development speed by 30%",
      "Developed and maintained RESTful APIs using Node.js and Express.js for multiple modules",
      "Integrated MongoDB and PostgreSQL databases with efficient query optimization",
      "Collaborated with a cross-functional team in Agile/Scrum sprints, participating in daily standups and code reviews",
      "Contributed to code refactoring and documentation for improved maintainability",
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Agile"],
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <SectionWrapper
      id="experience"
      alternate
      floating={
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="absolute top-20 right-6 hidden xl:block pointer-events-none"
        >
          <div
            className="dark:bg-slate-800/70 bg-white/90 backdrop-blur-sm
                       border dark:border-slate-700/50 border-slate-200
                       rounded-2xl p-4 shadow-card w-48
                       animate-[float_10s_ease-in-out_infinite]"
          >
            <p className="text-xs dark:text-slate-500 text-slate-400 font-semibold uppercase tracking-wider mb-3">
              Work Style
            </p>
            <div className="space-y-2">
              {[
                { emoji: "🚀", text: "Fast Learner" },
                { emoji: "🤝", text: "Team Player" },
                { emoji: "💡", text: "Problem Solver" },
                { emoji: "⚡", text: "Agile Mindset" },
              ].map(({ emoji, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <span className="text-sm">{emoji}</span>
                  <span className="text-xs dark:text-slate-300 text-slate-700">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      }
    >
      <SectionHeading
        label="Experience"
        title="Work"
        highlight="Experience"
        variant="circle"
        note="real impact!"
        subtitle="Professional experience building real-world applications."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical glowing timeline spine */}
        <div className="hidden sm:block absolute left-6 top-6 bottom-6 w-[2px] dark:bg-slate-800 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "220%"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/3 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
          />
        </div>

        <div className="space-y-7">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex items-start gap-4 sm:gap-6 group"
            >
              {/* Orbiting Timeline Crest in dedicated left column */}
              <div className="hidden sm:flex relative mt-6 flex-shrink-0 w-12 h-12 items-center justify-center z-10">
                <motion.svg
                  viewBox="0 0 56 56"
                  className="absolute -inset-1 w-14 h-14 overflow-visible"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="28"
                    cy="28"
                    r="26"
                    fill="none"
                    stroke={exp.ringColor}
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                  />
                </motion.svg>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-glow-cyan group-hover:scale-110 transition-transform duration-300`}>
                  <FiBriefcase className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -top-1.5 -right-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <TwinkleStar size={14} color="#22D3EE" />
                </span>
              </div>

              {/* Bento Experience Card */}
              <motion.div
                whileHover={{ y: -3 }}
                className="relative flex-1 min-w-0 overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6 sm:p-8
                           border dark:border-slate-700/60 border-slate-200
                           hover:border-cyan-500/40 shadow-sm
                           hover:shadow-[0_16px_44px_-12px_rgba(6,182,212,0.22)]
                           transition-all duration-300"
              >
                <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${exp.color}`} />
                <div
                  className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: exp.glow }}
                />

                {/* Header */}
                <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg sm:text-xl dark:text-white text-slate-900">
                        {exp.title}
                      </h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gradient-to-r ${exp.color} text-white`}>
                        {exp.type}
                      </span>
                      <HandNote color={exp.noteColor} className="!text-base opacity-85 group-hover:opacity-100">
                        {exp.note}
                      </HandNote>
                    </div>
                    <p className={`font-serif italic text-base font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 sm:items-end text-xs sm:text-sm dark:text-slate-400 text-slate-500 font-mono flex-shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full dark:bg-slate-900/70 bg-slate-100 border dark:border-slate-700/50 border-slate-200">
                      <FiCalendar className="w-3 h-3 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Highlighted Impact Metric Chips */}
                <div className="relative flex flex-wrap gap-2 mb-5">
                  {exp.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold
                                 dark:bg-emerald-500/10 bg-emerald-50
                                 dark:text-emerald-300 text-emerald-700
                                 border dark:border-emerald-500/25 border-emerald-200"
                    >
                      <FiZap className="w-3 h-3 text-emerald-400" />
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Responsibilities */}
                <ul className="relative space-y-2.5 mb-5">
                  {exp.responsibilities.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <FiCheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm dark:text-slate-300 text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Skill tags */}
                <div className="relative flex flex-wrap gap-2 pt-4 border-t dark:border-slate-700/50 border-slate-200">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-medium
                                 dark:bg-slate-900/70 bg-slate-100
                                 dark:text-slate-300 text-slate-600
                                 border dark:border-slate-700/50 border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}

          {/* Future placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative flex items-start gap-4 sm:gap-6"
          >
            <div className="hidden sm:flex mt-4 flex-shrink-0 w-12 h-12 rounded-xl
                            border-2 border-dashed dark:border-slate-600 border-slate-300
                            items-center justify-center dark:bg-slate-900 bg-slate-50 z-10">
              <span className="text-lg">✨</span>
            </div>
            <div className="flex-1 min-w-0 dark:bg-slate-800/35 bg-slate-100/60 rounded-2xl p-5 sm:p-6
                            border-2 border-dashed dark:border-slate-700/60 border-slate-200
                            flex flex-wrap items-center justify-between gap-2">
              <p className="dark:text-slate-400 text-slate-600 text-sm">
                Your engineering team could be next!
              </p>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="font-hand text-xl font-bold text-cyan-400 hover:underline"
              >
                let&apos;s connect →
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
