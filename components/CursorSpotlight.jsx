"use client";

import { useEffect, useRef } from "react";

/**
 * CursorSpotlight — GPU-composited radial glow that follows the cursor
 * using translate3d (zero full-screen CSS background repaints).
 */
export default function CursorSpotlight() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let rafId = null;
    let targetX = -999;
    let targetY = -999;

    const update = () => {
      el.style.transform = `translate3d(${targetX - 280}px, ${targetY - 280}px, 0)`;
      rafId = null;
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 hidden md:block overflow-hidden">
      <div
        ref={glowRef}
        className="w-[560px] h-[560px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(-999px, -999px, 0)",
          background:
            "radial-gradient(circle, rgba(var(--theme-accent-rgb), 0.085) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
