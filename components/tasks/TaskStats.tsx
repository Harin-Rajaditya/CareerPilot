import React from "react";
import { CheckCircle2, Clock, AlertTriangle, Flame } from "lucide-react";
import type { TaskStatistics } from "@/types";
import { formatEstimatedMinutes } from "@/lib/tasks";

interface TaskStatsProps {
  stats: TaskStatistics;
}

export function TaskStats({ stats }: TaskStatsProps): React.JSX.Element {
  const percentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const metrics = [
    { label: "Total", value: stats.total, tone: "text-ink-primary" },
    { label: "Completed", value: stats.completed, tone: "text-accent-sage" },
    { label: "In progress", value: stats.inProgress, tone: "text-accent-steel" },
    { label: "High priority", value: stats.highPriority, tone: "text-accent-terracotta" },
    { label: "Overdue", value: stats.overdue, tone: stats.overdue > 0 ? "text-accent-terracotta" : "text-ink-primary" },
  ];

  return (
    <section className="rounded-lg border border-border-hairline bg-surface p-4 sm:p-5" aria-label="Task execution summary" data-testid="task-statistics">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-micro text-ink-muted">EXECUTION SUMMARY</p>
          <p className="mt-1 text-sm text-ink-secondary">
            <strong className="font-semibold tabular-nums text-ink-primary">{stats.completed}</strong> of{" "}
            <strong className="font-semibold tabular-nums text-ink-primary">{stats.total}</strong> tasks completed
          </p>
        </div>
        <div className="text-right">
          <span className="font-display text-2xl font-semibold tabular-nums tracking-[-0.03em] text-ink-primary">
            {percentage}%
          </span>
          {stats.totalEstimatedMinutes > 0 && (
            <p className="mt-0.5 text-[11px] text-ink-muted">
              {formatEstimatedMinutes(stats.completedMinutes)} of {formatEstimatedMinutes(stats.totalEstimatedMinutes)} estimated
            </p>
          )}
        </div>
      </div>

      <div
        className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-surface-subtle"
        role="progressbar"
        aria-label="Task completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >
        <div className="h-full rounded-full bg-accent-sage transition-[width]" style={{ width: percentage + "%" }} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-0 sm:divide-x sm:divide-border-hairline sm:border-y sm:border-border-hairline">
        {metrics.map((metric, index) => {
          const icon = index === 1
            ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            : index === 2
              ? <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              : index === 3
                ? <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                : index === 4
                  ? <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  : null;

          return (
            <div
              key={metric.label}
              className={
                "min-w-0 rounded-md bg-surface-subtle/50 p-2.5 sm:rounded-none sm:bg-transparent sm:py-3 sm:px-3 " +
                (index === 4 ? "col-span-2 sm:col-span-1" : "")
              }
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{metric.label}</p>
              <p className={"mt-1 flex items-center gap-1.5 font-display text-xl font-semibold tabular-nums " + metric.tone}>
                {icon}{metric.value}
              </p>
            </div>
          );
        })}
      </div>

      {stats.todayTotal > 0 && (
        <p className="mt-3.5 border-t border-border-hairline/60 pt-3 text-xs text-ink-secondary">
          Today: <strong className="font-semibold tabular-nums text-ink-primary">{stats.todayCompleted} of {stats.todayTotal}</strong> due tasks completed ({stats.todayPercentage}%).
        </p>
      )}
    </section>
  );
}
