import React from "react";
import Link from "next/link";
import { ArrowRight, UserRound, Activity, AlertCircle } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ProgressEmptyStateProps {
  reason?: "no-profile" | "insufficient-data";
  coverage?: number;
}

export function ProgressEmptyState({
  reason = "insufficient-data",
  coverage = 0,
}: ProgressEmptyStateProps): React.JSX.Element {
  if (reason === "no-profile") {
    return (
      <section
        data-testid="progress-empty-no-profile"
        className="border-y border-border-hairline bg-surface px-5 py-12 text-center sm:px-8 sm:py-16"
      >
        <UserRound className="mx-auto h-7 w-7 text-accent-steel" aria-hidden="true" />
        <p className="mt-3 font-micro text-ink-muted">PERSONALIZED PROGRESS</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
          Choose a career goal to start tracking
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
          Preparation Progress is measured against your selected target role. Set a career goal first so the roadmap and skill catalog can be evaluated against the right preparation path.
        </p>
        <Link
          href="/onboarding"
          className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
        >
          Set up career profile
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    );
  }

  return (
    <section
      data-testid="progress-empty-state"
      className="border-y border-border-hairline bg-surface px-5 py-10 sm:px-8 sm:py-14"
    >
      <AlertCircle className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
      <p className="mt-3 text-center font-micro text-ink-muted">EVIDENCE COVERAGE</p>
      <h2 className="mt-2 text-center font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary">
        Progress score not available yet
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-center text-sm leading-relaxed text-ink-secondary">
        A numeric Preparation Progress score requires at least 60% of its weighted dimensions to be available. Start recording roadmap progress, preparation tasks or skill assessments.
      </p>

      <div className="mx-auto mt-6 max-w-md border-y border-border-hairline py-4">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-ink-secondary">Current coverage</span>
          <strong className="font-display text-xl tabular-nums text-ink-primary">
            {coverage}% <span className="text-xs font-medium text-ink-muted">/ 60% minimum</span>
          </strong>
        </div>
        <div className="mt-3">
          <ProgressBar value={coverage} size="md" color="warning" />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Link href="/roadmap" className="flex min-h-11 items-center justify-between gap-2 border border-border-hairline px-3 py-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary">
          <span>Advance roadmap</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true"/>
        </Link>
        <Link href="/tasks" className="flex min-h-11 items-center justify-between gap-2 border border-border-hairline px-3 py-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary">
          <span>Add preparation tasks</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true"/>
        </Link>
        <Link href="/skills" className="flex min-h-11 items-center justify-between gap-2 border border-border-hairline px-3 py-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary">
          <span>Review skill levels</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true"/>
        </Link>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-ink-muted">
        <Activity className="h-3.5 w-3.5" aria-hidden="true"/>
        Missing dimensions are excluded, not treated as zero.
      </div>
    </section>
  );
}
