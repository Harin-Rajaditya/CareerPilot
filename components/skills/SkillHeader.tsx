import React from "react";
import { Sparkles, Compass, ShieldAlert } from "lucide-react";

interface SkillHeaderProps {
  targetRole: string;
  isFallback?: boolean;
  totalSkillsCount: number;
}

export function SkillHeader({
  targetRole,
  isFallback,
  totalSkillsCount,
}: SkillHeaderProps): React.JSX.Element {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Skill Intelligence</span>
          </span>
          <span
            data-testid="target-role-badge"
            className="inline-flex items-center rounded-full bg-surface-secondary border border-border px-2.5 py-0.5 text-xs font-medium text-text-secondary"
          >
            {targetRole}
          </span>
          {isFallback && (
            <span
              data-testid="fallback-track-badge"
              className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-[11px] font-medium text-warning-foreground"
            >
              <ShieldAlert className="h-3 w-3" />
              <span>Placement Foundation Track</span>
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-darkest sm:text-3xl">
          Skill Gap Analysis & Tracking
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Monitor your mastery across {totalSkillsCount} placement-critical competencies, evaluate self-assessed proficiency against industry benchmarks, and target preparation where gaps are widest.
        </p>
      </div>
    </div>
  );
}
