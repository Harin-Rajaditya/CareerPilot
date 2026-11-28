"use client";

import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { AchievementCategory } from "@/types";

export type StatusFilter = "all" | "earned" | "locked";
export type CategoryFilter = "all" | AchievementCategory;

interface AchievementFiltersProps {
  statusFilter: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  categoryFilter: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalFiltered: number;
}

const STATUS_OPTIONS: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "all" },
  { label: "Earned", value: "earned" },
  { label: "Locked", value: "locked" },
];

const CATEGORY_OPTIONS: { label: string; value: CategoryFilter }[] = [
  { label: "All domains", value: "all" },
  { label: "Roadmap", value: "roadmap" },
  { label: "Tasks", value: "tasks" },
  { label: "Skills", value: "skills" },
  { label: "Consistency", value: "consistency" },
  { label: "Readiness", value: "readiness" },
  { label: "Progress", value: "progress" },
];

export function AchievementFilters({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalFiltered,
}: AchievementFiltersProps): React.JSX.Element {
  return (
    <section data-testid="achievement-filters" className="space-y-3 border-y border-border-hairline bg-surface px-4 py-3 sm:px-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true"/>
            <h2 className="font-micro text-ink-muted">FILTER RECOGNITIONS</h2>
          </div>
          <div className="mt-2 flex gap-4 border-b border-border-hairline" role="group" aria-label="Filter by earned status">
            {STATUS_OPTIONS.map((option) => {
              const active = statusFilter === option.value;
              return (
                <button
                  key={option.value}
                  id={"filter-status-" + option.value}
                  data-testid={"filter-status-" + option.value}
                  type="button"
                  onClick={() => onStatusChange(option.value)}
                  aria-pressed={active}
                  className={"-mb-px min-h-10 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary " + (active
                    ? "border-ink-primary text-ink-primary"
                    : "border-transparent text-ink-muted hover:text-ink-primary")}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative min-w-0 sm:w-56">
            <span className="sr-only">Search achievements</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" aria-hidden="true"/>
            <input
              id="achievement-search-input"
              data-testid="achievement-search-input"
              type="search"
              placeholder="Search the catalog"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              className="min-h-10 w-full rounded-md border border-border-hairline bg-canvas py-2 pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-muted focus:border-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            />
          </label>

          <label className="flex min-h-10 items-center gap-2">
            <span className="sr-only">Filter by domain</span>
            <select
              id="filter-category-select"
              data-testid="filter-category-select"
              value={categoryFilter}
              onChange={(event) => onCategoryChange(event.target.value as CategoryFilter)}
              className="min-h-10 min-w-0 flex-1 rounded-md border border-border-hairline bg-canvas px-3 py-2 text-xs font-medium text-ink-secondary focus:border-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-hairline pt-2">
        <p className="text-[11px] text-ink-muted" aria-live="polite">
          <span data-testid="filter-count" className="font-semibold tabular-nums text-ink-secondary">{totalFiltered}</span> recognitions shown
        </p>
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="min-h-8 text-[11px] font-semibold text-ink-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
          >
            Clear search
          </button>
        )}
      </div>
    </section>
  );
}
