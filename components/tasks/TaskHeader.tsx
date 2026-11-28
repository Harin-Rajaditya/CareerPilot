import React from "react";
import { Plus } from "lucide-react";

interface TaskHeaderProps {
  onOpenCreateModal: () => void;
  targetRole?: string;
  totalTasksCount: number;
}

export function TaskHeader({
  onOpenCreateModal,
  targetRole,
  totalTasksCount,
}: TaskHeaderProps): React.JSX.Element {
  return (
    <header className="flex flex-col gap-5 border-b border-border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-4" data-testid="tasks-header">
      <div className="min-w-0">
        <p className="font-micro text-ink-muted">PREPARATION WORKSPACE</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
          Preparation tasks
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Turn your roadmap into focused work. Organize practice, study sessions and placement deliverables.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          <span className="tabular-nums">{totalTasksCount} total tasks</span>
          {targetRole && (
            <>
              <span aria-hidden="true">·</span>
              <span>Target role: <strong className="font-medium text-ink-secondary">{targetRole}</strong></span>
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        id="header-add-task-btn"
        onClick={onOpenCreateModal}
        className="mt-1 inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2 sm:mt-0 sm:self-auto"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add task
      </button>
    </header>
  );
}
