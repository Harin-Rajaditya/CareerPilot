import React from "react";
import { CheckCircle2, Clock, AlertTriangle, Flame, Calendar, Target } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TaskStatistics } from "@/types";
import { formatEstimatedMinutes } from "@/lib/tasks";

interface TaskStatsProps {
  stats: TaskStatistics;
}

export function TaskStats({ stats }: TaskStatsProps): React.JSX.Element {
  const completionPercentage =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* 1. Overall Task Progress card */}
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-2xs md:col-span-2 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5 text-accent" />
              Preparation Progress
            </span>
            <span className="text-base font-bold text-accent">
              {completionPercentage}%
            </span>
          </div>

          <ProgressBar
            value={completionPercentage}
            size="md"
            color="accent"
          />

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-text-secondary">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span>
                <strong className="text-text-primary font-semibold">
                  {stats.completed}
                </strong>{" "}
                of {stats.total} tasks completed
              </span>
            </div>
            <span className="text-border">•</span>
            <div>
              <span>
                <strong className="text-text-primary font-semibold">
                  {stats.remaining}
                </strong>{" "}
                remaining
              </span>
            </div>
            {stats.totalEstimatedMinutes > 0 && (
              <>
                <span className="text-border">•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-info" />
                  <span>
                    {formatEstimatedMinutes(stats.completedMinutes)} /{" "}
                    {formatEstimatedMinutes(stats.totalEstimatedMinutes)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {stats.todayTotal > 0 && (
          <div className="mt-4 pt-3 border-t border-border-light flex items-center justify-between text-xs">
            <span className="text-text-muted flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-accent" />
              Today's Execution Target:
            </span>
            <span className="font-semibold text-text-primary">
              {stats.todayCompleted} of {stats.todayTotal} done ({stats.todayPercentage}%)
            </span>
          </div>
        )}
      </div>

      {/* 2. High Priority Focus */}
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            High Priority
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-danger-lightest text-danger">
            <Flame className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-text-darkest">
            {stats.highPriority}
          </div>
          <p className="mt-1 text-xs text-text-secondary leading-normal">
            Critical tasks requiring immediate focus today.
          </p>
        </div>
      </div>

      {/* 3. Overdue / Due Alert */}
      <div
        className={`rounded-2xl border p-5 shadow-2xs flex flex-col justify-between transition-colors ${
          stats.overdue > 0
            ? "border-warning/40 bg-warning-lightest/20"
            : "border-border bg-surface"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Overdue
          </span>
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-lg ${
              stats.overdue > 0
                ? "bg-warning-lightest text-warning-foreground"
                : "bg-surface-secondary text-text-muted"
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div
            className={`text-2xl font-bold ${
              stats.overdue > 0 ? "text-warning-foreground" : "text-text-darkest"
            }`}
          >
            {stats.overdue}
          </div>
          <p className="mt-1 text-xs text-text-secondary leading-normal">
            {stats.overdue > 0
              ? "Overdue milestones needing catch-up action."
              : "All preparation deadlines are on schedule."}
          </p>
        </div>
      </div>
    </div>
  );
}
