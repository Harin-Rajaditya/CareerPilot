import React from "react";
import { CheckCircle2, Search, Calendar, Plus, RotateCcw, Sparkles } from "lucide-react";
import { TaskFilterTab } from "@/types";

interface TaskEmptyStateProps {
  variant: "no-tasks" | "no-search-results" | "no-filter-results";
  activeTab?: TaskFilterTab;
  searchQuery?: string;
  hasActiveFilters?: boolean;
  onAddTask?: () => void;
  onClearSearch?: () => void;
  onResetFilters?: () => void;
}

export function TaskEmptyState({
  variant,
  activeTab = "all",
  searchQuery,
  hasActiveFilters,
  onAddTask,
  onClearSearch,
  onResetFilters,
}: TaskEmptyStateProps): React.JSX.Element {
  if (variant === "no-search-results") {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-card p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-secondary text-text-muted">
          <Search className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-text-primary">
          No tasks match &ldquo;{searchQuery}&rdquo;
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-text-muted">
          We couldn&apos;t find any tasks matching your search query. Try checking for typos or searching with different keywords.
        </p>
        {onClearSearch && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onClearSearch}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-card px-4 py-2 text-sm font-medium text-text-primary shadow-sm hover:bg-surface-secondary hover:text-text-primary transition-colors"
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
    let title = "No tasks found";
    let description = "There are no tasks matching your selected filters.";
    let showAddButton = true;

    switch (activeTab) {
      case "today":
        title = "No tasks for today";
        description = "You don't have any preparation tasks scheduled for today. Add one or pick an upcoming priority.";
        break;
      case "upcoming":
        title = "No upcoming tasks";
        description = "No future preparation tasks scheduled. Plan ahead by creating tasks with upcoming deadlines.";
        break;
      case "overdue":
        title = "No overdue tasks";
        description = "Awesome job! You're completely caught up and have zero overdue preparation tasks.";
        showAddButton = false;
        break;
      case "completed":
        title = "No completed tasks yet";
        description = "You haven't completed any tasks in this view yet. Check off items as you prepare.";
        showAddButton = false;
        break;
    }

    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-card p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-secondary text-text-muted">
          {activeTab === "overdue" ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-500" />
          ) : (
            <Calendar className="h-6 w-6 text-brand-purple" />
          )}
        </div>
        <h3 className="mt-4 text-base font-semibold text-text-primary">{title}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">{description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters && onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-card px-4 py-2 text-sm font-medium text-text-primary shadow-sm hover:bg-surface-secondary transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Filters</span>
            </button>
          )}
          {showAddButton && onAddTask && (
            <button
              type="button"
              onClick={onAddTask}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-purple px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-purple-dark transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Task</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // variant === "no-tasks"
  return (
    <div className="rounded-2xl border border-dashed border-border bg-surface-card p-12 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-purple/10 text-brand-purple">
        <Sparkles className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-text-primary">
        No preparation tasks yet
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">
        Create your first preparation task to start turning your career roadmap into actionable daily practice. Track coding, mock interviews, CS fundamentals, and resume updates.
      </p>
      {onAddTask && (
        <div className="mt-6">
          <button
            type="button"
            id="empty-state-add-task-btn"
            onClick={onAddTask}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-purple px-5 py-2.5 text-sm font-medium text-white shadow-md hover:bg-brand-purple-dark transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Create First Task</span>
          </button>
        </div>
      )}
    </div>
  );
}
