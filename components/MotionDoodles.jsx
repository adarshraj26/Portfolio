"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * SunMascot — Playful character sun with rotating rays,
 * occasional eye blinks, and pupils that track the user's cursor.
 */
export function SunMascot({ className = "", size = 84 }) {
  const ref = useRef(null);
  const [pupil, setPupil] = useState({ x: 1.5, y: 0.5 });

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(Math.hypot(dx, dy) / 140, 1) * 2.3;
      setPupil({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const rays = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.65, type: "spring", stiffness: 220, damping: 16 }}
      whileHover={{ scale: 1.08, rotate: 6 }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        {/* Rotating rays */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ originX: "60px", originY: "60px" }}
        >
          {rays.map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="10"
              x2="60"
              y2="20"
              stroke="#E9B872"
              strokeWidth="5.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
        </motion.g>

        {/* Sun body */}
        <circle
          cx="60"
          cy="60"
          r="30"
          fill="#FADBB0"
          stroke="#6E4E2E"
          strokeWidth="4.2"
        />

        {/* Eyes + Smile (blink every few seconds) */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            times: [0, 0.9, 0.93, 0.96, 1],
          }}
          style={{ originX: "60px", originY: "55px" }}
        >
          {/* Left eye */}
          <circle cx="49" cy="54" r="6.2" fill="#ffffff" stroke="#332924" strokeWidth="2.2" />
          <circle cx={49 + pupil.x} cy={54 + pupil.y} r="3" fill="#231F20" />

          {/* Right eye */}
          <circle cx="71" cy="54" r="6.2" fill="#ffffff" stroke="#332924" strokeWidth="2.2" />
          <circle cx={71 + pupil.x} cy={54 + pupil.y} r="3" fill="#231F20" />
        </motion.g>

        {/* Smile */}
        <path
          d="M 49 67 Q 60 76 71 67"
          fill="none"
          stroke="#231F20"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Sparkle ticks below left */}
        <motion.g
          animate={{ opacity: [0.55, 1, 0.55], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "22px", originY: "102px" }}
        >
          <line x1="16" y1="98" x2="21" y2="105" stroke="#C4B5FD" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="23" y1="96" x2="25" y2="104" stroke="#C4B5FD" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="29" y1="100" x2="28" y2="107" stroke="#C4B5FD" strokeWidth="2.2" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/**
 * HandUnderline — Dual-color hand-drawn curved brush underline.
 */
export function HandUnderline({ className = "", delay = 0.2 }) {
  return (
    <svg
      viewBox="0 0 220 22"
      preserveAspectRatio="none"
      className={`w-full h-4 overflow-visible pointer-events-none ${className}`}
    >
      <motion.path
        d="M 4 12 Q 70 4 214 9"
        fill="none"
        stroke="#06B6D4"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, delay, ease: "easeOut" }}
      />
      <motion.path
        d="M 14 18 Q 110 11 206 15"
        fill="none"
        stroke="#6366F1"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.9 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: delay + 0.15, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * HandCircle — Sketchy hand-drawn oval loop that draws around a word.
 */
export function HandCircle({ children, className = "", stroke = "#A5B4FC", delay = 0.35 }) {
  return (
    <span className={`relative inline-block px-3 py-0.5 ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 180 84"
        preserveAspectRatio="none"
        className="absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)] pointer-events-none overflow-visible"
      >
        <motion.path
          d="M 22 14 C 68 2, 152 4, 168 38 C 180 64, 126 80, 66 78 C 16 76, 4 54, 12 30 C 18 14, 52 10, 102 10"
          fill="none"
          stroke={stroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.95 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}

/**
 * HandArrow — Handwritten Caveat label + animated curved arrow pointing down/toward CTA.
 */
export function HandArrow({ label = "start here", className = "", flip = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.5 }}
      className={`inline-flex flex-col items-center select-none pointer-events-none ${className}`}
    >
      <span className="font-hand text-base sm:text-lg dark:text-indigo-300 text-indigo-600 -rotate-6 tracking-wide font-semibold">
        {label}
      </span>
      <motion.svg
        viewBox="0 0 44 48"
        className={`w-9 h-10 overflow-visible ${flip ? "-scale-x-100" : ""}`}
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d="M 28 4 C 14 10, 12 28, 24 41"
          fill="none"
          stroke="#6366F1"
          strokeWidth="2.3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        />
        <motion.path
          d="M 16 37 L 25 42 L 28 32"
          fill="none"
          stroke="#6366F1"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.35, duration: 0.35 }}
        />
      </motion.svg>
    </motion.div>
  );
}

/**
 * HandNote — Tilted handwritten margin callout (e.g. "✦ route-smart!").
 */
export function HandNote({ children, className = "", color = "text-pink-400" }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`inline-flex items-center gap-1 font-hand font-bold text-lg sm:text-xl tracking-wide select-none ${color} ${className}`}
    >
      <span className="text-sm">✦</span>
      {children}
    </motion.span>
  );
}

/**
 * DashedVibeBadge — Dashed pill with Caveat script text.
 */
export function DashedVibeBadge({ children, className = "" }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full
                  border border-dashed dark:border-slate-600/80 border-indigo-300/80
                  dark:bg-slate-800/40 bg-white/80 shadow-sm
                  font-hand text-base sm:text-lg dark:text-slate-300 text-slate-700
                  select-none ${className}`}
    >
      <span className="dark:text-cyan-400 text-sky-600 text-xs">✦</span>
      {children}
    </motion.span>
  );
}

/**
 * FloatingDoodleCloud — Subtle drifting cloud silhouette for ambient motion.
 */
export function FloatingDoodleCloud({ className = "" }) {
  return (
    <motion.svg
      viewBox="0 0 180 80"
      className={`pointer-events-none select-none ${className}`}
      animate={{ x: [0, 14, 0], y: [0, -5, 0] }}
      transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M 35 66 C 16 66, 6 54, 10 40 C 13 28, 25 22, 37 25 C 44 10, 62 4, 80 10 C 94 14, 104 24, 107 34 C 118 30, 134 34, 140 46 C 147 58, 138 66, 122 66 Z"
        className="dark:fill-slate-800/55 fill-sky-200/75"
      />
    </motion.svg>
  );
}

/**
 * TwinkleStar — Animated 4-point SVG sparkle star.
 */
export function TwinkleStar({ className = "", color = "#22D3EE", size = 18, delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`pointer-events-none select-none ${className}`}
      animate={{
        scale: [0.85, 1.2, 0.85],
        rotate: [0, 18, 0],
        opacity: [0.45, 1, 0.45],
      }}
      transition={{ duration: 3.2, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
        fill={color}
      />
    </motion.svg>
  );
}

/**
 * DataFlowConnector — Animated dashed SVG line with a glowing data-packet
 * pulse flowing from top to bottom between architecture stages.
 */
export function DataFlowConnector({ height = 34, delay = 0 }) {
  return (
    <div className="flex justify-center py-0.5 pointer-events-none select-none">
      <svg width="24" height={height} viewBox={`0 0 24 ${height}`} className="overflow-visible">
        <line
          x1="12"
          y1="0"
          x2="12"
          y2={height}
          stroke="rgba(34, 211, 238, 0.35)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <motion.circle
          cx="12"
          r="3.2"
          fill="#22D3EE"
          animate={{ cy: [2, height - 2], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.5,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <path
          d={`M 8 ${height - 6} L 12 ${height - 1} L 16 ${height - 6}`}
          fill="none"
          stroke="rgba(34, 211, 238, 0.65)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
