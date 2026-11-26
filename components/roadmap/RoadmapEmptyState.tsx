import React from "react";
import Link from "next/link";
import { Compass, ArrowRight, Layers, UserCheck } from "lucide-react";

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
      <div className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-surface-secondary text-text-muted">
          <Layers className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-bold text-text-darkest">
          No {filterLabel || "matching"} milestones found
        </h3>
        <p className="mt-1.5 text-xs text-text-secondary max-w-sm mx-auto leading-relaxed">
          There are currently no topics matching this status filter. Switch filters or complete earlier milestones to see them here.
        </p>
        {onResetFilter && (
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground hover:bg-accent-dark transition-colors cursor-pointer"
          >
            <span>View All Milestones</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12 text-center shadow-xs">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-muted text-accent">
        <Compass className="h-7 w-7" />
      </div>
      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
        Placement Roadmap Generator
      </div>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-text-darkest sm:text-3xl">
        Your Roadmap Awaits Your Career Goal
      </h2>
      <p className="mt-2.5 text-sm text-text-secondary max-w-lg mx-auto leading-relaxed">
        CareerPilot builds personalized preparation roadmaps based on your target role, academic semester, and placement timeline. Complete your profile setup to unlock tailored milestones.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/onboarding"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-colors"
        >
          <UserCheck className="h-4 w-4" />
          <span>Set Up Career Profile</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        {onPreviewDefault && (
          <button
            type="button"
            onClick={onPreviewDefault}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary hover:bg-surface-secondary transition-colors cursor-pointer"
          >
            <span>Preview Software Engineer Track</span>
          </button>
        )}
      </div>
    </div>
  );
}
