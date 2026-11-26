import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Clock,
  ChevronRight,
} from "lucide-react";
import { ProgressSnapshot, ProgressTrend as ProgressTrendType } from "@/types";
import { calculateProgressTrend } from "@/lib/progress";

interface ProgressTrendProps {
  snapshots: ProgressSnapshot[];
  currentScore: number;
}

export function ProgressTrend({
  snapshots,
  currentScore,
}: ProgressTrendProps): React.JSX.Element {
  const [selectedRange, setSelectedRange] = useState<7 | 30 | 90 | "all">(7);

  const trend = calculateProgressTrend(snapshots, currentScore, selectedRange);
  const trendSnaps = trend.snapshots;

  const maxScore = 100;

  return (
    <div
      data-testid="progress-trend"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-text-darkest">
              Historical Progress Trend
            </h2>
            <span className="rounded-full bg-accent-muted px-2 py-0.5 text-[11px] font-semibold text-accent">
              Historical Snapshots
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-0.5">
            Tracks chronological preparation velocity snapshots logged per calendar day.
          </p>
        </div>

        {/* Range Selector */}
        <div className="flex items-center rounded-xl bg-surface-secondary p-1 border border-border self-start sm:self-auto">
          {(
            [
              { label: "7 Days", value: 7 },
              { label: "30 Days", value: 30 },
              { label: "90 Days", value: 90 },
              { label: "All Time", value: "all" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.label}
              onClick={() => setSelectedRange(opt.value)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                selectedRange === opt.value
                  ? "bg-surface text-accent shadow-xs"
                  : "text-text-muted hover:text-text-darkest"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-surface-secondary/40 border border-border-light">
          <div className="text-[11px] text-text-muted">Current Progress</div>
          <div className="text-2xl font-black text-text-darkest mt-1">
            {currentScore}%
          </div>
          <div className="text-[10px] text-text-muted mt-0.5">Active session</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-surface-secondary/40 border border-border-light">
          <div className="text-[11px] text-text-muted">Period Baseline</div>
          <div className="text-2xl font-black text-text-darkest mt-1">
            {trend.previousProgress !== null ? `${trend.previousProgress}%` : "—"}
          </div>
          <div className="text-[10px] text-text-muted mt-0.5">Start of window</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-surface-secondary/40 border border-border-light">
          <div className="text-[11px] text-text-muted">Period Change</div>
          <div
            className={`flex items-center gap-1 text-2xl font-black mt-1 ${
              trend.change > 0
                ? "text-success"
                : trend.change < 0
                ? "text-error"
                : "text-text-secondary"
            }`}
          >
            {trend.change > 0 && <TrendingUp className="h-5 w-5" />}
            {trend.change < 0 && <TrendingDown className="h-5 w-5" />}
            {trend.change === 0 && <Minus className="h-5 w-5" />}
            <span>
              {trend.change > 0 ? `+${trend.change}%` : `${trend.change}%`}
            </span>
          </div>
          <div className="text-[10px] text-text-muted mt-0.5">Net momentum</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-surface-secondary/40 border border-border-light">
          <div className="text-[11px] text-text-muted">Trend Direction</div>
          <div className="text-base font-bold text-text-darkest mt-2 capitalize">
            {trend.direction}
          </div>
          <div className="text-[10px] text-text-muted mt-0.5">
            {trend.direction === "improving"
              ? "Accelerating velocity"
              : trend.direction === "declining"
              ? "Slowing down"
              : "Steady cadence"}
          </div>
        </div>
      </div>

      {/* Snapshot Bar Chart Representation */}
      {trendSnaps.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 rounded-2xl border border-dashed border-border text-center">
          <Calendar className="h-8 w-8 text-text-muted mb-2" />
          <h4 className="text-sm font-bold text-text-darkest">
            First Progress Snapshot Recorded Today
          </h4>
          <p className="text-xs text-text-secondary max-w-sm mt-1">
            Historical snapshots are captured daily as you advance roadmap milestones and complete tasks.
          </p>
        </div>
      ) : (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between text-xs font-semibold text-text-secondary">
            <span>Daily Progress Trendline</span>
            <span className="text-[11px] text-text-muted">
              {trendSnaps.length} logged snapshot{trendSnaps.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="h-44 w-full flex items-end gap-2 sm:gap-3 p-4 rounded-2xl bg-surface-secondary/30 border border-border-light overflow-x-auto">
            {trendSnaps.map((snap) => {
              const heightPercent = Math.max(10, Math.min(100, Math.round((snap.score / maxScore) * 100)));
              const shortDate = snap.date.slice(5); // MM-DD

              return (
                <div
                  key={snap.id || snap.date}
                  className="flex-1 min-w-[36px] max-w-[64px] flex flex-col items-center gap-1.5 h-full justify-end group"
                >
                  <span className="text-[10px] font-bold text-text-darkest opacity-0 group-hover:opacity-100 transition-opacity">
                    {snap.score}%
                  </span>

                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full rounded-t-lg bg-accent/80 hover:bg-accent transition-all duration-300 relative"
                    title={`${snap.date}: ${snap.score}% progress (${snap.band})`}
                  />

                  <span className="text-[10px] font-medium text-text-muted whitespace-nowrap">
                    {shortDate}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
