import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Layers, UserRound } from "lucide-react";

interface RoadmapEmptyStateProps {
  type: "no-profile" | "no-filter-results";
  filterLabel?: string;
  onResetFilter?: () => void;
  onPreviewDefault?: () => void;
}

export function RoadmapEmptyState({
  type,
  filterLabel,
  onResetFilter,
  onPreviewDefault,
}: RoadmapEmptyStateProps): React.JSX.Element {
  if (type === "no-filter-results") {
    return (
      <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8">
        <Layers className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
          No {filterLabel || "matching"} milestones found
        </h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-ink-secondary">
          No topics match this status filter. Change the filter or return to all milestones.
        </p>
        {onResetFilter && (
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border-hairline px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
          >
            View all milestones
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="border-y border-border-hairline bg-surface px-5 py-10 sm:px-8 sm:py-14" data-testid="roadmap-empty">
      <Compass className="mx-auto h-7 w-7 text-accent-steel" aria-hidden="true" />
      <p className="mt-3 text-center font-micro text-ink-muted">PERSONALIZED LEARNING JOURNEY</p>
      <h1 className="mt-2 text-center font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
        Your roadmap starts with a career goal
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-relaxed text-ink-secondary">
        Choose a target role to load the relevant preparation milestones and track your progress through them.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/onboarding"
          className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2 sm:w-auto"
        >
          <UserRound className="h-4 w-4" aria-hidden="true" />
          Set up career profile
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {onPreviewDefault && (
          <button
            type="button"
            onClick={onPreviewDefault}
            className="inline-flex min-h-10 w-full items-center justify-center rounded-md border border-border-hairline px-4 py-2 text-sm font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:w-auto"
          >
            Preview software engineer track
          </button>
        )}
      </div>
    </section>
  );
}
