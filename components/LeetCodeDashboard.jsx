"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FiActivity, FiAward, FiExternalLink, FiPercent, FiTrendingUp, FiZap } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import LCDifficultyChart from "./LCDifficultyChart";
import LCProgressBar from "./LCProgressBar";
import LCStatsCard from "./LCStatsCard";
import { HandNote, TwinkleStar } from "./MotionDoodles";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-2xl dark:bg-slate-800/70 bg-slate-200 ${className}`} />;
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
      <Skeleton className="h-36" />
    </div>
  );
}

function ActivityHeatmap({ calendar }) {
  const WEEKS = 24;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cells = useMemo(() => {
    const days = [];
    for (let i = WEEKS * 7 - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const ts = Math.floor(d.getTime() / 1000).toString();
      days.push({ date: d, count: calendar?.[ts] ?? 0 });
    }
    return days;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calendar]);

  const weeks = [];
  for (let w = 0; w < WEEKS; w++) {
    weeks.push(cells.slice(w * 7, w * 7 + 7));
  }

  function cellColor(count) {
    if (count === 0) return "dark:bg-slate-700/60 bg-slate-200";
    if (count <= 2) return "bg-amber-600/70";
    if (count <= 5) return "bg-amber-500";
    if (count <= 10) return "bg-orange-400";
    return "bg-emerald-400";
  }

  const monthLabels = useMemo(() => {
    const labels = [];
    weeks.forEach((week, wi) => {
      week.forEach((day) => {
        if (day.date.getDate() === 1) {
          labels.push({ wi, name: day.date.toLocaleString("default", { month: "short" }) });
        }
      });
    });
    return labels;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalThisPeriod = cells.reduce((s, c) => s + c.count, 0);
  const activeDays = cells.filter((c) => c.count > 0).length;

  return (
    <div className="relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-5 sm:p-6 border dark:border-slate-700/50 border-slate-200 shadow-sm">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-amber-400 via-orange-500 to-cyan-400 opacity-70" />
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <FiActivity className="w-4 h-4 text-orange-400" />
          <h3 className="text-sm font-bold dark:text-white text-slate-900">
            Submission Activity (Last 6 Months)
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-0.5 rounded-full dark:bg-amber-500/10 bg-amber-50 text-amber-500 dark:text-amber-300 border dark:border-amber-500/20 border-amber-200">
            {totalThisPeriod} submissions
          </span>
          <span className="px-2.5 py-0.5 rounded-full dark:bg-slate-700/50 bg-slate-100 dark:text-slate-300 text-slate-600">
            {activeDays} active days
          </span>
        </div>
      </div>

      <div className="relative overflow-x-auto pb-1">
        <div className="inline-block min-w-max">
          <div className="flex gap-[4px] mb-1.5">
            {weeks.map((_, wi) => {
              const lab = monthLabels.find((m) => m.wi === wi);
              return (
                <div key={wi} className="w-3.5 flex-shrink-0 text-[10px] font-mono dark:text-slate-400 text-slate-500 text-center">
                  {lab?.name ?? ""}
                </div>
              );
            })}
          </div>
          <div className="flex gap-[4px]">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[4px]">
                {week.map((day, di) => (
                  <motion.div
                    key={di}
                    title={`${day.date.toDateString()}: ${day.count} submission${day.count !== 1 ? "s" : ""}`}
                    className={`w-3.5 h-3.5 rounded-[4px] ${cellColor(day.count)} hover:ring-2 hover:ring-amber-400/70 transition-all cursor-default`}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (wi * 7 + di) * 0.001 }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 mt-3 justify-end">
            <span className="text-[10px] font-mono dark:text-slate-400 text-slate-500">Less</span>
            {["dark:bg-slate-700/60 bg-slate-200", "bg-amber-600/70", "bg-amber-500", "bg-orange-400", "bg-emerald-400"].map(
              (c, i) => <div key={i} className={`w-3 h-3 rounded-[3px] ${c}`} />
            )}
            <span className="text-[10px] font-mono dark:text-slate-400 text-slate-500">More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-4 py-16 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center">
        <SiLeetcode className="w-7 h-7 text-orange-400" />
      </div>
      <div>
        <p className="font-semibold dark:text-white text-slate-900 mb-1">Failed to load stats</p>
        <p className="text-sm dark:text-slate-400 text-slate-500">{message}</p>
      </div>
      <button
        onClick={onRetry}
        className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:scale-105 transition-transform duration-200"
      >
        Retry
      </button>
    </motion.div>
  );
}

function LeetCodeContent({ username }) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  async function fetchStats() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/leetcode?username=${encodeURIComponent(username)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`);
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchStats(); }, [username]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Eye-catching LeetCode Hero Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl p-4 sm:p-5 mb-6
                   dark:bg-gradient-to-r dark:from-amber-500/10 dark:via-slate-800/80 dark:to-orange-500/10
                   bg-gradient-to-r from-amber-50 via-white to-orange-50
                   border dark:border-amber-500/25 border-amber-200
                   flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.35)]">
            <SiLeetcode className="w-5 h-5 text-white" />
            <span className="absolute -top-1.5 -right-1.5">
              <TwinkleStar size={13} color="#FBBF24" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-sm sm:text-base dark:text-white text-slate-900">
                @{username}
              </span>
              <HandNote color="text-amber-400" className="!text-base">
                dsa grind!
              </HandNote>
            </div>
            <p className="text-xs dark:text-slate-400 text-slate-600">
              Algorithmic problem solving · Data Structures &amp; Patterns
            </p>
          </div>
        </div>

        <a
          href={`https://leetcode.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold
                     bg-gradient-to-r from-amber-500 to-orange-500 text-white
                     hover:brightness-110 hover:scale-[1.03] transition-all shadow-md"
        >
          View Profile
          <FiExternalLink className="w-3.5 h-3.5" />
        </a>
      </motion.div>

      {loading && <DashboardSkeleton />}
      {!loading && error && <ErrorState message={error} onRetry={fetchStats} />}

      {!loading && !error && data && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <LCStatsCard
              icon={<FiZap className="w-4 h-4" />}
              label="Total Solved"
              value={data.totalSolved ?? 0}
              colorClass="bg-cyan-500/15"
              iconColor="text-cyan-400"
              accentGradient="from-cyan-400 to-blue-500"
              delay={0.05}
            />
            <LCStatsCard
              icon={<FiTrendingUp className="w-4 h-4" />}
              label="Global Rank"
              value={data.ranking ?? 0}
              prefix="#"
              colorClass="bg-indigo-500/15"
              iconColor="text-indigo-400"
              accentGradient="from-indigo-400 to-purple-500"
              delay={0.12}
            />
            <LCStatsCard
              icon={<FiPercent className="w-4 h-4" />}
              label="Acceptance"
              value={typeof data.acceptanceRate === "number" ? parseFloat(data.acceptanceRate.toFixed(1)) : data.acceptanceRate ?? "—"}
              suffix="%"
              colorClass="bg-emerald-500/15"
              iconColor="text-emerald-400"
              accentGradient="from-emerald-400 to-teal-500"
              delay={0.19}
            />
            <LCStatsCard
              icon={<FiAward className="w-4 h-4" />}
              label="Contribution"
              value={data.contributionPoints ?? 0}
              colorClass="bg-amber-500/15"
              iconColor="text-amber-400"
              accentGradient="from-amber-400 to-orange-500"
              delay={0.26}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6
                         border dark:border-slate-700/50 border-slate-200
                         hover:border-amber-500/35 transition-colors shadow-sm flex flex-col items-center justify-between gap-4"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 opacity-75" />
              <div className="w-full flex items-center justify-between">
                <h3 className="text-sm font-bold dark:text-white text-slate-900">
                  Difficulty Breakdown
                </h3>
                <span className="text-[11px] font-mono dark:text-slate-400 text-slate-500">
                  Hover ring to inspect
                </span>
              </div>
              <LCDifficultyChart
                easy={data.easySolved ?? 0}
                medium={data.mediumSolved ?? 0}
                hard={data.hardSolved ?? 0}
                total={data.totalSolved ?? 0}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-6
                         border dark:border-slate-700/50 border-slate-200
                         hover:border-cyan-500/35 transition-colors shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 opacity-75" />
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold dark:text-white text-slate-900">
                  Problems Progress
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {(data.easySolved ?? 0) + (data.mediumSolved ?? 0) + (data.hardSolved ?? 0)} solved
                </span>
              </div>

              <div className="space-y-4">
                <LCProgressBar
                  label="Easy"
                  solved={data.easySolved ?? 0}
                  total={data.totalEasy ?? 0}
                  colorFrom="from-emerald-400"
                  colorTo="to-green-500"
                  textColor="text-emerald-400"
                  delay={0.25}
                />
                <LCProgressBar
                  label="Medium"
                  solved={data.mediumSolved ?? 0}
                  total={data.totalMedium ?? 0}
                  colorFrom="from-amber-400"
                  colorTo="to-orange-500"
                  textColor="text-amber-400"
                  delay={0.4}
                />
                <LCProgressBar
                  label="Hard"
                  solved={data.hardSolved ?? 0}
                  total={data.totalHard ?? 0}
                  colorFrom="from-red-400"
                  colorTo="to-rose-600"
                  textColor="text-rose-400"
                  delay={0.55}
                />
              </div>

              {data.totalQuestions > 0 && (
                <div className="pt-3 border-t dark:border-slate-700/50 border-slate-200">
                  <LCProgressBar
                    label="Overall"
                    solved={data.totalSolved ?? 0}
                    total={data.totalQuestions ?? 0}
                    colorFrom="from-cyan-400"
                    colorTo="to-indigo-500"
                    textColor="text-cyan-400"
                    delay={0.7}
                  />
                </div>
              )}
            </motion.div>
          </div>

          {data.submissionCalendar && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <ActivityHeatmap calendar={data.submissionCalendar} />
            </motion.div>
          )}
        </div>
      )}
    </>
  );
}

export default function LeetCodeDashboard({ username = "Adarsh_Raj26", standalone = true }) {
  if (!standalone) return <LeetCodeContent username={username} />;

  return (
    <SectionWrapper id="leetcode" alternate>
      <SectionHeading
        label="Competitive Coding"
        title="LeetCode"
        highlight="Stats"
        subtitle={`Live stats for @${username} — fetched directly from LeetCode.`}
      />
      <LeetCodeContent username={username} />
    </SectionWrapper>
  );
}

export { LeetCodeContent };
