"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SiHackerrank, SiLeetcode } from "react-icons/si";
import { HackerRankContent } from "./HackerRankDashboard";
import { LeetCodeContent } from "./LeetCodeDashboard";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const TABS = [
  {
    id: "leetcode",
    label: "LeetCode",
    icon: <SiLeetcode className="w-4 h-4" />,
    activeGrad: "from-amber-500/25 to-orange-500/15 border-amber-500/45 text-amber-400",
    inactive: "dark:text-slate-400 text-slate-500 hover:text-amber-400",
  },
  {
    id: "hackerrank",
    label: "HackerRank",
    icon: <SiHackerrank className="w-4 h-4" />,
    activeGrad: "from-emerald-500/25 to-teal-500/15 border-emerald-500/45 text-emerald-400",
    inactive: "dark:text-slate-400 text-slate-500 hover:text-emerald-400",
  },
];

export default function CodingStats({
  leetcodeUsername = "Adarsh_Raj26",
  hackerrankUsername = "adarshraj26",
}) {
  const [active, setActive] = useState("leetcode");

  return (
    <SectionWrapper id="coding" alternate>
      <SectionHeading
        label="Competitive Coding"
        title="Coding"
        highlight="Stats"
        variant="circle"
        note="live metrics!"
        subtitle="Live stats from LeetCode and HackerRank — switch platforms below."
      />

      {/* Animated Tab Switcher */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex gap-1.5 p-1.5 rounded-2xl dark:bg-slate-800/75 bg-white border dark:border-slate-700/60 border-slate-200 shadow-md">
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200
                            ${isActive ? "dark:text-white text-slate-900" : tab.inactive}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="coding-tab-active-bg"
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r border ${tab.activeGrad} -z-0`}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon}
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          {active === "leetcode" && <LeetCodeContent username={leetcodeUsername} />}
          {active === "hackerrank" && <HackerRankContent username={hackerrankUsername} />}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
}
