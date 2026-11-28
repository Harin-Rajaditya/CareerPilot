import React from "react";
import { Search, X } from "lucide-react";
import { SkillFilterTab, SkillSortOption } from "@/types";
import { SKILL_CATEGORIES } from "@/lib/skills";

interface SkillFiltersProps {
  currentTab: SkillFilterTab;
  onTabChange: (tab: SkillFilterTab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortOption: SkillSortOption;
  onSortChange: (sort: SkillSortOption) => void;
  counts: {
    all: number;
    strong: number;
    on_track: number;
    needs_improvement: number;
    critical_gap: number;
  };
}

export function SkillFilters({
  currentTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
  counts,
}: SkillFiltersProps): React.JSX.Element {
  const tabs: { id: SkillFilterTab; label: string; count: number }[] = [
    { id: "all", label: "All skills", count: counts.all },
    { id: "critical_gap", label: "Critical gaps", count: counts.critical_gap },
    { id: "needs_improvement", label: "Needs improvement", count: counts.needs_improvement },
    { id: "on_track", label: "On track", count: counts.on_track },
    { id: "strong", label: "Strong", count: counts.strong },
  ];

  return (
    <section className="space-y-4" aria-label="Find and filter competencies" data-testid="skill-filters">
      <div
        className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border-hairline pb-1 sm:flex-nowrap sm:gap-x-5 sm:overflow-x-auto sm:overflow-y-hidden sm:pb-0"
        role="group"
        aria-label="Filter competencies by gap status"
      >
        {tabs.map((tab) => {
          const active = currentTab === tab.id;
          const countTone = tab.id === "critical_gap" && tab.count > 0
            ? "text-accent-terracotta"
            : active ? "text-ink-primary" : "text-ink-muted";

          return (
            <button
              key={tab.id}
              type="button"
              id={"filter-tab-" + tab.id}
              data-testid={"filter-tab-" + tab.id}
              onClick={() => onTabChange(tab.id)}
              aria-pressed={active}
              className={"-mb-px inline-flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-10 " + (active
                ? "border-ink-primary text-ink-primary"
                : "border-transparent text-ink-muted hover:text-ink-primary")}
            >
              <span>{tab.label}</span>
              <span className={"tabular-nums text-[11px] " + countTone}>{tab.count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(240px,1fr)_auto] lg:items-center">
        <div className="relative min-w-0">
          <label htmlFor="skill-search-input" className="sr-only">Search competencies</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            id="skill-search-input"
            data-testid="skill-search-input"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by skill, domain or description"
            className="h-11 w-full rounded-md border border-border-hairline bg-surface pl-9 pr-10 text-sm text-ink-primary placeholder:text-ink-muted focus:border-ink-primary focus:outline-none focus:ring-1 focus:ring-ink-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear skill search"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
          <label className="sr-only" htmlFor="skill-category-select">Filter by preparation domain</label>
          <select
            id="skill-category-select"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            aria-label="Filter by preparation domain"
            className="h-11 min-w-0 rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-secondary focus:border-ink-primary focus:outline-none focus:ring-1 focus:ring-ink-primary"
          >
            <option value="all">All domains</option>
            {SKILL_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          <label className="sr-only" htmlFor="skill-sort-select">Sort competencies</label>
          <select
            id="skill-sort-select"
            value={sortOption}
            onChange={(event) => onSortChange(event.target.value as SkillSortOption)}
            aria-label="Sort skills by"
            className="h-11 min-w-0 rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-secondary focus:border-ink-primary focus:outline-none focus:ring-1 focus:ring-ink-primary"
          >
            <option value="gap-highest">Largest gap first</option>
            <option value="level-lowest">Lowest level first</option>
            <option value="name">Skill name (A–Z)</option>
            <option value="category">Domain (A–Z)</option>
          </select>
        </div>
      </div>
    </section>
  );
}
