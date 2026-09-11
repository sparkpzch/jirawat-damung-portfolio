"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "motion/react";
import { IconGitHub } from "./icons";
import { useLanguage } from "./language-context";

// ── Constants ──────────────────────────────────────────────────────────────────

const GITHUB_USERNAME = "sparkpzch";

const CONTRIBUTION_COLORS = {
  light: ["#e3edff", "#a5c8ff", "#5b9bf5", "#2563eb", "#1e3a8a"],
  dark: ["#0b1a2c", "#0f4c4a", "#14857a", "#2dd4bf", "#99f6e4"],
} as const;

const CELL_SIZE = 11;
const CELL_GAP = 2;
const CELL_STEP = CELL_SIZE + CELL_GAP;

const LEVELS = [0, 1, 2, 3, 4] as const;

// ── Types ──────────────────────────────────────────────────────────────────────

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GitHubData {
  user: {
    public_repos: number;
    private_repos: number;
    total_repos: number;
    followers: number;
    following: number;
    created_at: string;
  };
  contributions: {
    total: number;
    days: ContributionDay[];
  };
}

interface StatCardProps {
  label: string;
  value: string | number;
  index: number;
}

// ── Hooks ──────────────────────────────────────────────────────────────────────

function useIsDarkMode() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const check = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    check();

    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

function useGitHubData() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("API error");
        const json: GitHubData = await res.json();
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function getColor(level: number, isDark: boolean) {
  const palette = isDark ? CONTRIBUTION_COLORS.dark : CONTRIBUTION_COLORS.light;
  return palette[level] ?? palette[0];
}

function buildWeeks(days: ContributionDay[]) {
  const weeks: ContributionDay[][] = [];
  let week: ContributionDay[] = [];

  if (days.length > 0) {
    const padCount = new Date(days[0].date).getDay();
    for (let i = 0; i < padCount; i++) {
      week.push({ date: "", count: 0, level: -1 });
    }
  }

  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length > 0) weeks.push(week);
  return weeks;
}

// ── Animation Variants ─────────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

// ── Components ─────────────────────────────────────────────────────────────────

function ContributionGrid({
  days,
  t,
}: {
  days: ContributionDay[];
  t: (key: string) => string;
}) {
  const isDark = useIsDarkMode();
  const weeks = useMemo(() => buildWeeks(days), [days]);

  return (
    <div className="overflow-x-auto pb-2">
      <svg
        width={weeks.length * CELL_STEP + 2}
        height={7 * CELL_STEP + 2}
        className="block"
      >
        {weeks.map((week, wi) =>
          week.map((day, di) => {
            if (day.level === -1) return null;
            return (
              <rect
                key={`${wi}-${di}`}
                x={wi * CELL_STEP + 1}
                y={di * CELL_STEP + 1}
                width={CELL_SIZE}
                height={CELL_SIZE}
                rx={2}
                ry={2}
                fill={getColor(day.level, isDark)}
              >
                <title>
                  {day.date}: {day.count} contribution
                  {day.count !== 1 ? "s" : ""}
                </title>
              </rect>
            );
          }),
        )}
      </svg>

      <div className="mt-2 flex items-center justify-end gap-1 text-xs text-muted">
        <span>{t("github.less")}</span>
        {LEVELS.map((level) => (
          <span
            key={level}
            className="inline-block h-2.75 w-2.75 rounded-sm"
            style={{ backgroundColor: getColor(level, isDark) }}
          />
        ))}
        <span>{t("github.more")}</span>
      </div>
    </div>
  );
}

function StatCard({ label, value, index }: StatCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="flex flex-col items-center rounded-xl border border-border bg-card-bg px-4 py-3"
    >
      <span className="text-2xl font-bold text-accent">{value}</span>
      <span className="mt-1 text-xs text-muted">{label}</span>
    </motion.div>
  );
}

function ErrorState({ t }: { t: (key: string) => string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl border border-border bg-card-bg px-6 py-8 text-center text-muted"
    >
      <IconGitHub size={32} className="mx-auto mb-3 opacity-40" />
      <p>{t("github.error")}</p>
    </motion.div>
  );
}

function LoadingState({ t }: { t: (key: string) => string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl border border-border bg-card-bg px-6 py-8"
    >
      <div className="flex items-center gap-3">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <span className="text-muted">{t("github.loading")}</span>
      </div>
    </motion.div>
  );
}

// ── Main Export ─────────────────────────────────────────────────────────────────

export function GitHubContributions() {
  const { data, loading, error } = useGitHubData();
  const { t } = useLanguage();

  if (error) return <ErrorState t={t} />;
  if (loading || !data) return <LoadingState t={t} />;

  const memberSince = new Date(data.user.created_at).getFullYear().toString();

  const stats = [
    { label: t("github.totalRepos"), value: data.user.total_repos },
    { label: t("github.followers"), value: data.user.followers },
    { label: t("github.following"), value: data.user.following },
    { label: t("github.memberSince"), value: memberSince },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={staggerContainer}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <h3 className="text-2xl font-normal tracking-tight">
          {t("github.heading")}
        </h3>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-foreground/5"
        >
          <IconGitHub size={16} />@{GITHUB_USERNAME}
        </a>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={staggerContainer}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <StatCard key={stat.label} index={i} {...stat} />
        ))}
      </motion.div>

      {/* Contribution Graph */}
      <motion.div
        variants={fadeInUp}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-border bg-card-bg px-4 py-4"
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium">
            <span className="text-foreground">{data.contributions.total}</span>{" "}
            <span className="text-muted">{t("github.contributions")}</span>
          </p>
        </div>
        <ContributionGrid days={data.contributions.days} t={t} />
      </motion.div>
    </motion.div>
  );
}
