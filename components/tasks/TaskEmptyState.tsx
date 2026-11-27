import React from "react";
import { CheckCircle2, Search, Calendar, Plus, RotateCcw } from "lucide-react";
import type { TaskFilterTab } from "@/types";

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
      <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8">
        <Search className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
          No tasks match &ldquo;{searchQuery}&rdquo;
        </h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-ink-secondary">
          Try a different phrase or search by domain.
        </p>
        {onClearSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-md border border-border-hairline px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear search
          </button>
        )}
      </div>
    );
  }

  if (variant === "no-filter-results") {
    const messages: Record<TaskFilterTab, { title: string; description: string }> = {
      all: { title: "No tasks found", description: "There are no tasks matching the selected filters." },
      today: { title: "No tasks due today", description: "You have no preparation tasks scheduled for today." },
      upcoming: { title: "No upcoming tasks", description: "There are no future-dated tasks in this view." },
      overdue: { title: "No overdue tasks", description: "You are currently caught up on overdue tasks." },
      completed: { title: "No completed tasks yet", description: "Completed tasks will appear here when you finish them." },
    };
    const message = messages[activeTab];

    return (
      <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8">
        {activeTab === "overdue" ? (
          <CheckCircle2 className="mx-auto h-6 w-6 text-accent-sage" aria-hidden="true" />
        ) : (
          <Calendar className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
        )}
        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">{message.title}</h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-ink-secondary">{message.description}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {hasActiveFilters && onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border-hairline px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
          {activeTab !== "overdue" && activeTab !== "completed" && onAddTask && (
            <button
              type="button"
              onClick={onAddTask}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border-hairline bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add task
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="border-y border-border-hairline bg-surface px-5 py-10 text-center sm:px-8 sm:py-12" data-testid="tasks-empty">
      <Plus className="mx-auto h-7 w-7 text-accent-steel" aria-hidden="true" />
      <p className="mt-3 font-micro text-ink-muted">PREPARATION WORKSPACE</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-ink-primary">No preparation tasks yet</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
        Add a concrete practice task or study deliverable to turn your preparation plan into focused work.
      </p>
      {onAddTask && (
        <button
          type="button"
          id="empty-state-add-task-btn"
          onClick={onAddTask}
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-md border border-border-hairline bg-surface px-4 py-2 text-sm font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create first task
        </button>
      )}
    </div>
  );
}
