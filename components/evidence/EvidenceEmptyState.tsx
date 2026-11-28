"use client";

import React from "react";
import { FolderGit2, Plus, FilterX } from "lucide-react";

interface EvidenceEmptyStateProps {
  variant: "no-evidence" | "no-filter-results";
  activeFilter?: string;
  onAddEvidence?: () => void;
  onResetFilters?: () => void;
}

export function EvidenceEmptyState({
  variant,
  activeFilter,
  onAddEvidence,
  onResetFilters,
}: EvidenceEmptyStateProps): React.JSX.Element {
  if (variant === "no-filter-results") {
    return (
      <div
        className="rounded-lg border border-dashed border-border-hairline bg-surface p-8 text-center sm:p-12"
        data-testid="evidence-empty-filters"
      >
        <FilterX className="mx-auto h-8 w-8 text-ink-muted" aria-hidden="true" />
        <h3 className="mt-3 font-display text-base font-bold text-ink-primary">
          No matching evidence records
        </h3>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-ink-secondary">
          No records match your active search or category filters. Clear your filters or add a new record in this category.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border-hairline bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
          >
            Clear active filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className="rounded-lg border border-border-hairline bg-surface p-8 text-center sm:p-12"
      data-testid="evidence-empty-state"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-steel-subtle text-accent-steel">
        <FolderGit2 className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="mt-4 font-micro text-ink-muted">PORTFOLIO GROUNDING</p>
      <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink-primary sm:text-2xl">
        No evidence records added yet
      </h3>
      <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-ink-secondary sm:text-sm">
        Connect your GitHub repositories, full-stack projects, online course certificates, and technical documentation to your skill matrix. Supporting evidence helps you articulate genuine technical depth during placement interviews.
      </p>

      {onAddEvidence && (
        <div className="mt-6">
          <button
            type="button"
            onClick={onAddEvidence}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-border-hairline bg-surface px-5 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add your first evidence record
          </button>
        </div>
      )}
    </div>
  );
}
