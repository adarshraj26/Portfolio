"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiFileText,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiSearch,
  FiUser,
  FiZap,
} from "react-icons/fi";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { HiMoon, HiSun } from "react-icons/hi2";
import { TwinkleStar } from "./MotionDoodles";
import RecruiterModeToggle from "./RecruiterModeToggle";

const navLinks = [
  { label: "About",        href: "#about",        icon: FiUser },
  { label: "Skills",       href: "#skills",       icon: FiZap },
  { label: "Coding",       href: "#coding",       icon: FiCode },
  { label: "Experience",   href: "#experience",   icon: FiBriefcase },
  { label: "Projects",     href: "#projects",     icon: FiLayers },
  { label: "Achievements", href: "#achievements", icon: FiAward },
  { label: "Education",    href: "#education",    icon: FiBookOpen },
  { label: "Contact",      href: "#contact",      icon: FiMail },
];

/**
 * Navbar — Floating pill-style navigation bar with:
 * - Rounded capsule shape, centered and floating above content
 * - Glass blur effect + stronger shadow on scroll
 * - Dark/Light mode toggle
 * - Mobile drawer menu
 * - Active link highlighting
 */


export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { setTheme, resolvedTheme }   = useTheme();
  const [mounted, setMounted]         = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, [navLinks]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── Floating pill navbar ── */}
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`pointer-events-auto w-full max-w-6xl rounded-full
                      transition-shadow duration-200
                      dark:bg-slate-900/90 bg-white/90 backdrop-blur-md
                      border dark:border-slate-700/60 border-indigo-200/70
                      ${scrolled
                        ? "shadow-[0_10px_34px_rgba(79,70,229,0.16)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                        : "shadow-[0_8px_24px_rgba(79,70,229,0.10)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
                      }`}
        >
          <nav className="px-6 sm:px-8 h-14 flex items-center justify-between gap-2">

            {/* Logo / Brand */}
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleNavClick("#hero"); }}
              className="flex items-center gap-2 group flex-shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600
                              flex items-center justify-center text-white font-bold text-sm
                              shadow-glow-cyan group-hover:scale-110 transition-transform">
                AR
              </div>
              <span className="font-bold text-sm dark:text-white text-slate-900">
                Adarsh<span className="text-cyan-400">.</span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all duration-200
                      ${activeSection === link.href
                        ? "text-cyan-400 bg-cyan-500/10"
                        : "dark:text-slate-400 text-slate-600 hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                      }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Right controls */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {/* Status Indicator Only — desktop */}
              <div className="hidden md:inline-flex items-center justify-center">
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 animate-fade-in">
                  Open to Work
                </span>
              </div>

              {/* Theme Toggle */}
              {mounted && (
                <button
                  onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  aria-label="Toggle theme"
                  className={`w-9 h-9 rounded-full flex items-center justify-center
                             shadow-glow-cyan hover:scale-110 transition-all duration-300 relative
                             ${resolvedTheme === "dark"
                               ? "bg-gradient-to-br from-cyan-500/10 to-blue-600/10"
                               : "bg-gradient-to-br from-slate-200 to-sky-100"}
                  `}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {resolvedTheme === "dark" ? (
                      <motion.span
                        key="sun"
                        initial={{ rotate: 90, scale: 0.7, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: -90, scale: 0.7, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="flex items-center justify-center absolute inset-0"
                      >
                        <HiSun className="w-6 h-6 text-yellow-400 drop-shadow-glow-cyan" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="moon"
                        initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: 90, scale: 0.7, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="flex items-center justify-center absolute inset-0"
                      >
                        <HiMoon className="w-6 h-6 text-blue-500 drop-shadow-glow-cyan" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              )}

              {/* Recruiter Mode Toggle (inline inside navbar) */}
              <div className="hidden sm:inline-flex">
                <RecruiterModeToggle inline />
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center
                           dark:text-slate-200 text-slate-700
                           dark:bg-slate-800/80 bg-slate-100
                           border dark:border-slate-700/60 border-slate-200
                           hover:border-cyan-500/40 hover:text-cyan-400
                           transition-all duration-200"
              >
                {mobileOpen
                  ? <HiX className="w-5 h-5" />
                  : <HiMenuAlt3 className="w-5 h-5" />
                }
              </button>
            </div>
          </nav>
        </motion.header>
      </div>

      {/* ── Mobile overlay backdrop ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      {/* ── Redesigned Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-[99] w-[85vw] max-w-[330px]
                       dark:bg-[#0b1120]/95 bg-white/95 backdrop-blur-xl
                       border-l dark:border-slate-700/60 border-slate-200
                       shadow-2xl md:hidden flex flex-col overflow-hidden"
          >
            {/* Top 2px gradient accent */}
            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 flex-shrink-0" />

            {/* Ambient corner glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-cyan-500/15 blur-2xl" />

            {/* Drawer Header with working Close button */}
            <div className="relative px-5 pt-5 pb-4 border-b dark:border-slate-800/80 border-slate-200/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-glow-cyan">
                  AR
                </div>
                <div>
                  <p className="font-bold text-sm dark:text-white text-slate-900 leading-tight">
                    Adarsh <span className="font-serif italic text-cyan-400 font-semibold">Raj</span>
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-mono text-emerald-400 font-medium">Open to Work</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-xl flex items-center justify-center
                           dark:bg-slate-800 bg-slate-100
                           border dark:border-slate-700/60 border-slate-200
                           dark:text-slate-300 text-slate-600
                           hover:text-rose-400 hover:border-rose-400/40 transition-colors"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Links */}
            <div className="relative flex-1 overflow-y-auto px-4 py-4">
              <p className="px-2 pb-2 text-[10px] font-mono font-semibold uppercase tracking-widest dark:text-slate-500 text-slate-400">
                Navigation
              </p>
              <ul className="space-y-1.5">
                {navLinks.map((link, idx) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * idx, duration: 0.2 }}
                    >
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-all
                          ${isActive
                            ? "dark:bg-cyan-500/15 bg-cyan-50 dark:text-cyan-300 text-cyan-700 dark:border-cyan-500/35 border-cyan-300 shadow-sm"
                            : "border-transparent dark:text-slate-300 text-slate-700 hover:dark:bg-slate-800/70 hover:bg-slate-100 hover:text-cyan-400"
                          }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                            isActive
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "dark:bg-slate-800/80 bg-slate-100 dark:text-slate-400 text-slate-500"
                          }`}>
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span>{link.label}</span>
                        </span>

                        <span className="flex items-center gap-1.5">
                          {isActive && <TwinkleStar size={11} color="#22D3EE" />}
                          <span className="text-[10px] font-mono dark:text-slate-500 text-slate-400">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Control Dock */}
            <div className="relative px-4 pt-3 pb-6 border-t dark:border-slate-800/80 border-slate-200/80 space-y-3 dark:bg-slate-900/60 bg-slate-50/80">
              <RecruiterModeToggle mobileSidebar />

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    window.__openResume?.();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold
                             bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-cyan hover:brightness-110 transition-all"
                >
                  <FiFileText className="w-3.5 h-3.5" />
                  Resume
                </button>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    window.__openCommandPalette?.();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold
                             dark:bg-slate-800 bg-white dark:text-slate-200 text-slate-700
                             border dark:border-slate-700 border-slate-200 hover:border-cyan-500/40 transition-colors"
                >
                  <FiSearch className="w-3.5 h-3.5 text-cyan-400" />
                  Quick Jump
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-1">
                {[
                  { icon: FiGithub, href: "https://github.com/adarshraj26", label: "GitHub" },
                  { icon: FiLinkedin, href: "https://www.linkedin.com/in/adarsh-raj26/", label: "LinkedIn" },
                  { icon: FiMail, href: "https://mail.google.com/mail/?view=cm&to=contact.adarshraj26@gmail.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center
                               dark:bg-slate-800/80 bg-white dark:text-slate-400 text-slate-600
                               border dark:border-slate-700/60 border-slate-200
                               hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
