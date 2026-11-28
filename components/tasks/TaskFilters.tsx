import React from "react";
import { Search, X } from "lucide-react";
import type { TaskFilterTab, TaskSortOption } from "@/types";
import { TASK_CATEGORIES } from "@/lib/tasks";

interface TaskFiltersProps {
  currentTab: TaskFilterTab;
  onTabChange: (tab: TaskFilterTab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedPriority: string;
  onPriorityChange: (priority: string) => void;
  sortOption: TaskSortOption;
  onSortChange: (sort: TaskSortOption) => void;
  counts: {
    all: number;
    today: number;
    upcoming: number;
    overdue: number;
    completed: number;
  };
}

export function TaskFilters({
  currentTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPriority,
  onPriorityChange,
  sortOption,
  onSortChange,
  counts,
}: TaskFiltersProps): React.JSX.Element {
  const tabs: { id: TaskFilterTab; label: string; count: number }[] = [
    { id: "all", label: "All tasks", count: counts.all },
    { id: "today", label: "Today", count: counts.today },
    { id: "upcoming", label: "Upcoming", count: counts.upcoming },
    { id: "overdue", label: "Overdue", count: counts.overdue },
    { id: "completed", label: "Completed", count: counts.completed },
  ];

  return (
    <section className="space-y-4" aria-label="Find and filter tasks" data-testid="task-filters">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border-hairline pb-1 sm:flex-nowrap sm:gap-x-5 sm:overflow-x-auto sm:overflow-y-hidden sm:pb-0">
        {tabs.map((tab) => {
          const active = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              id={"filter-tab-" + tab.id}
              onClick={() => onTabChange(tab.id)}
              aria-pressed={active}
              className={"inline-flex min-h-10 shrink-0 items-center gap-1.5 border-b-2 px-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:-mb-px " + (active
                ? "border-ink-primary text-ink-primary"
                : "border-transparent text-ink-muted hover:text-ink-primary")}
            >
              <span>{tab.label}</span>
              <span className={"tabular-nums text-[11px] " + (tab.id === "overdue" && tab.count > 0 ? "text-accent-terracotta" : "text-ink-muted")}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(240px,1fr)_auto] lg:items-center">
        <div className="relative min-w-0">
          <label htmlFor="task-search" className="sr-only">Search tasks</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input
            id="task-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks, notes or domains"
            className="h-10 w-full rounded-md border border-border-hairline bg-surface pl-9 pr-10 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <label className="sr-only" htmlFor="task-category-filter">Filter by category</label>
          <select
            id="task-category-filter"
            value={selectedCategory || "all"}
            onChange={(event) => onCategoryChange(event.target.value === "all" ? "" : event.target.value)}
            className="h-10 min-w-0 rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-secondary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
          >
            <option value="all">All domains</option>
            {TASK_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>

          <label className="sr-only" htmlFor="task-priority-filter">Filter by priority</label>
          <select
            id="task-priority-filter"
            value={selectedPriority || "all"}
            onChange={(event) => onPriorityChange(event.target.value === "all" ? "" : event.target.value)}
            className="h-10 min-w-0 rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-secondary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
          >
            <option value="all">All priorities</option>
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>

          <label className="sr-only" htmlFor="task-sort">Sort tasks</label>
          <select
            id="task-sort"
            value={sortOption}
            onChange={(event) => onSortChange(event.target.value as TaskSortOption)}
            className="col-span-2 h-10 min-w-0 rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-secondary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel sm:col-span-1"
          >
            <option value="priority-due">Priority + due date</option>
            <option value="due-date">Due date</option>
            <option value="recent">Recently created</option>
            <option value="effort">Estimated effort</option>
          </select>
        </div>
      </div>
    </section>
  );
}
