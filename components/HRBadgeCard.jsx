"use client";

import { motion } from "framer-motion";
import { TwinkleStar } from "./MotionDoodles";

const TIER_META = [
  { label: "Unranked", grad: "from-slate-500 to-slate-600",   text: "text-slate-400",  badge: "bg-slate-500/15 text-slate-400 border-slate-500/30",   glow: "rgba(148,163,184,0.25)" },
  { label: "Bronze",   grad: "from-amber-600 to-orange-700",  text: "text-amber-500",  badge: "bg-amber-500/15 text-amber-400 border-amber-500/30",   glow: "rgba(217,119,6,0.35)" },
  { label: "Silver",   grad: "from-slate-300 to-slate-500",   text: "text-slate-300",  badge: "bg-slate-400/15 text-slate-300 border-slate-400/30",   glow: "rgba(148,163,184,0.35)" },
  { label: "Gold",     grad: "from-yellow-400 to-amber-500",  text: "text-yellow-400", badge: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30", glow: "rgba(250,204,21,0.35)" },
  { label: "Platinum", grad: "from-cyan-400 to-teal-500",     text: "text-cyan-400",   badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",      glow: "rgba(34,211,238,0.4)" },
  { label: "Diamond",  grad: "from-violet-400 to-fuchsia-500",text: "text-purple-400", badge: "bg-purple-500/15 text-purple-300 border-purple-500/30", glow: "rgba(192,132,252,0.45)" },
];

function StarRating({ count = 0, max = 5, tierColor }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(max)].map((_, i) => {
        const earned = i < count;
        return (
          <motion.svg
            key={i}
            viewBox="0 0 20 20"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.25 + i * 0.08, type: "spring", stiffness: 280, damping: 18 }}
            className={`w-4 h-4 ${earned ? tierColor : "dark:text-slate-700 text-slate-300"}`}
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </motion.svg>
        );
      })}
    </div>
  );
}

export default function HRBadgeCard({ name, stars = 0, points = 0, index = 0 }) {
  const tier = TIER_META[Math.min(Math.max(stars, 0), 5)];
  const initials = name
    .split(" ")
    .map((w) => w[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
  const starPct = Math.round((stars / 5) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden dark:bg-slate-800/70 bg-white rounded-2xl p-5
                 border dark:border-slate-700/60 border-slate-200
                 hover:border-cyan-500/40 shadow-sm
                 hover:shadow-[0_14px_36px_-10px_rgba(34,211,238,0.22)]
                 transition-all duration-300 flex flex-col justify-between gap-4"
    >
      {/* Top gradient bar */}
      <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${tier.grad}`} />

      {/* Ambient corner aura */}
      <div
        className="pointer-events-none absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
        style={{ backgroundColor: tier.glow }}
      />

      {/* Top row: Hexagon Crest + Name + Tier Pill */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* SVG Hexagon Shield Crest */}
          <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 60 60" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id={`crest-${index}-${stars}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={stars >= 4 ? "#22d3ee" : stars === 3 ? "#facc15" : "#f59e0b"} />
                  <stop offset="100%" stopColor={stars >= 4 ? "#14b8a6" : stars === 3 ? "#f97316" : "#b45309"} />
                </linearGradient>
              </defs>
              <polygon
                points="30,3 54,16.5 54,43.5 30,57 6,43.5 6,16.5"
                fill={`url(#crest-${index}-${stars})`}
                fillOpacity="0.16"
                stroke={`url(#crest-${index}-${stars})`}
                strokeWidth="2.5"
              />
            </svg>
            <span className={`absolute font-mono font-black text-sm ${tier.text}`}>
              {initials}
            </span>
            <span className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <TwinkleStar size={12} color="#22D3EE" />
            </span>
          </div>

          <div className="min-w-0">
            <h4 className="font-bold text-base dark:text-white text-slate-900 leading-tight truncate">
              {name}
            </h4>
            <p className={`text-xs font-mono font-semibold mt-1 ${tier.text}`}>
              {points > 0 ? `${points} pts earned` : "Domain Badge"}
            </p>
          </div>
        </div>

        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border flex-shrink-0 ${tier.badge}`}>
          {tier.label}
        </span>
      </div>

      {/* Bottom row: Stars + Tier progress bar */}
      <div className="space-y-2.5 pt-2 border-t dark:border-slate-700/50 border-slate-200/80">
        <div className="flex items-center justify-between">
          <StarRating count={stars} tierColor={tier.text} />
          <span className="text-[11px] font-mono dark:text-slate-400 text-slate-500">
            {stars} / 5 Stars
          </span>
        </div>

        <div className="h-1.5 rounded-full dark:bg-slate-900/80 bg-slate-200 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${starPct}%` }}
            transition={{ duration: 0.9, delay: 0.2 + index * 0.1, ease: "easeOut" }}
            className={`h-full rounded-full bg-gradient-to-r ${tier.grad}`}
          />
        </div>
      </div>
    </motion.div>
  );
}
