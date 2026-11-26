import React from "react";
import { Flame, Award, Calendar, CheckCircle, Zap } from "lucide-react";
import { ConsistencyAnalytics } from "@/types";

interface ConsistencyHeatmapProps {
  consistency: ConsistencyAnalytics;
}

export function ConsistencyHeatmap({
  consistency,
}: ConsistencyHeatmapProps): React.JSX.Element {
  const { currentStreak, longestStreak, activeDays7, activeDays28, totalActiveDays, recentActivityDates } =
    consistency;

  const activeDatesSet = new Set(recentActivityDates);

  // Generate 28 daily blocks backwards from today
  const blocks: { dateStr: string; dayLabel: string; isActive: boolean }[] = [];
  const now = new Date();
  const dayMs = 24 * 60 * 60 * 1000;

  for (let i = 27; i >= 0; i--) {
    const d = new Date(now.getTime() - i * dayMs);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
    const dayLabel = d.toLocaleDateString(undefined, { weekday: "narrow" });
    blocks.push({
      dateStr,
      dayLabel,
      isActive: activeDatesSet.has(dateStr),
    });
  }

  return (
    <div
      data-testid="consistency-analytics"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-text-darkest">
              Consistency Analytics
            </h2>
            <span className="rounded-full bg-accent-muted px-2 py-0.5 text-[11px] font-semibold text-accent">
              Routine Engine
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-0.5">
            Logs verified preparation actions (roadmap nodes, tasks completed, skill assessments).
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Current Streak */}
        <div className="p-4 rounded-2xl border border-border bg-surface-secondary/40">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-text-muted">Current Streak</span>
            <Flame className={`h-4 w-4 ${currentStreak > 0 ? "text-accent" : "text-text-muted"}`} />
          </div>
          <div className="text-3xl font-black text-text-darkest mt-2">
            {currentStreak}{" "}
            <span className="text-xs font-semibold text-text-muted">days</span>
          </div>
          <div className="text-[10px] text-text-muted mt-1">
            {currentStreak > 0 ? "Active streak ongoing" : "Complete action to restart"}
          </div>
        </div>

        {/* Longest Streak */}
        <div className="p-4 rounded-2xl border border-border bg-surface-secondary/40">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-text-muted">Longest Streak</span>
            <Award className="h-4 w-4 text-warning" />
          </div>
          <div className="text-3xl font-black text-text-darkest mt-2">
            {longestStreak}{" "}
            <span className="text-xs font-semibold text-text-muted">days</span>
          </div>
          <div className="text-[10px] text-text-muted mt-1">All-time record</div>
        </div>

        {/* Active Days (7 Days) */}
        <div className="p-4 rounded-2xl border border-border bg-surface-secondary/40">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-text-muted">Active (Last 7d)</span>
            <Zap className="h-4 w-4 text-accent" />
          </div>
          <div className="text-3xl font-black text-text-darkest mt-2">
            {activeDays7}{" "}
            <span className="text-xs font-semibold text-text-muted">/ 7</span>
          </div>
          <div className="text-[10px] text-text-muted mt-1">
            {Math.round((activeDays7 / 7) * 100)}% weekly cadence
          </div>
        </div>

        {/* Active Days (28 Days) */}
        <div className="p-4 rounded-2xl border border-border bg-surface-secondary/40">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-text-muted">Active (Last 28d)</span>
            <Calendar className="h-4 w-4 text-info" />
          </div>
          <div className="text-3xl font-black text-text-darkest mt-2">
            {activeDays28}{" "}
            <span className="text-xs font-semibold text-text-muted">/ 28</span>
          </div>
          <div className="text-[10px] text-text-muted mt-1">
            {totalActiveDays} total active days logged
          </div>
        </div>
      </div>

      {/* 28-Day Activity Mini-Grid */}
      <div className="p-4 rounded-2xl border border-border bg-surface-secondary/20 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-text-secondary">
          <span>Last 28 Days Preparation Cadence</span>
          <div className="flex items-center gap-2 text-[10px] text-text-muted">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-border" /> Inactive
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-accent" /> Active Action
          </div>
        </div>

        <div className="grid grid-cols-7 sm:grid-cols-14 md:grid-cols-28 gap-1.5 pt-1">
          {blocks.map((b) => (
            <div
              key={b.dateStr}
              title={`${b.dateStr}: ${b.isActive ? "Active Preparation Logged" : "No activity"}`}
              className={`h-7 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all ${
                b.isActive
                  ? "bg-accent text-surface shadow-2xs hover:brightness-110"
                  : "bg-surface border border-border text-text-muted hover:border-text-muted"
              }`}
            >
              {b.dayLabel}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
