import React from "react";
import { AlertCircle, UserCheck, ArrowRight, ShieldAlert, Sparkles } from "lucide-react";
import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ReadinessEmptyStateProps {
  reason: "no-profile" | "insufficient-coverage";
  coverage?: number;
}

export function ReadinessEmptyState({
  reason,
  coverage = 0,
}: ReadinessEmptyStateProps): React.JSX.Element {
  if (reason === "no-profile") {
    return (
      <div
        data-testid="readiness-no-profile"
        className="rounded-3xl border border-border bg-surface p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs space-y-5"
      >
        <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-accent-muted text-accent">
          <UserCheck className="h-7 w-7" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-text-darkest">
            Profile & Career Goal Required
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            CareerPilot evaluates placement readiness specifically against industry benchmarks for your target career role. Please complete your profile to enable personalized readiness calculations.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-accent-hover transition-colors"
          >
            <span>Complete Onboarding Profile</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="readiness-insufficient-coverage"
      className="rounded-3xl border border-warning/30 bg-surface p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs space-y-6"
    >
      <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-warning-lightest text-warning">
        <ShieldAlert className="h-7 w-7" />
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-3 py-1 text-xs font-bold text-warning-foreground">
          Coverage: {coverage}% / 60% Minimum
        </span>
        <h2 className="text-xl font-bold text-text-darkest">
          Not enough data to calculate readiness
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed max-w-lg mx-auto">
          Placement readiness calculations require at least 60% data coverage across your technical skills, roadmap stages, preparation tasks, interview prep, and consistency routine.
        </p>
      </div>

      <div className="max-w-md mx-auto space-y-2 text-left bg-surface-secondary/50 border border-border p-4 rounded-2xl">
        <div className="flex justify-between text-xs font-semibold text-text-secondary">
          <span>Current Data Availability</span>
          <span>{coverage}% (Need 60%)</span>
        </div>
        <ProgressBar value={coverage} size="md" color="warning" />
        <p className="text-[11px] text-text-muted pt-1">
          Complete initial self-assessments in Skills or log preparation tasks to reach the evaluation threshold.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-accent-hover transition-colors"
        >
          <span>Assess Skills (40% Weight)</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/roadmap"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-surface-secondary transition-colors"
        >
          <span>Explore Roadmap (20% Weight)</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
