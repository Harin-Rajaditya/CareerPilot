import React from "react";
import Link from "next/link";
import { CheckCircle2, Search, RotateCcw, Compass, ArrowRight, UserRound } from "lucide-react";
import { SkillFilterTab } from "@/types";

interface SkillEmptyStateProps {
  variant: "no-role" | "no-skills" | "no-search-results" | "no-filter-results";
  activeTab?: SkillFilterTab;
  searchQuery?: string;
  hasActiveFilters?: boolean;
  onClearSearch?: () => void;
  onResetFilters?: () => void;
}

export function SkillEmptyState({
  variant,
  activeTab = "all",
  searchQuery,
  hasActiveFilters,
  onClearSearch,
  onResetFilters,
}: SkillEmptyStateProps): React.JSX.Element {
  if (variant === "no-role") {
    return (
      <section className="border-y border-border-hairline bg-surface px-5 py-12 text-center sm:px-8 sm:py-16" data-testid="skills-no-role">
        <Compass className="mx-auto h-7 w-7 text-accent-steel" aria-hidden="true" />
        <p className="mt-3 font-micro text-ink-muted">ROLE-SPECIFIC COMPETENCY MAP</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-3xl">
          Choose a career goal to build your skills matrix
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
          Skill benchmarks depend on your target role. Select a career goal to load the relevant competencies without assuming a default software engineering track.
        </p>
        <Link
          href="/onboarding"
          className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
        >
          <UserRound className="h-4 w-4" aria-hidden="true" />
          Set up career profile
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    );
  }

  if (variant === "no-search-results") {
    return (
      <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8">
        <Search className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
          No skills match &ldquo;{searchQuery}&rdquo;
        </h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-ink-secondary">
          Try another search phrase or search by preparation domain.
        </p>
        {onClearSearch && (
          <button type="button" onClick={onClearSearch} className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-md border border-border-hairline px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear search
          </button>
        )}
      </div>
    );
  }

  if (variant === "no-filter-results") {
    const copy: Record<SkillFilterTab, { title: string; description: string }> = {
      all: { title: "No skills found", description: "No competencies match the selected filters." },
      critical_gap: { title: "No critical gaps", description: "No assessed competencies are currently three or more levels below their role benchmark." },
      needs_improvement: { title: "No skills needing improvement", description: "No competencies currently have a two-level gap." },
      on_track: { title: "No skills on track", description: "No competencies currently have a one-level gap." },
      strong: { title: "No strong skills yet", description: "No competencies currently meet or exceed their role benchmark." },
    };
    const message = copy[activeTab];

    return (
      <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8">
        {activeTab === "critical_gap" ? (
          <CheckCircle2 className="mx-auto h-6 w-6 text-accent-sage" aria-hidden="true" />
        ) : (
          <Compass className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
        )}
        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">{message.title}</h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-ink-secondary">{message.description}</p>
        {hasActiveFilters && onResetFilters && (
          <button type="button" onClick={onResetFilters} className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-md border border-border-hairline px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8">
      <Compass className="mx-auto h-7 w-7 text-accent-steel" aria-hidden="true" />
      <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">No competencies available</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-ink-secondary">
        This role profile does not currently contain any skill competencies.
      </p>
    </div>
  );
}
