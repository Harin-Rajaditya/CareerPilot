import React from "react";
import {
  Layers,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  AlertOctagon,
  Search,
  X,
  Filter,
  ArrowUpDown,
} from "lucide-react";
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
  const tabs: {
    id: SkillFilterTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count: number;
    badgeStyle?: string;
  }[] = [
    { id: "all", label: "All Skills", icon: Layers, count: counts.all },
    {
      id: "critical_gap",
      label: "Critical Gaps",
      icon: AlertOctagon,
      count: counts.critical_gap,
      badgeStyle: counts.critical_gap > 0 ? "bg-danger text-white" : undefined,
    },
    {
      id: "needs_improvement",
      label: "Needs Improvement",
      icon: AlertTriangle,
      count: counts.needs_improvement,
      badgeStyle: counts.needs_improvement > 0 ? "bg-warning text-white" : undefined,
    },
    {
      id: "on_track",
      label: "On Track",
      icon: TrendingUp,
      count: counts.on_track,
      badgeStyle: counts.on_track > 0 ? "bg-info text-white" : undefined,
    },
    {
      id: "strong",
      label: "Strong",
      icon: CheckCircle2,
      count: counts.strong,
      badgeStyle: counts.strong > 0 ? "bg-success text-white" : undefined,
    },
  ];

  return (
    <div className="space-y-4">
      {/* 1. Primary Gap Status Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              id={`filter-tab-${tab.id}`}
              data-testid={`filter-tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                isActive
                  ? "bg-accent text-accent-foreground shadow-xs"
                  : "bg-surface text-text-secondary border border-border hover:bg-surface-secondary hover:text-text-primary"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${
                  isActive ? "text-accent-foreground" : "text-text-muted"
                }`}
              />
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                  tab.badgeStyle
                    ? tab.badgeStyle
                    : isActive
                    ? "bg-white/20 text-accent-foreground"
                    : "bg-surface-muted text-text-muted"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Secondary Toolbar: Search + Category + Sort */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            id="skill-search-input"
            data-testid="skill-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search skills by name, domain or description..."
            className="w-full rounded-xl border border-border bg-surface pl-9 pr-9 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-md text-text-muted hover:text-text-darkest hover:bg-surface-secondary cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Dropdown */}
          <div className="relative">
            <select
              id="skill-category-select"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filter by preparation domain"
              className="h-8 rounded-lg border border-border bg-surface pl-2.5 pr-8 text-xs text-text-secondary hover:text-text-primary hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer transition-colors"
            >
              <option value="all">All Domains</option>
              {SKILL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              id="skill-sort-select"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SkillSortOption)}
              aria-label="Sort skills by"
              className="h-8 rounded-lg border border-border bg-surface pl-2.5 pr-8 text-xs text-text-secondary hover:text-text-primary hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer transition-colors"
            >
              <option value="gap-highest">Sort: Gap — Highest First</option>
              <option value="level-lowest">Sort: Level — Lowest First</option>
              <option value="name">Sort: Skill Name (A-Z)</option>
              <option value="category">Sort: Domain (A-Z)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
