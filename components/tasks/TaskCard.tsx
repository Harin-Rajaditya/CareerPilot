import React from "react";
import Link from "next/link";
import { Check, Clock, Calendar, Compass, Play, RotateCcw, Edit2, Trash2, ArrowUpRight } from "lucide-react";
import type { PreparationTask, RoadmapTemplate } from "@/types";
import { TaskPriorityBadge } from "./TaskPriorityBadge";
import { formatDueDate, formatEstimatedMinutes, findRoadmapNodeById } from "@/lib/tasks";

interface TaskCardProps {
  task: PreparationTask;
  roadmapTemplate?: RoadmapTemplate | null;
  onSelect: (task: PreparationTask) => void;
  onComplete: (task: PreparationTask, e: React.MouseEvent) => void;
  onReopen: (task: PreparationTask, e: React.MouseEvent) => void;
  onStart: (task: PreparationTask, e: React.MouseEvent) => void;
  onEdit: (task: PreparationTask, e: React.MouseEvent) => void;
  onDelete: (task: PreparationTask, e: React.MouseEvent) => void;
}

export function TaskCard({
  task,
  roadmapTemplate,
  onSelect,
  onComplete,
  onReopen,
  onStart,
  onEdit,
  onDelete,
}: TaskCardProps): React.JSX.Element {
  const isCompleted = task.status === "completed";
  const isInProgress = task.status === "in-progress";
  const dueInfo = formatDueDate(task.dueDate);
  const dueStyle = !isCompleted && dueInfo.isOverdue
    ? "text-accent-terracotta"
    : dueInfo.isToday && !isCompleted
      ? "text-accent-steel"
      : "text-ink-muted";
  const effort = formatEstimatedMinutes(task.estimatedMinutes);
  const roadmapNode = findRoadmapNodeById(task.roadmapNodeId, roadmapTemplate);

  return (
    <article
      className="grid min-w-0 grid-cols-1 gap-3 p-3.5 transition-colors hover:bg-surface-subtle/40 sm:grid-cols-[minmax(0,1fr)_150px_100px_auto] sm:items-center sm:gap-4 sm:px-3 sm:py-4"
      data-testid={"task-row-" + task.id}
      data-task-status={task.status}
    >
      <div className="flex min-w-0 items-start gap-3">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            if (isCompleted) onReopen(task, event);
            else onComplete(task, event);
          }}
          aria-label={isCompleted ? "Mark " + task.title + " as incomplete" : "Mark " + task.title + " as completed"}
          aria-pressed={isCompleted}
          className={"mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:h-8 sm:w-8 " + (isCompleted
            ? "border-accent-sage bg-accent-sage text-white"
            : "border-border-hairline bg-surface text-transparent hover:border-accent-sage hover:text-accent-sage")}
        >
          {isCompleted && <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />}
        </button>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => onSelect(task)}
            className={"block max-w-full text-left text-sm font-semibold leading-snug underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary " + (isCompleted ? "text-ink-muted line-through" : "text-ink-primary")}
          >
            {task.title}
          </button>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
              {task.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-ink-muted">
            <span>{task.category}</span>
            {effort && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {effort}
              </span>
            )}
            {roadmapNode && task.roadmapNodeId && (
              <Link
                href={"/roadmap?node=" + encodeURIComponent(task.roadmapNodeId)}
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1 text-accent-steel underline-offset-2 hover:underline"
              >
                <Compass className="h-3 w-3" aria-hidden="true" />
                {roadmapNode.title}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:block">
        <div className="flex items-center gap-1.5 text-xs">
          {task.dueDate && <Calendar className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />}
          <span className={"font-medium " + dueStyle}>
            {task.dueDate ? dueInfo.label : "No due date"}
          </span>
        </div>
        {isInProgress && <span className="mt-1 inline-block text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-steel">In progress</span>}
        {isCompleted && <span className="mt-1 inline-block text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-sage">Completed</span>}
      </div>

      <div className="flex items-center gap-2 sm:justify-start">
        <TaskPriorityBadge priority={task.priority} />
      </div>

      <div className="flex items-center gap-1 border-t border-border-hairline pt-2 sm:border-0 sm:pt-0 sm:justify-end">
        {!isCompleted && !isInProgress && (
          <button
            type="button"
            onClick={(event) => onStart(task, event)}
            className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold text-ink-secondary hover:bg-accent-steel-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Start
          </button>
        )}
        {isCompleted && (
          <button
            type="button"
            onClick={(event) => onReopen(task, event)}
            className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-ink-muted hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reopen
          </button>
        )}
        <button
          type="button"
          onClick={(event) => onEdit(task, event)}
          aria-label={"Edit task " + task.title}
          className="flex h-11 w-11 items-center justify-center rounded-md text-ink-muted hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:h-8 sm:w-8"
        >
          <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={(event) => onDelete(task, event)}
          aria-label={"Delete task " + task.title}
          className="flex h-11 w-11 items-center justify-center rounded-md text-ink-muted hover:bg-accent-terracotta/10 hover:text-accent-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:h-8 sm:w-8"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onSelect(task)}
          aria-label={"View task details for " + task.title}
          className="flex h-11 w-11 items-center justify-center rounded-md text-ink-muted hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:h-8 sm:w-8"
        >
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
