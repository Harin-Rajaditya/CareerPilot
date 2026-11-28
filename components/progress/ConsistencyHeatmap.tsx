import React from "react";
import { Flame, Award, Calendar, Zap, CheckCircle2 } from "lucide-react";
import { ConsistencyAnalytics } from "@/types";

interface ConsistencyHeatmapProps {
  consistency: ConsistencyAnalytics;
}

export function ConsistencyHeatmap({ consistency }: ConsistencyHeatmapProps): React.JSX.Element {
  const metrics = [
    { label: "Current streak", value: consistency.currentStreak, suffix: consistency.currentStreak === 1 ? "day" : "days", detail: "Ending today or yesterday", Icon: Flame, tone: "text-accent-terracotta" },
    { label: "Longest streak", value: consistency.longestStreak, suffix: consistency.longestStreak === 1 ? "day" : "days", detail: "All-time record", Icon: Award, tone: "text-accent-sage" },
    { label: "Active days · 7d", value: consistency.activeDays7, suffix: "/ 7", detail: "Recent weekly cadence", Icon: Zap, tone: "text-accent-steel" },
    { label: "Active days · 28d", value: consistency.activeDays28, suffix: "/ 28", detail: `${consistency.totalActiveDays} total active ${consistency.totalActiveDays === 1 ? "day" : "days"}`, Icon: Calendar, tone: "text-ink-secondary" },
  ];

  const recentDates = consistency.recentActivityDates || [];

  return (
    <section data-testid="consistency-analytics" className="space-y-4 border-y border-border-hairline bg-surface py-5">
      <div className="px-4 sm:px-5">
        <p className="font-micro text-ink-muted">MEANINGFUL PREPARATION ACTIVITY</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Consistency and routine</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
          Activity days are derived from roadmap starts/completions, task starts/completions and skill assessments. Other page views do not extend a streak.
        </p>
      </div>

      <div className="grid grid-cols-2 divide-x divide-y divide-border-hairline border-y border-border-hairline sm:grid-cols-4 sm:divide-y-0">
        {metrics.map(({ label, value, suffix, detail, Icon, tone }, index) => (
          <div key={label} className={"min-w-0 py-3 " + (index % 2 === 0 ? "pl-4 pr-3" : "px-3") + (index >= 2 ? " sm:px-4" : "")}>
            <div className="flex items-center gap-1.5">
              <Icon className={"h-3.5 w-3.5 shrink-0 " + tone} aria-hidden="true"/>
              <p className="font-micro text-ink-muted">{label}</p>
            </div>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink-primary">
              {value}<span className="ml-1 text-xs font-medium text-ink-muted">{suffix}</span>
            </p>
            <p className="mt-0.5 text-[10px] leading-relaxed text-ink-muted">{detail}</p>
          </div>
        ))}
      </div>

      <div className="px-4 sm:px-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border-hairline pb-2">
          <div>
            <h3 className="text-xs font-semibold text-ink-primary">Recent active dates</h3>
            <p className="mt-0.5 text-[11px] text-ink-muted">Most recent dates with at least one meaningful action</p>
          </div>
          <span className="text-[10px] tabular-nums text-ink-muted">
            {recentDates.length} {recentDates.length === 1 ? "date" : "dates"} returned
          </span>
        </div>

        {recentDates.length === 0 ? (
          <p className="py-5 text-xs text-ink-muted">No meaningful preparation activity has been recorded yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2 pt-3" data-testid="recent-active-dates">
            {recentDates.map((date) => {
              const parsed = new Date(date + "T12:00:00");
              const label = parsed.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
              return (
                <span key={date} title={date} className="inline-flex items-center gap-1.5 border border-accent-sage/30 bg-accent-sage-subtle px-2.5 py-1.5 text-[11px] font-medium text-accent-sage">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true"/>
                  {label}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
