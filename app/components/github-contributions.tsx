"use client";

import { useEffect, useState } from "react";
import { IconGitHub } from "./icons";

const GITHUB_USERNAME = "sparkpzch";

interface ContributionDay {
  date: string;
  count: number;
  level: number; // 0-4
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

function getContributionColor(level: number, isDark: boolean): string {
  if (isDark) {
    const colors = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
    return colors[level] ?? colors[0];
  }
  const colors = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];
  return colors[level] ?? colors[0];
}

function ContributionGrid({ days }: { days: ContributionDay[] }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDark = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Group days into weeks (columns)
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  // Pad the first week so it starts on Sunday
  if (days.length > 0) {
    const firstDay = new Date(days[0].date).getDay();
    for (let i = 0; i < firstDay; i++) {
      currentWeek.push({ date: "", count: 0, level: -1 });
    }
  }

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const cellSize = 11;
  const cellGap = 2;
  const step = cellSize + cellGap;

  return (
    <div className="overflow-x-auto pb-2">
      <svg
        width={weeks.length * step + 2}
        height={7 * step + 2}
        className="block"
      >
        {weeks.map((week, wi) =>
          week.map((day, di) => {
            if (day.level === -1) return null;
            return (
              <rect
                key={`${wi}-${di}`}
                x={wi * step + 1}
                y={di * step + 1}
                width={cellSize}
                height={cellSize}
                rx={2}
                ry={2}
                fill={getContributionColor(day.level, isDark)}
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
      {/* Legend */}
      <div className="mt-2 flex items-center justify-end gap-1 text-xs text-muted">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className="inline-block h-2.75 w-2.75 rounded-sm"
            style={{ backgroundColor: getContributionColor(level, isDark) }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-border bg-card-bg px-4 py-3 hover-lift">
      <span className="text-2xl font-bold text-accent">{value}</span>
      <span className="mt-1 text-xs text-muted">{label}</span>
    </div>
  );
}

export function GitHubContributions() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchGitHub() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("API error");
        const json: GitHubData = await res.json();
        setData(json);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHub();
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-card-bg px-6 py-8 text-center text-muted">
        <IconGitHub size={32} className="mx-auto mb-3 opacity-40" />
        <p>Unable to load GitHub data</p>
      </div>
    );
  }

  if (loading || !data) {
    return (
      <div className="rounded-2xl border border-border bg-card-bg px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          <span className="text-muted">Loading GitHub data...</span>
        </div>
      </div>
    );
  }

  const memberSince = new Date(data.user.created_at).getFullYear().toString();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-normal tracking-tight">GitHub Activity</h3>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-foreground/5"
        >
          <IconGitHub size={16} />@{GITHUB_USERNAME}
        </a>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Total Repos" value={data.user.total_repos} />
        <StatCard label="Followers" value={data.user.followers} />
        <StatCard label="Following" value={data.user.following} />
        <StatCard label="Member Since" value={memberSince} />
      </div>

      {/* Contribution Graph */}
      <div className="rounded-2xl border border-border bg-card-bg px-4 py-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium">
            <span className="text-foreground">{data.contributions.total}</span>{" "}
            <span className="text-muted">contributions in the last year</span>
          </p>
        </div>
        <ContributionGrid days={data.contributions.days} />
      </div>
    </div>
  );
}
