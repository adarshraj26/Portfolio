"use client";

import { motion } from "framer-motion";

export default function LCProgressBar({
  label,
  solved,
  total,
  colorFrom,
  colorTo,
  textColor,
  delay = 0,
}) {
  const pct = total > 0 ? Math.max(Math.round((solved / total) * 100), solved > 0 ? 2 : 0) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className={`font-bold tracking-wide ${textColor}`}>{label}</span>
        <span className="dark:text-slate-300 text-slate-700 font-mono">
          <span className="font-bold">{solved}</span>
          <span className="dark:text-slate-500 text-slate-400"> / {total}</span>
          <span className="ml-2 px-1.5 py-0.5 rounded dark:bg-slate-700/60 bg-slate-100 text-[10px] dark:text-slate-300 text-slate-600">
            {total > 0 ? Math.round((solved / total) * 100) : 0}%
          </span>
        </span>
      </div>

      {/* Track */}
      <div className="relative h-2.5 rounded-full dark:bg-slate-900/80 bg-slate-200 border dark:border-slate-700/40 border-slate-300/60 overflow-hidden">
        <motion.div
          className={`relative h-full rounded-full bg-gradient-to-r ${colorFrom} ${colorTo} overflow-hidden`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        >
          {/* Animated shimmer streak */}
          <motion.span
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </div>
  );
}
