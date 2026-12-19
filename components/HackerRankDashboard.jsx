"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiAward, FiExternalLink, FiStar, FiUser, FiZap } from "react-icons/fi";
import { SiHackerrank } from "react-icons/si";
import HRBadgeCard from "./HRBadgeCard";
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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-36" />)}
      </div>
      <Skeleton className="h-24" />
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
      <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
        <SiHackerrank className="w-7 h-7 text-emerald-400" />
      </div>
      <div>
        <p className="font-semibold dark:text-white text-slate-900 mb-1">Failed to load stats</p>
        <p className="text-sm dark:text-slate-400 text-slate-500">{message}</p>
      </div>
      <button
        onClick={onRetry}
        className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:scale-105 transition-transform duration-200"
      >
        Retry
      </button>
    </motion.div>
  );
}

const TIERS = [
  { stars: 1, label: "Bronze",   color: "text-amber-500",  dot: "bg-amber-500",  ring: "border-amber-500/40"  },
  { stars: 2, label: "Silver",   color: "text-slate-400",  dot: "bg-slate-400",  ring: "border-slate-400/40"  },
  { stars: 3, label: "Gold",     color: "text-yellow-400", dot: "bg-yellow-400", ring: "border-yellow-400/40" },
  { stars: 4, label: "Platinum", color: "text-cyan-400",   dot: "bg-cyan-400",   ring: "border-cyan-400/50"   },
  { stars: 5, label: "Diamond",  color: "text-purple-400", dot: "bg-purple-400", ring: "border-purple-400/40" },
];

function topTier(badges) {
  if (!badges?.length) return { stars: 0, label: "—", color: "text-slate-400" };
  const max = Math.max(...badges.map((b) => b.stars ?? 0));
  const match = TIERS.find((t) => t.stars === max);
  return {
    stars: max,
    label: match?.label ?? `${max}★`,
    color: match?.color ?? "text-yellow-400",
  };
}

function HackerRankContent({ username }) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  async function fetchStats() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/hackerrank?username=${encodeURIComponent(username)}`);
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

  const tier = data ? topTier(data.badges) : null;
  const badgeGridCols =
    (data?.badges?.length ?? 0) <= 2
      ? "grid-cols-1 sm:grid-cols-2"
      : (data?.badges?.length ?? 0) === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <>
      {/* Eye-catching HackerRank Profile Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl p-4 sm:p-5 mb-6
                   dark:bg-gradient-to-r dark:from-emerald-500/10 dark:via-slate-800/80 dark:to-cyan-500/10
                   bg-gradient-to-r from-emerald-50 via-white to-cyan-50
                   border dark:border-emerald-500/25 border-emerald-200
                   flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.35)]">
            <SiHackerrank className="w-5 h-5 text-white" />
            <span className="absolute -top-1.5 -right-1.5">
              <TwinkleStar size={13} color="#34D399" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-sm sm:text-base dark:text-white text-slate-900">
                @{username}
              </span>
              <HandNote color="text-emerald-400" className="!text-base">
                {tier?.label && tier.label !== "—" ? `${tier.label} tier!` : "verified badges!"}
              </HandNote>
            </div>
            <p className="text-xs dark:text-slate-400 text-slate-600">
              Domain Skill Certifications · SQL &amp; C++ Track
            </p>
          </div>
        </div>

        <a
          href={`https://www.hackerrank.com/profile/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold
                     bg-gradient-to-r from-emerald-500 to-teal-500 text-white
                     hover:brightness-110 hover:scale-[1.03] transition-all shadow-md"
        >
          View Profile
          <FiExternalLink className="w-3.5 h-3.5" />
        </a>
      </motion.div>

      {loading && <DashboardSkeleton />}
      {!loading && error && <ErrorState message={error} onRetry={fetchStats} />}

      {!loading && !error && data && (
        <div className="space-y-6">
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <LCStatsCard
              icon={<FiZap className="w-4 h-4" />}
              label="Total Points"
              value={data.points ?? 0}
              colorClass="bg-emerald-500/15"
              iconColor="text-emerald-400"
              accentGradient="from-emerald-400 to-teal-500"
              delay={0.05}
            />
            <LCStatsCard
              icon={<FiUser className="w-4 h-4" />}
              label="Level"
              value={data.level ?? 0}
              colorClass="bg-cyan-500/15"
              iconColor="text-cyan-400"
              accentGradient="from-cyan-400 to-blue-500"
              delay={0.12}
            />
            <LCStatsCard
              icon={<FiAward className="w-4 h-4" />}
              label="Badges"
              value={data.badgeCount ?? 0}
              colorClass="bg-purple-500/15"
              iconColor="text-purple-400"
              accentGradient="from-purple-400 to-indigo-500"
              delay={0.19}
            />
            <LCStatsCard
              icon={<FiStar className="w-4 h-4" />}
              label="Top Tier"
              value={tier?.label ?? "—"}
              colorClass="bg-amber-500/15"
              iconColor={tier?.color ?? "text-amber-400"}
              accentGradient="from-cyan-400 to-emerald-400"
              delay={0.26}
            />
          </div>

          {/* Domain Badges Showcase */}
          {data.badges.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-sm font-bold dark:text-white text-slate-900 flex items-center gap-2">
                  <FiAward className="w-4 h-4 text-emerald-400" />
                  Domain Badges
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono dark:bg-emerald-500/10 bg-emerald-50 text-emerald-400 border dark:border-emerald-500/20 border-emerald-200">
                    {data.badges.length}
                  </span>
                </h3>
              </div>

              <div className={`grid ${badgeGridCols} gap-4`}>
                {[...data.badges]
                  .sort((a, b) => b.stars - a.stars || b.points - a.points)
                  .map((badge, i) => (
                    <HRBadgeCard
                      key={badge.name}
                      name={badge.name}
                      stars={badge.stars}
                      points={badge.points}
                      index={i}
                    />
                  ))}
              </div>
            </div>
          )}

          {/* Animated Tier Progression Track */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="relative overflow-hidden dark:bg-slate-800/65 bg-white rounded-2xl p-5
                       border dark:border-slate-700/50 border-slate-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-widest dark:text-slate-400 text-slate-500">
                Badge Tier Progression
              </p>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Current Peak: {tier?.label} ({tier?.stars}★)
              </span>
            </div>

            <div className="relative grid grid-cols-5 gap-2 items-center">
              {/* Background track */}
              <div className="hidden sm:block absolute left-[10%] right-[10%] top-4 h-1 rounded-full dark:bg-slate-700/60 bg-slate-200 z-0" />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(((tier?.stars ?? 1) - 1) * 20, 0)}%` }}
                transition={{ duration: 0.9, delay: 0.4 }}
                className="hidden sm:block absolute left-[10%] top-4 h-1 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-cyan-400 z-0"
              />

              {TIERS.map((t) => {
                const reached = (tier?.stars ?? 0) >= t.stars;
                const isPeak = tier?.stars === t.stars;
                return (
                  <div key={t.label} className="relative z-10 flex flex-col items-center text-center gap-1.5">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center border text-xs font-mono font-bold transition-all
                                  ${isPeak
                                    ? `${t.dot} text-slate-950 border-white shadow-[0_0_16px_rgba(34,211,238,0.55)] scale-110`
                                    : reached
                                      ? `dark:bg-slate-800 bg-white ${t.color} ${t.ring}`
                                      : "dark:bg-slate-900 bg-slate-100 dark:text-slate-600 text-slate-400 dark:border-slate-700 border-slate-200"
                                  }`}
                    >
                      {t.stars}★
                    </div>
                    <span className={`text-[11px] font-semibold ${reached ? t.color : "dark:text-slate-500 text-slate-400"}`}>
                      {t.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

export default function HackerRankDashboard({ username = "adarshraj26", standalone = true }) {
  if (!standalone) return <HackerRankContent username={username} />;

  return (
    <SectionWrapper id="hackerrank">
      <SectionHeading
        label="Competitive Coding"
        title="HackerRank"
        highlight="Profile"
        subtitle={`Domain badges and scores for @${username} on HackerRank.`}
      />
      <HackerRankContent username={username} />
    </SectionWrapper>
  );
}

export { HackerRankContent };
