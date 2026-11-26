import React from "react";
import { CheckCircle2, TrendingUp, AlertTriangle, AlertOctagon, BarChart3, Target } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SkillStatistics } from "@/types";
import { getSkillLevelName } from "@/lib/skills";

interface SkillStatsProps {
  stats: SkillStatistics;
}

export function SkillStats({ stats }: SkillStatsProps): React.JSX.Element {
  const roundedLevel = Math.min(5, Math.max(1, Math.round(stats.averageLevel || 2))) as 1 | 2 | 3 | 4 | 5;
  const levelLabel = getSkillLevelName(roundedLevel);

  return (
    <div data-testid="skill-stats" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
      {/* 1. Overall Skill Proficiency */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-2xs sm:col-span-2 lg:col-span-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5 text-accent" />
              Proficiency
            </span>
            <span className="text-sm font-bold text-accent">
              {stats.averagePercentage}%
            </span>
          </div>

          <ProgressBar
            value={stats.averagePercentage}
            size="sm"
            color="accent"
          />

          <div className="mt-2.5 text-xs text-text-secondary leading-tight">
            Level {roundedLevel} <span className="font-semibold text-text-primary">({levelLabel})</span>
            <div className="text-[11px] text-text-muted mt-0.5">{stats.total} competencies</div>
          </div>
        </div>
      </div>

      {/* 2. Strong Skills Card */}
      <div className="rounded-2xl border border-success/30 bg-success-lightest/40 p-4 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-success flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
            Strong
          </span>
          <span className="text-2xl font-black text-success">
            {stats.strong}
          </span>
        </div>
        <p className="mt-2 text-xs text-text-secondary leading-snug">
          Benchmark met or exceeded (Gap 0).
        </p>
      </div>

      {/* 3. On Track Card */}
      <div className="rounded-2xl border border-info/30 bg-info-lightest/40 p-4 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-info flex items-center gap-1">
            <TrendingUp className="h-3.5 w-3.5 text-info" />
            On Track
          </span>
          <span className="text-2xl font-black text-info">
            {stats.onTrack}
          </span>
        </div>
        <p className="mt-2 text-xs text-text-secondary leading-snug">
          Advancing steadily (Gap 1 level).
        </p>
      </div>

      {/* 4. Needs Improvement Card */}
      <div className="rounded-2xl border border-warning/30 bg-warning-lightest/40 p-4 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-warning-foreground flex items-center gap-1">
            <AlertTriangle className="h-3.5 w-3.5 text-warning" />
            Needs Improvement
          </span>
          <span className="text-2xl font-black text-warning-foreground">
            {stats.needsImprovement}
          </span>
        </div>
        <p className="mt-2 text-xs text-text-secondary leading-snug">
          Moderate gap (Gap 2 levels).
        </p>
      </div>

      {/* 5. Critical Gaps Card */}
      <div className="rounded-2xl border border-danger/30 bg-danger-lightest/40 p-4 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-danger flex items-center gap-1">
            <AlertOctagon className="h-3.5 w-3.5 text-danger" />
            Critical Gaps
          </span>
          <span className="text-2xl font-black text-danger">
            {stats.criticalGaps}
          </span>
        </div>
        <p className="mt-2 text-xs text-text-secondary leading-snug">
          Priority targets (Gap 3+ levels).
        </p>
      </div>
    </div>
  );
}
