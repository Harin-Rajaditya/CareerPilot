"use client";

import React, { useState } from "react";
import { TrendingUp, TrendingDown, Minus, CalendarClock } from "lucide-react";
import { ProgressSnapshot } from "@/types";
import { calculateProgressTrend } from "@/lib/progress";

interface ProgressTrendProps {
  snapshots: ProgressSnapshot[];
  currentScore: number;
}

export function ProgressTrend({ snapshots, currentScore }: ProgressTrendProps): React.JSX.Element {
  const [selectedRange, setSelectedRange] = useState<7 | 30 | 90 | "all">(7);
  const trend = calculateProgressTrend(snapshots, currentScore, selectedRange);
  const trendSnapshots = trend.snapshots;
  const hasBaseline = trendSnapshots.length > 1;

  const ranges = [
    { label: "7 days", value: 7 as const },
    { label: "30 days", value: 30 as const },
    { label: "90 days", value: 90 as const },
    { label: "All time", value: "all" as const },
  ];

  const changeTone = !hasBaseline
    ? "text-ink-muted"
    : trend.change > 0
      ? "text-accent-sage"
      : trend.change < 0
        ? "text-accent-terracotta"
        : "text-ink-secondary";
  const ChangeIcon = !hasBaseline ? Minus : trend.change > 0 ? TrendingUp : trend.change < 0 ? TrendingDown : Minus;
  const changeLabel = hasBaseline
    ? (trend.change > 0 ? "+" : "") + trend.change + "%"
    : "—";

  return (
    <section data-testid="progress-trend" className="space-y-4 border-y border-border-hairline bg-surface py-5">
      <div className="flex flex-col gap-3 border-b border-border-hairline px-4 pb-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
        <div>
          <p className="font-micro text-ink-muted">DAILY SNAPSHOTS</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Progress over time</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Historical Preparation Progress snapshots are retained separately from Placement Readiness and updated at most once per local day.
          </p>
        </div>
        <div className="flex shrink-0 gap-4 text-xs">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">Period change</p>
            <p className={"mt-1 flex items-center gap-1 font-display text-lg font-semibold tabular-nums " + changeTone}>
              <ChangeIcon className="h-4 w-4" aria-hidden="true"/>
              {changeLabel}
            </p>
          </div>
          <div className="border-l border-border-hairline pl-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">Direction</p>
            <p className="mt-1 text-sm font-semibold capitalize text-ink-primary">
              {hasBaseline ? trend.direction : "Awaiting baseline"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true"/>
          {trendSnapshots.length} saved snapshot{trendSnapshots.length === 1 ? "" : "s"} in this period
        </div>
        <div className="flex min-w-0 gap-4 overflow-x-auto overflow-y-hidden border-b border-border-hairline" role="group" aria-label="Progress trend period">
          {ranges.map((range) => {
            const active = selectedRange === range.value;
            return (
              <button
                key={range.label}
                type="button"
                onClick={() => setSelectedRange(range.value)}
                aria-pressed={active}
                className={"-mb-px min-h-9 shrink-0 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary " + (active
                  ? "border-ink-primary text-ink-primary"
                  : "border-transparent text-ink-muted hover:text-ink-primary")}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-y divide-border-hairline border-y border-border-hairline px-4 sm:grid-cols-4 sm:divide-y-0 sm:px-0">
        <div className="py-3 pr-3 sm:px-4">
          <p className="font-micro text-ink-muted">CURRENT</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink-primary">{currentScore}%</p>
        </div>
        <div className="py-3 pl-3 sm:px-4">
          <p className="font-micro text-ink-muted">PERIOD BASELINE</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink-primary">
            {!hasBaseline || trend.previousProgress === null ? "—" : trend.previousProgress + "%"}
          </p>
        </div>
        <div className="py-3 pr-3 sm:px-4">
          <p className="font-micro text-ink-muted">PERIOD CHANGE</p>
          <p className={"mt-1 font-display text-2xl font-semibold tabular-nums " + changeTone}>{changeLabel}</p>
        </div>
        <div className="py-3 pl-3 sm:px-4">
          <p className="font-micro text-ink-muted">SELECTED WINDOW</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink-primary">{selectedRange === "all" ? "All" : selectedRange}</p>
          <p className="text-[10px] text-ink-muted">days selected</p>
        </div>
      </div>

      {trendSnapshots.length === 0 ? (
        <div className="mx-4 border-y border-dashed border-border-hairline px-4 py-8 text-center sm:mx-5">
          <p className="text-sm font-semibold text-ink-primary">History is just getting started</p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-ink-secondary">
            Daily snapshots appear here once the selected window contains qualifying preparation history. A meaningful change comparison requires at least two saved dates.
          </p>
        </div>
      ) : (
        <div className="space-y-3 px-4 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-micro text-ink-muted">SAVED DAILY SCORES</h3>
            <span className="text-[10px] text-ink-muted">Scale 0–100</span>
          </div>
          <div className="flex h-48 min-w-0 items-end gap-2 overflow-x-auto border-y border-border-hairline bg-surface-subtle/40 px-3 py-3 sm:gap-3">
            {trendSnapshots.map((snapshot) => {
              const height = Math.max(2, Math.min(100, snapshot.score));
              const dateLabel = new Date(snapshot.date + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
              return (
                <div key={snapshot.id || snapshot.date} className="group flex h-full min-w-[38px] max-w-[72px] flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[10px] font-semibold tabular-nums text-ink-secondary">{snapshot.score}%</span>
                  <div className="flex h-full w-full items-end">
                    <div
                      className="w-full rounded-t-sm bg-accent-steel transition-[height] group-hover:bg-ink-primary"
                      style={{ height: height + "%" }}
                      title={dateLabel + ": " + snapshot.score + "% · " + snapshot.band}
                    />
                  </div>
                  <span className="whitespace-nowrap text-[10px] text-ink-muted">{dateLabel}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
