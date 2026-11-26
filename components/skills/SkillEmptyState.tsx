import React from "react";
import { CheckCircle2, Search, RotateCcw, Sparkles } from "lucide-react";
import { SkillFilterTab } from "@/types";

interface SkillEmptyStateProps {
  variant: "no-skills" | "no-search-results" | "no-filter-results";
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
  if (variant === "no-search-results") {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-card p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-secondary text-text-muted">
          <Search className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-text-primary">
          No skills match &ldquo;{searchQuery}&rdquo;
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-text-muted">
          We couldn&apos;t find any competencies matching your search query. Try checking for typos or searching by domain.
        </p>
        {onClearSearch && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onClearSearch}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-card px-4 py-2 text-sm font-medium text-text-primary shadow-sm hover:bg-surface-secondary transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Clear Search</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (variant === "no-filter-results") {
    let title = "No skills found";
    let description = "There are no competencies matching your selected filter criteria.";

    switch (activeTab) {
      case "critical_gap":
        title = "Zero Critical Gaps!";
        description = "Outstanding! None of your skills are 3+ levels below industry target benchmarks.";
        break;
      case "needs_improvement":
        title = "No skills needing improvement";
        description = "You have no skills with a 2-level gap. Keep leveling up your other competencies.";
        break;
      case "on_track":
        title = "No skills on track";
        description = "No skills currently in the on-track category (1-level gap).";
        break;
      case "strong":
        title = "No strong skills yet";
        description = "You haven't rated any competencies at or above target levels yet. Assess your strengths.";
        break;
    }

    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-card p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-secondary text-text-muted">
          {activeTab === "critical_gap" ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-500" />
          ) : (
            <Sparkles className="h-6 w-6 text-brand-purple" />
          )}
        </div>
        <h3 className="mt-4 text-base font-semibold text-text-primary">{title}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">{description}</p>
        {hasActiveFilters && onResetFilters && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-card px-4 py-2 text-sm font-medium text-text-primary shadow-sm hover:bg-surface-secondary transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // variant === "no-skills"
  return (
    <div className="rounded-2xl border border-dashed border-border bg-surface-card p-12 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-purple/10 text-brand-purple">
        <Sparkles className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-text-primary">
        Skill Profile Initializing
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">
        Your role-specific skill intelligence framework is being prepared. Select your target placement goal in onboarding or profile to generate your customized skill map.
      </p>
    </div>
  );
}
