"use client";

import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMessageSquare,
  FiSend,
  FiUser,
} from "react-icons/fi";
import { useInView } from "react-intersection-observer";
import { HandArrow, HandNote, SunMascot, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const contactCards = [
  {
    icon: FiMail,
    label: "Email",
    value: "contact.adarshraj26@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&to=contact.adarshraj26@gmail.com",
    gradient: "from-cyan-400 to-blue-500",
    glow: "rgba(34, 211, 238, 0.25)",
    iconStyle: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    copyValue: "contact.adarshraj26@gmail.com",
    actionText: "Click to copy",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/adarsh-raj26",
    href: "https://www.linkedin.com/in/adarsh-raj26/",
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(99, 102, 241, 0.25)",
    iconStyle: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
    actionText: "Connect",
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: "github.com/adarshraj26",
    href: "https://github.com/adarshraj26",
    gradient: "from-purple-400 to-pink-500",
    glow: "rgba(168, 85, 247, 0.25)",
    iconStyle: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    actionText: "View repos",
  },
];

const QUICK_TOPICS = [
  { label: "Full-Time Role", subject: "Full-Time Software Engineer Opportunity" },
  { label: "Freelance Project", subject: "Project Inquiry — Full Stack / AI Build" },
  { label: "Collaboration", subject: "Let's Collaborate on a Project" },
  { label: "Just Saying Hi 👋", subject: "Hello Adarsh!" },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const [form, setForm]         = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus]     = useState("idle"); // idle | sending | success | error
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const serviceId = "service_up04cp9";
    const templateId = "template_219mzjm";
    const publicKey = "9L3E0lEuQPfMlmZES";

    try {
      await emailjs.send(serviceId, templateId, form, publicKey);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <SectionWrapper id="contact">
      {/* Keep exact Get In Touch mixed text & scribbles intact */}
      <SectionHeading
        label="Contact"
        title="Get In"
        highlight="Touch"
        variant="circle"
        note="say hello!"
        subtitle="I'm open to new opportunities. Let's build something amazing together."
      />

      <div ref={ref} className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 5 cols — Interactive Contact Hub */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col justify-between gap-5"
        >
          {/* Intro + Mascot Card */}
          <div className="relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-5 sm:p-6 border dark:border-slate-700/60 border-slate-200 shadow-sm">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500" />
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available · Immediate Joiner
                </span>
                <p className="text-sm sm:text-base dark:text-slate-300 text-slate-700 leading-relaxed">
                  Whether you have a{" "}
                  <span className="font-serif italic font-semibold dark:text-white text-slate-900">
                    project idea
                  </span>
                  ,{" "}
                  <span className="font-hand text-2xl font-bold text-cyan-400">
                    job opportunity
                  </span>
                  , or just want to say hi — my inbox is always open!
                </p>
                <div className="flex items-center gap-2 text-xs font-mono dark:text-slate-400 text-slate-500 pt-0.5">
                  <FiClock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Usually replies within 24 hours</span>
                </div>
              </div>

              <div className="hidden sm:flex flex-col items-center gap-1 flex-shrink-0">
                <SunMascot size={62} />
                <HandArrow label="reach out" flip />
              </div>
            </div>
          </div>

          {/* 2x2 Bento Contact Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3.5 flex-1">
            {contactCards.map(({ icon: Icon, label, value, href, gradient, glow, iconStyle, copyValue, actionText }, i) => {
              const cardInner = (
                <>
                  <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${gradient} opacity-80 group-hover:opacity-100`} />
                  <div
                    className="pointer-events-none absolute -right-6 -top-6 w-20 h-20 rounded-full blur-xl opacity-15 group-hover:opacity-40 transition-opacity"
                    style={{ backgroundColor: glow }}
                  />
                  <span className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <TwinkleStar size={12} color="#22D3EE" />
                  </span>

                  <div className="relative flex items-start justify-between gap-2 mb-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200 ${iconStyle}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {copyValue ? (
                      copiedId === label ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/25">
                          <FiCheck className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono dark:text-slate-400 text-slate-500 group-hover:text-cyan-400 transition-colors">
                          <FiCopy className="w-3 h-3" /> {actionText}
                        </span>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono dark:text-slate-400 text-slate-500 group-hover:text-cyan-400 transition-colors">
                        {actionText} <FiArrowUpRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>

                  <div className="relative min-w-0">
                    <p className="text-[10px] font-mono dark:text-slate-400 text-slate-500 uppercase tracking-widest mb-1">
                      {label}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold dark:text-white text-slate-900 group-hover:text-cyan-400 transition-colors truncate">
                      {value}
                    </p>
                  </div>
                </>
              );

              const spanClass = i === 0 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : "";
              const sharedClass =
                `group relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-4 border dark:border-slate-700/60 border-slate-200 hover:border-cyan-500/40 hover:-translate-y-1 shadow-sm hover:shadow-[0_14px_34px_-10px_rgba(6,182,212,0.22)] transition-all duration-300 flex flex-col justify-between ${spanClass}`;

              return copyValue ? (
                <motion.div
                  key={label}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCopy(label, copyValue)}
                  onKeyDown={(e) => e.key === "Enter" && handleCopy(label, copyValue)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className={`${sharedClass} cursor-pointer`}
                >
                  {cardInner}
                </motion.div>
              ) : (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className={sharedClass}
                >
                  {cardInner}
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* Right 7 cols — Interactive Message Studio */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden h-full dark:bg-slate-800/65 bg-white rounded-2xl p-6 sm:p-8
                       border dark:border-slate-700/60 border-slate-200 shadow-sm
                       flex flex-col justify-between gap-5"
          >
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
            <div className="pointer-events-none absolute -right-12 -top-12 w-36 h-36 rounded-full bg-cyan-500/10 blur-2xl" />

            <div className="relative space-y-5">
              {/* Header + Handwritten Note */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-lg sm:text-xl dark:text-white text-slate-900">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs dark:text-slate-400 text-slate-500 mt-0.5">
                    Pick a quick topic or write your own note below.
                  </p>
                </div>
                <HandNote color="text-cyan-400" className="!text-base">
                  direct to inbox!
                </HandNote>
              </div>

              {/* Quick Topic Chips */}
              <div className="flex flex-wrap gap-2">
                {QUICK_TOPICS.map((topic) => {
                  const selected = form.subject === topic.subject;
                  return (
                    <button
                      key={topic.label}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, subject: topic.subject }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200
                                  ${selected
                                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-sm"
                                    : "dark:bg-slate-900/60 bg-slate-100 dark:text-slate-300 text-slate-700 dark:border-slate-700/60 border-slate-200 hover:border-cyan-500/50 hover:text-cyan-400"
                                  }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>

              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 dark:text-slate-400 text-slate-500" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                               dark:bg-slate-900/65 bg-slate-50
                               dark:border-slate-700/70 border-slate-200 border
                               dark:text-white text-slate-900
                               dark:placeholder-slate-500 placeholder-slate-400
                               focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20
                               transition-all duration-200"
                  />
                </div>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 dark:text-slate-400 text-slate-500" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                               dark:bg-slate-900/65 bg-slate-50
                               dark:border-slate-700/70 border-slate-200 border
                               dark:text-white text-slate-900
                               dark:placeholder-slate-500 placeholder-slate-400
                               focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20
                               transition-all duration-200"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <FiMessageSquare className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 dark:text-slate-400 text-slate-500" />
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                             dark:bg-slate-900/65 bg-slate-50
                             dark:border-slate-700/70 border-slate-200 border
                             dark:text-white text-slate-900
                             dark:placeholder-slate-500 placeholder-slate-400
                             focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20
                             transition-all duration-200"
                />
              </div>

              {/* Message */}
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project scope, or timeline..."
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl text-sm
                           dark:bg-slate-900/65 bg-slate-50
                           dark:border-slate-700/70 border-slate-200 border
                           dark:text-white text-slate-900
                           dark:placeholder-slate-500 placeholder-slate-400
                           focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20
                           transition-all duration-200 resize-none"
              />
            </div>

            {/* Submit button + status */}
            <div className="space-y-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl
                           font-semibold text-sm text-white
                           bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600
                           hover:brightness-110
                           disabled:opacity-60 disabled:cursor-not-allowed
                           hover:-translate-y-0.5 active:translate-y-0
                           transition-all duration-200 shadow-[0_10px_28px_-6px_rgba(6,182,212,0.45)]"
              >
                {status === "sending" ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>✅ Message Sent!</>
                ) : (
                  <>
                    <FiSend className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs sm:text-sm text-emerald-400 text-center font-medium"
                >
                  Thanks for reaching out — I&apos;ll get back to you soon! 🎉
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs sm:text-sm text-rose-400 text-center font-medium"
                >
                  Could not send right now. Feel free to email contact.adarshraj26@gmail.com directly.
                </motion.p>
              )}
            </div>
          </form>
        </motion.div>
      </div>

      {copiedId && (
        <motion.div
          key={copiedId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
                     flex items-center gap-2 px-5 py-2.5 rounded-xl
                     bg-emerald-500 text-white text-sm font-medium shadow-lg"
        >
          <FiCheck className="w-4 h-4" />
          Copied to clipboard!
        </motion.div>
      )}
    </SectionWrapper>
  );
}
