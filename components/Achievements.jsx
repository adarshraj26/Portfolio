"use client";

import { motion } from "framer-motion";
import { FiAward, FiUsers, FiZap } from "react-icons/fi";
import { useInView } from "react-intersection-observer";
import { HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const achievements = [
  {
    number: "01",
    title: "Smart India Hackathon 2022",
    subtitle: "EV Charging Station Locator",
    description:
      "Developed a real-time EV charging station locator app with live availability tracking, helping EV users find nearby stations quickly.",
    icon: "🏆",
    color: "from-amber-400 to-orange-500",
    glowColor: "rgba(245, 158, 11, 0.25)",
    ringColor: "rgba(251, 191, 36, 0.45)",
    pillBg: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    note: "real-time EV!",
    noteColor: "text-amber-400",
    type: "National Hackathon",
    meta: "2022 · National Level",
  },
  {
    number: "02",
    title: "Smart Odisha Hackathon 2022",
    subtitle: "Alumni Chat Application",
    description:
      "Built a real-time alumni networking and chat platform enabling university graduates to connect, share opportunities and mentorship.",
    icon: "🥈",
    color: "from-cyan-400 to-blue-500",
    glowColor: "rgba(34, 211, 238, 0.25)",
    ringColor: "rgba(56, 189, 248, 0.45)",
    pillBg: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    note: "alumni network!",
    noteColor: "text-cyan-400",
    type: "State Hackathon",
    meta: "2022 · State Level",
  },
  {
    number: "03",
    title: "Flipkart Grid 6.0",
    subtitle: "Qualified Round 2",
    description:
      "Advanced to Round 2 of Flipkart Grid 6.0, one of India's most prestigious engineering challenges, demonstrating strong problem-solving skills.",
    icon: "⚡",
    color: "from-emerald-400 to-teal-500",
    glowColor: "rgba(16, 185, 129, 0.25)",
    ringColor: "rgba(52, 211, 153, 0.45)",
    pillBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    note: "round 2 qualifier!",
    noteColor: "text-emerald-400",
    type: "Industry Competition",
    meta: "2024 · Engineering Track",
  },
  {
    number: "04",
    title: "Hackathon Coordinator",
    subtitle: "Inter-College Events",
    description:
      "Coordinated and organized multiple inter-college hackathon events, managing teams, schedules, and technical infrastructure for 100+ participants.",
    icon: "🎯",
    color: "from-violet-400 to-purple-500",
    glowColor: "rgba(167, 139, 250, 0.25)",
    ringColor: "rgba(192, 132, 252, 0.45)",
    pillBg: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    note: "100+ devs led!",
    noteColor: "text-pink-400",
    type: "Leadership",
    meta: "Campus · 100+ Participants",
  },
];

const AchievementCard = ({ achievement, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6 sm:p-7
                 border dark:border-slate-700/60 border-slate-200
                 hover:border-cyan-500/40 shadow-sm
                 hover:shadow-[0_16px_44px_-12px_rgba(6,182,212,0.24)]
                 transition-all duration-300 flex flex-col justify-between gap-5"
    >
      {/* Top 2px gradient accent */}
      <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${achievement.color}`} />

      {/* Ambient corner aura */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-45 transition-opacity duration-300"
        style={{ backgroundColor: achievement.glowColor }}
      />

      {/* Watermark index */}
      <span className="pointer-events-none select-none absolute bottom-3 right-5 font-mono font-black text-4xl dark:text-white/[0.03] text-slate-900/[0.04]">
        {achievement.number}
      </span>

      <div className="relative space-y-4">
        {/* Top row: Animated Medallion + Badges */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            {/* Animated Trophy Medallion */}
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
                  stroke={achievement.ringColor}
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
              </motion.svg>
              <div
                className={`w-11 h-11 rounded-full bg-gradient-to-br ${achievement.color} p-[1.5px] shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                <div className="w-full h-full rounded-full dark:bg-slate-900/90 bg-white flex items-center justify-center text-xl">
                  {achievement.icon}
                </div>
              </div>
              <span className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <TwinkleStar size={14} color="#22D3EE" />
              </span>
            </div>

            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-1.5 ${achievement.pillBg}`}>
                {achievement.type}
              </span>
              <h3 className="font-bold text-base sm:text-lg dark:text-white text-slate-900 leading-snug">
                {achievement.title}
              </h3>
            </div>
          </div>

          <HandNote color={achievement.noteColor} className="!text-base hidden sm:inline-flex flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            {achievement.note}
          </HandNote>
        </div>

        {/* Mixed-font Subtitle */}
        <p className={`font-serif italic text-base font-semibold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
          {achievement.subtitle}
        </p>

        {/* Description */}
        <p className="text-sm dark:text-slate-300/90 text-slate-600 leading-relaxed">
          {achievement.description}
        </p>
      </div>

      {/* Bottom metadata strip + animated hover progress underline */}
      <div className="relative pt-3.5 border-t dark:border-slate-700/50 border-slate-200/80 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono dark:text-slate-400 text-slate-500 flex items-center gap-1.5">
          <FiAward className="w-3.5 h-3.5 text-cyan-400" />
          {achievement.meta}
        </span>

        <span className="font-hand text-sm font-bold dark:text-slate-400 text-slate-500 group-hover:text-cyan-400 transition-colors">
          verified milestone ✦
        </span>
      </div>
    </motion.div>
  );
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" alternate>
      {/* Keep exact text design and scribbles intact */}
      <SectionHeading
        label="Achievements"
        title="Hackathons &"
        highlight="Awards"
        variant="underline"
        note="shipped under pressure!"
        subtitle="Competitive programming and hackathon highlights."
      />

      {/* Quick milestone highlight strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-3 mb-8"
      >
        {[
          { icon: FiAward, text: "National & State Hackathons", color: "text-amber-400" },
          { icon: FiZap, text: "Flipkart Grid 6.0 Round 2", color: "text-emerald-400" },
          { icon: FiUsers, text: "100+ Participants Coordinated", color: "text-purple-400" },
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

      {/* 2x2 Trophy Showcase Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {achievements.map((item, index) => (
          <AchievementCard key={item.title} achievement={item} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
