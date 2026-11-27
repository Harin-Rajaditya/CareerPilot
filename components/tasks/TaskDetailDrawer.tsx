import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  Clock,
  Calendar,
  Compass,
  AlertTriangle,
  Play,
  RotateCcw,
  Edit2,
  Trash2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PreparationTask, RoadmapTemplate } from "@/types";
import { TaskPriorityBadge } from "./TaskPriorityBadge";
import { formatDueDate, formatEstimatedMinutes, findRoadmapNodeById } from "@/lib/tasks";

interface TaskDetailDrawerProps {
  task: PreparationTask | null;
  roadmapTemplate?: RoadmapTemplate | null;
  onClose: () => void;
  onStart: (task: PreparationTask) => void;
  onComplete: (task: PreparationTask) => void;
  onReopen: (task: PreparationTask) => void;
  onEdit: (task: PreparationTask) => void;
  onDelete: (task: PreparationTask) => void;
}

export function TaskDetailDrawer({
  task,
  roadmapTemplate,
  onClose,
  onStart,
  onComplete,
  onReopen,
  onEdit,
  onDelete,
}: TaskDetailDrawerProps): React.JSX.Element | null {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    setConfirmDelete(false);
  }, [task]);

  if (!task) return null;

  const isCompleted = task.status === "completed";
  const isInProgress = task.status === "in-progress";

  const dueDateInfo = formatDueDate(task.dueDate);
  const formattedEffort = formatEstimatedMinutes(task.estimatedMinutes);

  const roadmapNode = findRoadmapNodeById(task.roadmapNodeId, roadmapTemplate);

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-drawer-title"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-surface shadow-lg border-l border-border-hairline animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-hairline p-5 sm:p-6 bg-surface">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {task.category}
              </span>
              <span className="text-border">•</span>
              <TaskPriorityBadge priority={task.priority} />
            </div>
            <h2
              id="task-drawer-title"
              className={`mt-1.5 text-lg sm:text-xl font-bold ${
                isCompleted ? "text-ink-muted line-through" : "text-ink-primary"
              }`}
            >
              {task.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close task details"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-hairline text-ink-muted hover:bg-surface-subtle hover:text-ink-primary transition-colors cursor-pointer sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Status Box */}
          <div className="rounded-md border border-border-hairline bg-surface-subtle p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isCompleted && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-sage-subtle px-2.5 py-1 text-xs font-semibold text-accent-sage border border-accent-sage/30">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-sage" />
                    <span>Task Completed</span>
                  </span>
                )}
                {isInProgress && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-steel-subtle px-2.5 py-1 text-xs font-semibold text-accent-steel border border-accent-steel/30">
                    <span className="inline-flex h-2 w-2 rounded-full bg-accent-steel" aria-hidden="true" />
                    <span>Currently In Progress</span>
                  </span>
                )}
                {!isCompleted && !isInProgress && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-ink-muted border border-border-hairline">
                    <Clock className="h-3.5 w-3.5 text-ink-muted" />
                    <span>To Do</span>
                  </span>
                )}
              </div>

              {formattedEffort && (
                <span className="flex items-center gap-1 text-xs font-medium text-ink-secondary">
                  <Clock className="h-3.5 w-3.5 text-ink-muted" />
                  <span>{formattedEffort}</span>
                </span>
              )}
            </div>

            {/* Timestamps */}
            <div className="mt-3 flex flex-wrap gap-4 pt-3 border-t border-border-hairline text-[11px] text-ink-muted">
              <div>
                Created:{" "}
                <span className="font-medium text-ink-secondary">
                  {new Date(task.createdAt).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              {task.completedAt && (
                <div>
                  Completed:{" "}
                  <span className="font-medium text-accent-sage">
                    {new Date(task.completedAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Notes & Description
              </h4>
              <p className="text-sm text-ink-primary leading-relaxed whitespace-pre-line rounded-md border border-border-hairline bg-surface p-3.5">
                {task.description}
              </p>
            </div>
          )}

          {/* Due Date Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
              Target Deadline
            </h4>
            <div className="flex items-center justify-between rounded-md border border-border-hairline bg-surface p-3.5 text-xs">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-accent-steel" />
                <span className="font-semibold text-ink-primary">
                  {task.dueDate || "No due date set"}
                </span>
              </div>

              <span
                className={`text-[11px] font-semibold ${
                  dueDateInfo.isOverdue
                    ? "text-danger"
                    : dueDateInfo.isToday
                    ? "text-accent-steel"
                    : "text-ink-muted"
                }`}
              >
                {dueDateInfo.label}
              </span>
            </div>
          </div>

          {/* Roadmap Association (TASKS -> ROADMAP) */}
          {roadmapNode && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Connected Roadmap Milestone
              </h4>
              <Link
                href={`/roadmap?node=${task.roadmapNodeId}`}
                className="group block rounded-md border border-accent-steel/30 bg-accent-steel-subtle/30 p-3.5 text-xs hover:border-accent-steel hover:bg-accent-steel-subtle/50 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <Compass className="h-4 w-4 text-accent-steel shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-accent-steel">
                        Stage 0{roadmapNode.stageNumber}: {roadmapNode.stageTitle}
                      </div>
                      <div className="font-bold text-ink-primary text-sm mt-0.5 group-hover:text-accent-steel transition-colors">
                        {roadmapNode.title}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-accent-steel shrink-0 mt-1 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            </div>
          )}

          {/* Delete Confirmation Box */}
          {confirmDelete && (
            <div className="rounded-md border border-danger/30 bg-danger-lightest p-4 text-xs">
              <div className="flex items-center gap-2 font-bold text-danger mb-1">
                <AlertTriangle className="h-4 w-4" />
                <span>Confirm Task Deletion</span>
              </div>
              <p className="text-danger-foreground text-xs leading-normal">
                Are you sure you want to permanently delete this task? This action cannot be undone.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onDelete(task)}
                  className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger-dark transition-colors cursor-pointer"
                >
                  Yes, Delete Task
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-lg border border-border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-border-hairline p-5 sm:p-6 bg-surface flex flex-col gap-3">
          {/* Primary Action Button */}
          {isCompleted ? (
            <button
              type="button"
              onClick={() => onReopen(task)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-border-hairline bg-surface px-4 py-2.5 text-xs font-semibold text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reopen Task (Mark as To Do)</span>
            </button>
          ) : isInProgress ? (
            <button
              type="button"
              onClick={() => onComplete(task)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-accent-terracotta px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Mark as Complete</span>
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onStart(task)}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border-hairline bg-surface px-3 py-2.5 text-xs font-semibold text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 text-accent-steel" />
                <span>Start Task</span>
              </button>
              <button
                type="button"
                onClick={() => onComplete(task)}
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-accent-terracotta px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Mark Done</span>
              </button>
            </div>
          )}

          {/* Secondary Controls: Edit & Delete */}
          <div className="flex items-center justify-between pt-2 border-t border-border-hairline text-xs">
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-accent-steel font-semibold transition-colors cursor-pointer"
            >
              <Edit2 className="h-3.5 w-3.5" />
              <span>Edit Details</span>
            </button>

            {!confirmDelete && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 text-ink-muted hover:text-danger font-semibold transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
