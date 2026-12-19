"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TwinkleStar } from "./MotionDoodles";

function useCounter(target, duration = 1300, active = true, isNumber = true) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active || !isNumber) return;
    const start = performance.now();
    const run = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(run);
      else setCount(target);
    };
    rafRef.current = requestAnimationFrame(run);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, active]);

  return count;
}

export default function LCStatsCard({
  icon,
  label,
  value,
  suffix = "",
  prefix = "",
  colorClass = "bg-cyan-500/10",
  iconColor = "text-cyan-400",
  accentGradient = "from-cyan-400 to-blue-500",
  delay = 0,
}) {
  const [active, setActive] = useState(false);
  const isNumber = typeof value === "number";

  useEffect(() => {
    const timer = setTimeout(() => setActive(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  const counted = useCounter(isNumber ? value : 0, 1200, active, isNumber);
  const display = isNumber ? counted.toLocaleString() : value;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl p-4 sm:p-5
                 dark:bg-slate-800/70 bg-white backdrop-blur-md
                 border dark:border-slate-700/60 border-slate-200
                 hover:border-cyan-500/40
                 shadow-sm hover:shadow-[0_12px_32px_-8px_rgba(6,182,212,0.22)]
                 transition-all duration-300"
    >
      {/* Top gradient bar */}
      <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${accentGradient} opacity-80 group-hover:opacity-100`} />

      {/* Subtle corner glow */}
      <div className={`pointer-events-none absolute -right-6 -top-6 w-20 h-20 rounded-full bg-gradient-to-br ${accentGradient} opacity-[0.07] group-hover:opacity-[0.16] blur-xl transition-opacity`} />

      {/* Micro-sparkle on hover */}
      <span className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <TwinkleStar size={11} color="#22D3EE" />
      </span>

      <div className="relative flex items-center gap-3.5">
        <div className={`w-10 h-10 rounded-xl ${colorClass} border dark:border-white/10 border-slate-200/70 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
          <span className={iconColor}>{icon}</span>
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-mono font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-widest leading-none mb-1.5">
            {label}
          </p>
          <p className="text-xl sm:text-2xl font-black dark:text-white text-slate-900 font-mono leading-none tracking-tight">
            {prefix}{display}{suffix}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
