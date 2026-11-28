import React from "react";
import { ShieldAlert } from "lucide-react";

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
    <header className="border-b border-border-hairline pb-6" data-testid="skills-header">
      <p className="font-micro text-ink-muted">COMPETENCY & ROLE BENCHMARKS</p>
      <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Skills & competency matrix
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            Compare your current proficiency with the expectations for your selected career path. Assess each competency to identify where preparation effort matters most.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted">
            <span>Target role: <strong className="font-semibold text-ink-secondary">{targetRole}</strong></span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalSkillsCount} competencies</span>
            {isFallback && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-ink-secondary">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  General placement foundation
                </span>
              </>
            )}
          </div>
        </div>
        <p className="shrink-0 text-xs text-ink-muted lg:text-right">
          Five-level self-assessment
          <span className="mt-1 block font-display text-lg font-semibold text-ink-primary">L1 — L5</span>
        </p>
      </div>
    </header>
  );
}
