"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiAward, FiCheckCircle, FiX } from "react-icons/fi";
import { HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const certifications = [
  {
    title: "AICTE Google AI/ML Virtual Internship",
    issuer: "AICTE × Google",
    icon: "🤖",
    color: "from-cyan-400 to-blue-600",
    glow: "rgba(34, 211, 238, 0.25)",
    ringColor: "rgba(34, 211, 238, 0.45)",
    note: "Google AI/ML!",
    noteColor: "text-cyan-400",
    skills: ["AI/ML", "Google Cloud", "Machine Learning"],
    year: "2024",
    credentialUrl: null,
    highlights: [
      "Trained and evaluated supervised ML pipelines on real datasets",
      "Applied core AI/ML workflows using Google Cloud tooling",
    ],
    description:
      "Completed a hands-on virtual internship program covering Artificial Intelligence and Machine Learning fundamentals — delivered in collaboration with AICTE and Google.",
  },
  {
    title: "AICTE AWS Cloud Virtual Internship",
    issuer: "AICTE × AWS",
    icon: "☁️",
    color: "from-amber-400 to-orange-500",
    glow: "rgba(245, 158, 11, 0.25)",
    ringColor: "rgba(251, 191, 36, 0.45)",
    note: "AWS Cloud!",
    noteColor: "text-amber-400",
    skills: ["AWS", "Cloud Architecture", "Cloud Services"],
    year: "2024",
    credentialUrl: null,
    highlights: [
      "Configured core AWS compute, storage, and serverless services",
      "Built cloud-ready application architectures with IAM & security best practices",
    ],
    description:
      "Completed a hands-on virtual internship program covering AWS Cloud services — delivered in collaboration with AICTE and Amazon Web Services.",
  },
  {
    title: "IBM Cloud Computing Certification",
    issuer: "IBM via Coursera",
    icon: "⚡",
    color: "from-indigo-400 to-purple-600",
    glow: "rgba(129, 140, 248, 0.25)",
    ringColor: "rgba(167, 139, 250, 0.45)",
    note: "IBM Cloud!",
    noteColor: "text-purple-400",
    skills: ["Cloud Computing", "IBM Cloud", "DevOps", "Microservices"],
    year: "2023",
    credentialUrl: null,
    highlights: [
      "Covered Docker/Kubernetes containerization and CI/CD pipelines",
      "Designed cloud-native microservices architecture on IBM Cloud",
    ],
    description:
      "Earned IBM's cloud computing certification via Coursera, covering cloud architecture, DevOps practices, containerization with Docker/Kubernetes, and deploying microservices on IBM Cloud.",
  },
];

function CertLightbox({ cert, onClose }) {
  return (
    <AnimatePresence>
      {cert && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9970] bg-black/65 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed z-[9971] inset-x-4 top-1/2 -translate-y-1/2
                       sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[540px]
                       dark:bg-slate-900 bg-white rounded-3xl overflow-hidden
                       border dark:border-slate-700/60 border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-1.5 w-full bg-gradient-to-r ${cert.color}`} />
            <div className="p-6 sm:p-7 relative">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-8 h-8 rounded-full
                           dark:bg-slate-800 bg-slate-100 flex items-center justify-center
                           dark:text-slate-400 text-slate-500 hover:text-red-400 transition-colors"
                aria-label="Close certificate details"
              >
                <FiX className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-4 mb-5 pr-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} p-[1.5px] flex-shrink-0 shadow-lg`}>
                  <div className="w-full h-full rounded-[14px] dark:bg-slate-900 bg-white flex items-center justify-center text-2xl">
                    {cert.icon}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-bold dark:text-white text-slate-900 leading-snug mb-1">
                    {cert.title}
                  </h2>
                  <p className={`font-serif italic text-sm font-semibold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </div>

              <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed mb-4">
                {cert.description}
              </p>

              {cert.highlights && (
                <ul className="space-y-2 mb-5 p-3.5 rounded-xl dark:bg-slate-800/70 bg-slate-50 border dark:border-slate-700/50 border-slate-200">
                  {cert.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm dark:text-slate-300 text-slate-700">
                      <FiCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-medium
                               dark:bg-slate-800 bg-slate-100
                               dark:text-slate-300 text-slate-600
                               border dark:border-slate-700/40 border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t dark:border-slate-800 border-slate-100">
                <div className="flex items-center gap-2">
                  <FiAward className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono dark:text-slate-400 text-slate-500">
                    Verified Credential · {cert.year}
                  </span>
                </div>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    View Credential <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <SectionWrapper id="certifications" alternate>
      <SectionHeading
        label="Certifications"
        title="Professional"
        highlight="Certifications"
        variant="circle"
        note="verified skills!"
        subtitle="Industry-recognized credentials. Click any card for details."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -5 }}
            onClick={() => setSelected(cert)}
            className="group relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6 cursor-pointer
                       border dark:border-slate-700/60 border-slate-200
                       hover:border-cyan-500/40 shadow-sm
                       hover:shadow-[0_16px_44px_-12px_rgba(6,182,212,0.24)]
                       transition-all duration-300 flex flex-col justify-between gap-5"
          >
            {/* Top 2px gradient bar */}
            <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${cert.color}`} />

            {/* Ambient glow */}
            <div
              className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full blur-2xl opacity-20 group-hover:opacity-45 transition-opacity"
              style={{ backgroundColor: cert.glow }}
            />

            <div className="relative space-y-4">
              {/* Rotating Seal Medallion + Year */}
              <div className="flex items-start justify-between gap-3">
                <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                  <motion.svg
                    viewBox="0 0 64 64"
                    className="absolute inset-0 w-full h-full overflow-visible"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="29"
                      fill="none"
                      stroke={cert.ringColor}
                      strokeWidth="1.5"
                      strokeDasharray="4 5"
                    />
                  </motion.svg>
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${cert.color} p-[1.5px] shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-full dark:bg-slate-900/90 bg-white flex items-center justify-center text-xl">
                      {cert.icon}
                    </div>
                  </div>
                  <span className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <TwinkleStar size={14} color="#22D3EE" />
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold dark:bg-slate-900/70 bg-slate-100 dark:text-slate-300 text-slate-600 border dark:border-slate-700/60 border-slate-200">
                    {cert.year}
                  </span>
                  <HandNote color={cert.noteColor} className="!text-sm opacity-85 group-hover:opacity-100">
                    {cert.note}
                  </HandNote>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-base sm:text-lg dark:text-white text-slate-900 leading-snug mb-1 group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>
                <p className={`font-serif italic text-sm font-semibold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                  {cert.issuer}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium
                               dark:bg-slate-900/70 bg-slate-100
                               dark:text-slate-300 text-slate-600
                               border dark:border-slate-700/50 border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative pt-3.5 border-t dark:border-slate-700/50 border-slate-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono dark:text-slate-400 text-slate-500">
                <FiAward className="w-3.5 h-3.5 text-emerald-400" />
                Verified
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold dark:text-slate-400 text-slate-500 group-hover:text-cyan-400 transition-colors">
                View Details <FiArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <CertLightbox cert={selected} onClose={() => setSelected(null)} />
    </SectionWrapper>
  );
}
