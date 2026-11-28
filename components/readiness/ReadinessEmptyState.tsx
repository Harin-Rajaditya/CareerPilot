import React from "react";
import Link from "next/link";
import { ArrowRight, UserRound, ShieldAlert } from "lucide-react";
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
      <section className="border-y border-border-hairline bg-surface px-5 py-12 text-center sm:px-8 sm:py-16" data-testid="readiness-no-profile">
        <UserRound className="mx-auto h-7 w-7 text-accent-steel" aria-hidden="true" />
        <p className="mt-3 font-micro text-ink-muted">PERSONALIZED READINESS</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
          Set a career goal to evaluate readiness
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
          Placement readiness is measured against the expectations for your target role. Choose a career goal first; CareerPilot will then evaluate the evidence available across your preparation.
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
    <section className="border-y border-border-hairline bg-surface px-5 py-10 sm:px-8 sm:py-14" data-testid="readiness-insufficient-coverage">
      <ShieldAlert className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
      <p className="mt-3 font-micro text-ink-muted">EVIDENCE COVERAGE</p>
      <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary">
        Not enough data to calculate readiness
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-secondary">
        A numeric readiness score requires at least 60% data coverage. Build evidence by assessing competencies, recording roadmap progress and completing preparation tasks.
      </p>

      <div className="mx-auto mt-6 max-w-md border-y border-border-hairline py-4 text-left">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-ink-secondary">Current coverage</span>
          <strong className="font-display text-xl tabular-nums text-ink-primary">{coverage}% <span className="text-xs font-medium text-ink-muted">/ 60% minimum</span></strong>
        </div>
        <div className="mt-3">
          <ProgressBar value={coverage} size="md" color="warning" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/skills"
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
        >
          Assess skills · 40 points
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/roadmap"
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border-hairline px-4 py-2 text-sm font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
        >
          Explore roadmap
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
