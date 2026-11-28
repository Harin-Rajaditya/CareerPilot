"use client";

import React from "react";
import { Award, RotateCcw } from "lucide-react";

interface AchievementEmptyStateProps {
  onResetFilters: () => void;
}

export function AchievementEmptyState({ onResetFilters }: AchievementEmptyStateProps): React.JSX.Element {
  return (
    <section
      data-testid="achievement-empty-state"
      className="border-y border-dashed border-border-hairline bg-surface px-5 py-10 text-center sm:py-14"
    >
      <Award className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true"/>
      <h2 className="mt-3 font-display text-xl font-semibold text-ink-primary">No matching recognitions</h2>
      <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-ink-secondary">
        No catalog milestones match the selected status, domain and search terms. Adjust the filters to see more results.
      </p>
      <button
        data-testid="reset-filters-button"
        type="button"
        onClick={onResetFilters}
        className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-md border border-border-hairline px-3 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true"/>
        Reset filters
      </button>
    </section>
  );
}
