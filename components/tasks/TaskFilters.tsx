import React from "react";
import {
  Layers,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Search,
  X,
  Filter,
  ArrowUpDown,
} from "lucide-react";
import { TaskFilterTab, TaskSortOption, TaskCategory } from "@/types";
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
  const tabs: {
    id: TaskFilterTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count: number;
    badgeStyle?: string;
  }[] = [
    { id: "all", label: "All Tasks", icon: Layers, count: counts.all },
    { id: "today", label: "Today", icon: Calendar, count: counts.today },
    { id: "upcoming", label: "Upcoming", icon: Clock, count: counts.upcoming },
    {
      id: "overdue",
      label: "Overdue",
      icon: AlertTriangle,
      count: counts.overdue,
      badgeStyle: counts.overdue > 0 ? "bg-danger text-white" : undefined,
    },
    { id: "completed", label: "Completed", icon: CheckCircle2, count: counts.completed },
  ];

  return (
    <div className="space-y-4">
      {/* 1. Primary Timeline / Status Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              id={`filter-tab-${tab.id}`}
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

      {/* 2. Secondary Toolbar: Search + Category + Priority + Sort */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks by title, description or category..."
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
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filter by category"
              className="h-8 rounded-lg border border-border bg-surface pl-2.5 pr-8 text-xs text-text-secondary hover:text-text-primary hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer transition-colors"
            >
              <option value="all">All Categories</option>
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Dropdown */}
          <div className="relative">
            <select
              value={selectedPriority}
              onChange={(e) => onPriorityChange(e.target.value)}
              aria-label="Filter by priority"
              className="h-8 rounded-lg border border-border bg-surface pl-2.5 pr-8 text-xs text-text-secondary hover:text-text-primary hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer transition-colors"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as TaskSortOption)}
              aria-label="Sort tasks by"
              className="h-8 rounded-lg border border-border bg-surface pl-2.5 pr-8 text-xs text-text-secondary hover:text-text-primary hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer transition-colors"
            >
              <option value="priority-due">Sort: Priority + Due Date</option>
              <option value="due-date">Sort: Due Date</option>
              <option value="recent">Sort: Recently Created</option>
              <option value="effort">Sort: Estimated Effort</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
