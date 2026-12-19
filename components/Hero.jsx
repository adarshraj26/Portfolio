"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { HiDownload } from "react-icons/hi";
import {
  DashedVibeBadge,
  FloatingDoodleCloud,
  HandArrow,
  HandCircle,
  HandNote,
  HandUnderline,
  SunMascot,
  TwinkleStar,
} from "./MotionDoodles";

/* ── Particle canvas background (theme-synced) ── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const readAccentRgb = () => {
      const val = getComputedStyle(document.documentElement)
        .getPropertyValue("--theme-accent-rgb")
        .trim();
      return val || "6, 182, 212";
    };
    let accentRgb = readAccentRgb();

    const observer = new MutationObserver(() => {
      accentRgb = readAccentRgb();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-vscode-theme", "data-light-theme"],
    });

    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize, { passive: true });

    /* Build particles (capped for fast frame times) */
    const COUNT = Math.min(Math.floor((W * H) / 26000), 42);
    const particles = Array.from({ length: COUNT }, () => ({
      x:   Math.random() * W,
      y:   Math.random() * H,
      vx:  (Math.random() - 0.5) * 0.35,
      vy:  (Math.random() - 0.5) * 0.35,
      r:   Math.random() * 1.5 + 0.5,
    }));

    const LINK_DIST_SQ = 125 * 125;
    let raf = null;
    let visible = true;

    function draw() {
      if (!visible) {
        raf = null;
        return;
      }

      ctx.clearRect(0, 0, W, H);

      /* Update positions */
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
      }

      /* Draw connections (squared distance avoids Math.sqrt in inner loop) */
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DIST_SQ) {
            const alpha = (1 - Math.sqrt(distSq) / 125) * 0.28;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${accentRgb},${alpha})`;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      /* Draw dots */
      ctx.fillStyle = `rgba(${accentRgb},0.58)`;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(draw);
      },
      { threshold: 0.01 }
    );
    visObserver.observe(canvas);

    draw();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      visObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
    />
  );
}

/* ── Magnetic cursor-pull wrapper for Hero CTAs & Dock Icons ── */
function MagneticWrap({ children, strength = 0.24, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger animation variants ── */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ── Social links data ── */
const socials = [
  {
    icon: FiGithub,
    href: "https://github.com/adarshraj26",
    label: "GitHub",
    color: "hover:!text-white hover:!bg-slate-800 hover:!border-slate-700",
  },
  {
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/adarsh-raj26/",
    label: "LinkedIn",
    color: "hover:!text-white hover:!bg-blue-600 hover:!border-blue-500",
  },
  {
    icon: FiMail,
    href: "https://mail.google.com/mail/?view=cm&to=contact.adarshraj26@gmail.com",
    label: "Email",
    color: "hover:!text-white hover:!bg-cyan-600 hover:!border-cyan-500",
  },
];

/* ── Typewriter roles ── */
const ROLES = [
  "Full Stack Developer",
  "Building Apps Using AI",
  "Open Source Contributor",
];

/**
 * Hero — Full-viewport hero section with:
 * - Animated gradient background + grid overlay
 * - Name, title, tagline with staggered entrance
 * - CTA buttons
 * - Floating tech stack bubble
 * - Social links
 * - Scroll indicator
 */
export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const orbY1      = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const orbY2      = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const doodleY    = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const leftCardY  = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, 75]);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  /* ── Typewriter state ── */
  const [roleIdx, setRoleIdx]       = useState(0);
  const [displayed, setDisplayed]   = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const target = ROLES[roleIdx];
    let timeout;
    if (!isDeleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === target.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIdx]); // eslint-disable-line

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
                 pt-28 sm:pt-32 pb-16
                 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.22)_0%,_transparent_48%),radial-gradient(ellipse_at_top_right,_rgba(129,140,248,0.22)_0%,_transparent_50%),radial-gradient(ellipse_at_bottom_center,_rgba(251,191,36,0.14)_0%,_transparent_48%)]
                 bg-[#f4f7ff] dark:bg-none dark:bg-[#0f172a]"
    >
      {/* ── Particle canvas ── */}
      <ParticleCanvas />

      {/* ── Parallax Background Glow Orbs (pure radial gradient, zero filter blur repaint) ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: orbY1 }}
          className="absolute -top-44 -left-44 w-[28rem] h-[28rem] rounded-full will-change-transform
                     bg-[radial-gradient(circle,rgba(34,211,238,0.18)_0%,transparent_70%)]
                     dark:bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,transparent_70%)]"
        />
        <motion.div
          style={{ y: orbY2 }}
          className="absolute top-1/2 -right-44 w-[28rem] h-[28rem] rounded-full will-change-transform
                     bg-[radial-gradient(circle,rgba(99,102,241,0.18)_0%,transparent_70%)]
                     dark:bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_70%)]"
        />
        <motion.div
          style={{ y: orbY1 }}
          className="absolute -bottom-44 left-1/3 w-[24rem] h-[24rem] rounded-full will-change-transform
                     bg-[radial-gradient(circle,rgba(251,191,36,0.16)_0%,transparent_70%)]
                     dark:bg-[radial-gradient(circle,rgba(168,85,247,0.11)_0%,transparent_70%)]"
        />
      </div>

      {/* ── Grid background pattern + ambient theme-synced laser pulse beams ── */}
      <div className="absolute inset-0 grid-bg opacity-100" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[224px] left-0 h-[1.5px] w-44 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--theme-accent), transparent)",
            boxShadow: "0 0 12px rgba(var(--theme-accent-rgb), 0.7)",
            animation: "grid-beam-x 9s linear infinite",
          }}
        />
        <div
          className="hidden sm:block absolute top-0 left-[224px] w-[1.5px] h-36 rounded-full"
          style={{
            background: "linear-gradient(180deg, transparent, var(--theme-accent-2), transparent)",
            boxShadow: "0 0 12px rgba(var(--theme-accent-rgb), 0.55)",
            animation: "grid-beam-y 11s linear 3.5s infinite",
          }}
        />
      </div>

      {/* ── Parallax Ambient Motion Doodles ── */}
      <motion.div style={{ y: doodleY }} className="contents">
        <FloatingDoodleCloud className="absolute top-28 left-6 w-36 sm:w-48 opacity-60 hidden sm:block" />
        <TwinkleStar className="absolute top-40 left-[18%] hidden md:block" size={16} color="var(--theme-accent)" delay={0.3} />
        <TwinkleStar className="absolute bottom-28 right-[18%] hidden md:block" size={14} color="var(--theme-accent-2)" delay={1.1} />
      </motion.div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Playful Sun Mascot with cursor-tracking eyes (top-right below navbar) */}
        <div className="hidden md:block absolute top-0 right-4 lg:right-8 z-20">
          <SunMascot size={88} />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Status badge + dashed vibe pill */}
          <motion.div variants={item} className="mb-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
                             dark:bg-slate-800/80 bg-white/90 dark:text-slate-300 text-slate-700
                             border dark:border-slate-700/60 border-emerald-300/70
                             shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Full-Time Opportunities
            </span>
            <DashedVibeBadge>code clean, ship fast</DashedVibeBadge>
            <div className="md:hidden">
              <SunMascot size={58} />
            </div>
          </motion.div>

          {/* Mixed Typography Name & Expressive Headline (Masked Word Reveal) */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-7xl lg:text-[5.25rem] font-black tracking-tight mb-3
                       dark:text-white text-slate-900 leading-[1.08]"
          >
            <span className="inline-block overflow-hidden align-bottom py-1">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Adarsh
              </motion.span>
            </span>{" "}
            <span className="inline-block overflow-hidden align-bottom py-1 pb-3">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block font-brush font-normal dark:text-cyan-400 text-sky-600 mx-1"
              >
                Raj,
                <HandUnderline className="absolute -bottom-2 left-0" delay={0.55} />
              </motion.span>
            </span>
          </motion.h1>

          {/* Second mixed line: Editorial Italic Serif + Circled AI + Handwritten Note */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mb-6"
          >
            <span className="inline-block overflow-hidden py-1">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block font-serif italic text-3xl sm:text-4xl lg:text-5xl font-semibold dark:text-slate-100 text-slate-800"
              >
                Engineered with
              </motion.span>
            </span>
            <HandCircle stroke="#6366F1" delay={0.65}>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-600 dark:text-indigo-300 tracking-tight">
                AI.
              </span>
            </HandCircle>
            <HandNote color="dark:text-pink-400 text-rose-500" className="ml-1">
              full-stack &amp; smart!
            </HandNote>
          </motion.div>

          {/* Title — typewriter */}
          <motion.div variants={item} className="mb-5">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold
                          dark:text-slate-300 text-slate-700 font-mono tracking-wide">
              <span className="dark:text-cyan-400 text-sky-600">&lt;</span>
              <span className="inline-block">{displayed}</span>
              <span className="dark:text-cyan-400 text-sky-600 animate-pulse ml-0.5">|</span>
              <span className="dark:text-cyan-400 text-sky-600"> /&gt;</span>
            </p>
          </motion.div>

          {/* Tagline with mixed inline fonts */}
          <motion.p
            variants={item}
            className="text-base sm:text-lg dark:text-slate-400 text-slate-600
                       max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Crafting{" "}
            <span className="font-serif italic font-semibold dark:text-slate-100 text-slate-900">
              scalable web applications
            </span>{" "}
            and{" "}
            <span className="font-hand text-2xl sm:text-[1.6rem] font-bold dark:text-cyan-300 text-cyan-600 px-0.5">
              AI-driven solutions
            </span>{" "}
            that solve real-world problems with clean architecture.
          </motion.p>

          {/* Crazy Kinetic CTA Buttons + Magnetic Pull + Start Here Arrow */}
          <motion.div
            variants={item}
            className="relative flex flex-col sm:flex-row items-center gap-5 mb-12"
          >
            {/* 1. View Projects — Spinning Conic Neon Beam + Specular Sweep + Arrow Swap */}
            <MagneticWrap strength={0.2}>
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96, y: 1 }}
                onClick={() => scrollToSection("#projects")}
                className="group relative inline-flex rounded-2xl p-[2px] overflow-hidden
                           shadow-[0_0_30px_-4px_rgba(34,211,238,0.5)]
                           hover:shadow-[0_0_44px_-2px_rgba(99,102,241,0.75)]
                           transition-shadow duration-300"
              >
                {/* Spinning conic gradient border */}
                <span
                  className="absolute inset-[-120%] animate-[spin_3.2s_linear_infinite]
                             bg-[conic-gradient(from_0deg,#22d3ee_0deg,#6366f1_120deg,#ec4899_240deg,#22d3ee_360deg)]"
                />

                {/* Inner dark/glass core */}
                <span
                  className="relative z-10 inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-[14px]
                             bg-slate-950/95 dark:bg-[#070d1d] text-white font-bold text-sm tracking-wide overflow-hidden"
                >
                  {/* Specular light sweep on hover */}
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full
                               transition-transform duration-700 ease-out
                               bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]"
                  />

                  <TwinkleStar size={14} color="#22D3EE" />
                  <span className="relative bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-transparent">
                    View Projects
                  </span>

                  {/* Kinetic double-arrow swap */}
                  <span className="relative w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center overflow-hidden shadow-inner">
                    <FiArrowUpRight className="w-3.5 h-3.5 text-slate-950 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />
                    <FiArrowUpRight className="w-3.5 h-3.5 text-slate-950 absolute -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
                  </span>
                </span>
              </motion.button>
            </MagneticWrap>

            {/* 2. View Resume — 3D Tactile Pressable + Liquid Fill Curtain + PDF Pill */}
            <MagneticWrap strength={0.2}>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ y: 3 }}
                onClick={() => window.__openResume?.()}
                className="group relative inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl
                           overflow-hidden font-bold text-sm
                           dark:bg-slate-900/90 bg-white
                           dark:text-slate-100 text-slate-900
                           border-2 border-cyan-400/70 dark:border-cyan-400/60
                           shadow-[0_5px_0_0_rgba(34,211,238,0.45)]
                           hover:shadow-[0_7px_0_0_rgba(34,211,238,0.7),0_0_28px_rgba(34,211,238,0.28)]
                           active:shadow-[0_1px_0_0_rgba(34,211,238,0.6)]
                           transition-all duration-200"
              >
                {/* Liquid gradient curtain fill from left */}
                <span
                  className="pointer-events-none absolute inset-0 w-0 group-hover:w-full
                             bg-gradient-to-r from-cyan-500/20 via-sky-500/15 to-purple-500/20
                             transition-all duration-300 ease-out"
                />

                {/* Animated download capsule */}
                <span className="relative z-10 w-7 h-7 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors duration-200">
                  <HiDownload className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>

                <span className="relative z-10 tracking-wide">View Resume</span>

                <span className="relative z-10 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-500 dark:text-cyan-300 border border-cyan-500/30">
                  PDF
                </span>
              </motion.button>
            </MagneticWrap>

            <div className="hidden sm:block absolute -right-24 -top-10">
              <HandArrow label="start here" />
            </div>
          </motion.div>

          {/* Floating Kinetic Social Pill Dock with Magnetic Pull */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl mb-16
                       dark:bg-slate-800/60 bg-white/80 backdrop-blur-md
                       border dark:border-slate-700/60 border-slate-200 shadow-lg"
          >
            {socials.map(({ icon: Icon, href, label, color }) => (
              <MagneticWrap key={label} strength={0.32}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`group relative h-10 px-3 rounded-xl flex items-center gap-2
                              dark:text-slate-300 text-slate-600
                              dark:bg-slate-900/60 bg-slate-100/80
                              border dark:border-slate-700/50 border-slate-200/80
                              transition-all duration-300 hover:-translate-y-1 hover:shadow-md
                              ${color}`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold opacity-0 group-hover:max-w-[70px] group-hover:opacity-100 transition-all duration-300">
                    {label}
                  </span>
                </a>
              </MagneticWrap>
            ))}
          </motion.div>

          {/* Tech stack pills */}
          <motion.div variants={item} className="flex flex-wrap justify-center gap-2 mb-12">
            {["React", "Node.js", "AWS", "TypeScript", "MongoDB", "AI/ML"].map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold
                           dark:bg-slate-800/60 bg-white/90
                           dark:text-slate-400 text-slate-700
                           border dark:border-slate-700/40 border-indigo-200/70
                           dark:hover:border-cyan-500/40 hover:border-sky-400
                           dark:hover:text-cyan-400 hover:text-sky-600
                           shadow-sm transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          onClick={() => scrollToSection("#about")}
          className="flex flex-col items-center gap-1 mx-auto dark:text-slate-500 text-slate-400
                     hover:text-cyan-400 transition-colors duration-200 group"
          aria-label="Scroll to About"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiArrowDown className="w-5 h-5 group-hover:text-cyan-400" />
          </motion.div>
        </motion.button>
      </div>

      {/* ── Floating terminal (left, desktop parallax) ── */}
      <motion.div
        style={{ y: leftCardY }}
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:block"
      >
        <div className="relative overflow-hidden dark:bg-slate-800/65 bg-white/90 backdrop-blur-md
                        border dark:border-slate-700/50 border-indigo-200/70
                        rounded-2xl p-5 shadow-card font-mono text-xs dark:text-slate-400 text-slate-600
                        w-56 animate-[float_7s_ease-in-out_infinite]">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-500" />
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="dark:text-slate-400 text-slate-600 font-semibold">~/portfolio</span>
          </div>
          <div className="space-y-1.5">
            <p><span className="dark:text-emerald-400 text-emerald-600 font-bold">$</span> npm run dev</p>
            <p className="dark:text-slate-500 text-slate-500">▶ compiled successfully</p>
            <p className="dark:text-slate-500 text-slate-500">✓ ready on :3000</p>
            <p className="mt-2"><span className="dark:text-emerald-400 text-emerald-600 font-bold">$</span> git commit <span className="dark:text-amber-400 text-amber-600">-m</span></p>
            <p className="pl-3 dark:text-amber-300 text-amber-600 font-medium">&quot;feat: shipped 🚀&quot;</p>
            <p><span className="dark:text-cyan-400 text-sky-600 font-bold">✓</span> build passed</p>
          </div>
        </div>
      </motion.div>

      {/* ── Floating decorative code snippet (desktop parallax) ── */}
      <motion.div
        style={{ y: rightCardY }}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block"
      >
        <div className="relative overflow-hidden dark:bg-slate-800/65 bg-white/90 backdrop-blur-md
                        border dark:border-slate-700/50 border-indigo-200/70
                        rounded-2xl p-5 shadow-card font-mono text-xs dark:text-slate-400 text-slate-700
                        w-64 animate-[float_6s_ease-in-out_infinite]">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
          <div className="flex items-center gap-1.5 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="space-y-1">
            <p><span className="dark:text-purple-400 text-purple-600 font-semibold">const</span> <span className="dark:text-cyan-400 text-sky-600 font-semibold">dev</span> = {"{"}</p>
            <p className="pl-4"><span className="dark:text-blue-400 text-indigo-600">name</span>: <span className="dark:text-amber-300 text-amber-600">&apos;Adarsh Raj&apos;</span>,</p>
            <p className="pl-4"><span className="dark:text-blue-400 text-indigo-600">role</span>: <span className="dark:text-amber-300 text-amber-600">&apos;Full Stack&apos;</span>,</p>
            <p className="pl-4"><span className="dark:text-blue-400 text-indigo-600">passion</span>: <span className="dark:text-amber-300 text-amber-600">&apos;Building AI&apos;</span>,</p>
            <p className="pl-4"><span className="dark:text-blue-400 text-indigo-600">open</span>: <span className="dark:text-emerald-400 text-emerald-600 font-semibold">true</span></p>
            <p>{"}"}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
