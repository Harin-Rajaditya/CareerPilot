"use client";

import React from "react";
import { Award, CheckCircle2, Lock, Flame, PieChart, Sparkles } from "lucide-react";

interface AchievementStatsProps {
  totalCount: number;
  earnedCount: number;
  remainingCount: number;
  completionPercentage: number;
}

export function AchievementStats({
  totalCount,
  earnedCount,
  remainingCount,
  completionPercentage,
}: AchievementStatsProps): React.JSX.Element {
  return (
    <div
      data-testid="achievement-stats"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {/* 1. Total Recognitions */}
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-text-secondary">Catalog Milestones</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-secondary text-text-muted">
            <Award className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span data-testid="stat-total" className="text-2xl font-black text-text-darkest">
            {totalCount}
          </span>
          <span className="text-xs font-medium text-text-muted">total</span>
        </div>
        <p className="mt-1 text-[11px] text-text-muted">6 curriculum milestone domains</p>
      </div>

      {/* 2. Earned */}
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-text-secondary">Earned Milestones</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-lightest text-success">
            <CheckCircle2 className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span data-testid="stat-earned" className="text-2xl font-black text-success">
            {earnedCount}
          </span>
          <span className="text-xs font-medium text-text-muted">unlocked</span>
        </div>
        <p className="mt-1 text-[11px] text-text-muted">Permanently retained</p>
      </div>

      {/* 3. Remaining */}
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-text-secondary">Remaining to Unlock</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-secondary text-text-muted">
            <Lock className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span data-testid="stat-remaining" className="text-2xl font-black text-text-darkest">
            {remainingCount}
          </span>
          <span className="text-xs font-medium text-text-muted">locked</span>
        </div>
        <p className="mt-1 text-[11px] text-text-muted">In progress toward mastery</p>
      </div>

      {/* 4. Completion Rate */}
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-text-secondary">Attainment Rate</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-muted text-accent">
            <PieChart className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span data-testid="stat-percentage" className="text-2xl font-black text-accent">
            {completionPercentage}%
          </span>
          <span className="text-xs font-medium text-text-muted">achieved</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border-light">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${Math.min(100, completionPercentage)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
