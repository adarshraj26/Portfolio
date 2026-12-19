"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgressBar — Slim fixed top gradient indicator
 * tracking reading progress down the portfolio.
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
        boxShadow: "0 0 12px rgba(var(--theme-accent-rgb), 0.6)",
      }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[100] pointer-events-none"
    />
  );
}
