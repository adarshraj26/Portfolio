"use client";

import { motion } from "framer-motion";
import { HandCircle, HandNote, HandUnderline, TwinkleStar } from "./MotionDoodles";

/**
 * SectionHeading — Reusable heading block for every section.
 * Combines bold sans, editorial italic serif, and brush script
 * with animated SVG underlines, circles, and sparkle accents.
 */
const SectionHeading = ({
  label,
  title,
  highlight,
  subtitle,
  variant = "underline", // "underline" | "circle" | "serif"
  note,
}) => {
  return (
    <div className="text-center mb-14 relative">
      {/* Label badge */}
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase
                   dark:bg-cyan-500/10 bg-sky-500/10 dark:text-cyan-400 text-sky-700 border dark:border-cyan-500/20 border-sky-500/30 mb-4"
      >
        <TwinkleStar size={12} color="var(--theme-accent)" />
        {label}
      </motion.span>

      {/* Main title with mixed typography & motion graphic */}
      <div className="relative inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 mb-4 w-full">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight dark:text-white text-slate-900">
          {variant === "serif" ? (
            <span className="font-serif italic font-semibold">{title}</span>
          ) : (
            title
          )}{" "}
          {highlight && variant === "circle" && (
            <HandCircle stroke="#6366F1" className="ml-1">
              <span className="font-serif italic bg-gradient-to-r dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400 from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {highlight}
              </span>
            </HandCircle>
          )}
          {highlight && variant === "underline" && (
            <span className="relative inline-block font-brush font-normal dark:text-cyan-400 text-sky-600 ml-1 pb-1.5">
              {highlight}
              <HandUnderline className="absolute -bottom-1.5 left-0" />
            </span>
          )}
          {highlight && variant === "serif" && (
            <span className="relative inline-block font-brush font-normal bg-gradient-to-r dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent ml-1 pb-1.5 pr-1">
              {highlight}
              <HandUnderline className="absolute -bottom-1.5 left-0" />
            </span>
          )}
        </h2>

        {note && (
          <HandNote color="dark:text-pink-400 text-rose-500" className="ml-1">
            {note}
          </HandNote>
        )}
      </div>

      {/* Divider line */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <div
          className="h-px w-12"
          style={{ background: "linear-gradient(to right, transparent, var(--theme-accent))" }}
        />
        <TwinkleStar size={12} color="var(--theme-accent)" />
        <div
          className="h-px w-12"
          style={{ background: "linear-gradient(to left, transparent, var(--theme-accent))" }}
        />
      </div>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="text-base sm:text-lg dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
