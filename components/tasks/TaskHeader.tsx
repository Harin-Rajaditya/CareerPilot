import React from "react";
import { Plus, ListTodo, Sparkles } from "lucide-react";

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
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
            <ListTodo className="h-3.5 w-3.5" />
            <span>Preparation Workspace</span>
          </span>
          {targetRole && (
            <span className="inline-flex items-center rounded-full bg-surface-secondary border border-border px-2.5 py-0.5 text-xs font-medium text-text-secondary">
              {targetRole}
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-darkest sm:text-3xl">
          Preparation Tasks
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Turn your strategic career roadmap into focused daily execution. Track practice problems, domain study, and placement deliverables.
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          id="header-add-task-btn"
          onClick={onOpenCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-all duration-150 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Task</span>
        </button>
      </div>
    </div>
  );
}
