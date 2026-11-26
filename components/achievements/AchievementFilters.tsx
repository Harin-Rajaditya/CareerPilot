"use client";

import React from "react";
import { Filter, Search } from "lucide-react";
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
  { label: "All Categories", value: "all" },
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
    <div
      data-testid="achievement-filters"
      className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Status Segmented Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-surface-secondary border border-border-light">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            id={`filter-status-${opt.value}`}
            data-testid={`filter-status-${opt.value}`}
            onClick={() => onStatusChange(opt.value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              statusFilter === opt.value
                ? "bg-surface text-accent shadow-xs border border-border/50"
                : "text-text-secondary hover:text-text-darkest"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Category Dropdown */}
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-text-muted shrink-0" />
          <select
            id="filter-category-select"
            data-testid="filter-category-select"
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value as CategoryFilter)}
            className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-primary focus:border-accent focus:outline-none"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-muted pointer-events-none" />
          <input
            id="achievement-search-input"
            data-testid="achievement-search-input"
            type="text"
            placeholder="Search achievements..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface pl-8 pr-3 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>

        {/* Filter Count Pill */}
        <span
          data-testid="filter-count"
          className="text-xs font-semibold text-text-muted self-center shrink-0"
        >
          {totalFiltered} shown
        </span>
      </div>
    </div>
  );
}
