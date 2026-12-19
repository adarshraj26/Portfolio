"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const SEGMENTS = [
  { key: "easy",   label: "Easy",   color: "#22c55e", glow: "rgba(34,197,94,0.45)",  badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  { key: "medium", label: "Medium", color: "#f59e0b", glow: "rgba(245,158,11,0.45)", badge: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  { key: "hard",   label: "Hard",   color: "#ef4444", glow: "rgba(239,68,68,0.45)",  badge: "bg-rose-500/15 text-rose-400 border-rose-500/30" },
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end   = polarToCartesian(cx, cy, r, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y}`;
}

export default function LCDifficultyChart({ easy = 0, medium = 0, hard = 0, total = 0 }) {
  const [hovered, setHovered] = useState(null);
  const counts = { easy, medium, hard };
  const sum = easy + medium + hard;
  const CX = 80, CY = 80, R = 58, SW = 11;
  const GAP = 5;

  let cursor = 0;
  const arcs = SEGMENTS.map((seg) => {
    const span = sum > 0 ? (counts[seg.key] / sum) * (360 - SEGMENTS.length * GAP) : 0;
    const start = cursor;
    cursor += span + GAP;
    return { ...seg, start, end: start + span, count: counts[seg.key] };
  });

  const activeSeg = arcs.find((a) => a.key === hovered);
  const centerNumber = activeSeg ? activeSeg.count : total;
  const centerSub = activeSeg
    ? `${activeSeg.label} (${sum > 0 ? Math.round((activeSeg.count / sum) * 100) : 0}%)`
    : "solved";

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      {/* Interactive Radial Ring */}
      <div className="relative flex items-center justify-center">
        {/* Ambient radial glow */}
        <div
          className="absolute w-32 h-32 rounded-full blur-2xl opacity-25 pointer-events-none transition-colors duration-300"
          style={{ backgroundColor: activeSeg ? activeSeg.color : "#f59e0b" }}
        />

        <svg width="160" height="160" viewBox="0 0 160 160" className="overflow-visible">
          {/* Slowly rotating outer dashed halo */}
          <motion.circle
            cx={CX}
            cy={CY}
            r={72}
            fill="none"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            style={{ originX: "80px", originY: "80px" }}
          />

          {/* Base track */}
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            className="dark:stroke-slate-700/40 stroke-slate-200"
            strokeWidth={SW}
          />

          {/* Interactive arcs */}
          {arcs.map((arc, i) =>
            arc.end > arc.start ? (
              <motion.path
                key={arc.key}
                d={describeArc(CX, CY, R, arc.start, arc.end)}
                fill="none"
                stroke={arc.color}
                strokeWidth={hovered === arc.key ? SW + 3 : SW}
                strokeLinecap="round"
                onMouseEnter={() => setHovered(arc.key)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer transition-all duration-200"
                style={{
                  filter: hovered === arc.key ? `drop-shadow(0 0 8px ${arc.glow})` : "none",
                  opacity: hovered && hovered !== arc.key ? 0.35 : 1,
                }}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: hovered && hovered !== arc.key ? 0.35 : 1 }}
                transition={{ duration: 1, delay: i * 0.12, ease: "easeOut" }}
              />
            ) : null
          )}
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <motion.span
            key={centerNumber}
            initial={{ scale: 0.85, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-3xl font-black dark:text-white text-slate-900 font-mono leading-none"
          >
            {centerNumber}
          </motion.span>
          <span
            className="text-[10px] font-mono uppercase tracking-wider mt-1 font-semibold"
            style={{ color: activeSeg ? activeSeg.color : "#94a3b8" }}
          >
            {centerSub}
          </span>
        </div>
      </div>

      {/* Interactive Legend Pills */}
      <div className="grid grid-cols-3 gap-2 w-full">
        {arcs.map((seg) => {
          const isHover = hovered === seg.key;
          return (
            <button
              key={seg.key}
              type="button"
              onMouseEnter={() => setHovered(seg.key)}
              onMouseLeave={() => setHovered(null)}
              className={`rounded-xl px-2.5 py-2 border text-center transition-all duration-200
                          ${isHover
                            ? `${seg.badge} scale-[1.03]`
                            : "dark:bg-slate-900/50 bg-slate-50 dark:border-slate-700/50 border-slate-200"
                          }`}
            >
              <div className="flex items-center justify-center gap-1.5 mb-0.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: seg.color }} />
                <span className="text-[10px] font-mono uppercase dark:text-slate-400 text-slate-500">
                  {seg.label}
                </span>
              </div>
              <p className="text-sm font-black dark:text-white text-slate-900 font-mono">
                {seg.count}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
