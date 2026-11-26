import React from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  Calendar,
  Compass,
  AlertTriangle,
  Play,
  RotateCcw,
  Edit2,
  Trash2,
  ChevronRight,
} from "lucide-react";
import { PreparationTask, RoadmapTemplate } from "@/types";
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

  const dueDateInfo = formatDueDate(task.dueDate);
  const formattedEffort = formatEstimatedMinutes(task.estimatedMinutes);

  const roadmapNode = findRoadmapNodeById(task.roadmapNodeId, roadmapTemplate);

  return (
    <div
      onClick={() => onSelect(task)}
      className={`group relative flex flex-col justify-between rounded-xl border p-4 transition-all duration-150 cursor-pointer ${
        isCompleted
          ? "border-border/60 bg-surface/60 opacity-80 hover:opacity-100 hover:border-border"
          : isInProgress
          ? "border-accent/40 bg-accent-muted/5 hover:border-accent hover:shadow-xs"
          : "border-border bg-surface hover:border-border-dark hover:shadow-xs"
      }`}
    >
      <div>
        {/* Top Meta Row: Checkbox + Priority + Due Date */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-start gap-3 min-w-0">
            {/* Status toggle button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (isCompleted) {
                  onReopen(task, e);
                } else {
                  onComplete(task, e);
                }
              }}
              aria-label={isCompleted ? "Mark task as incomplete" : "Mark task as completed"}
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-150 cursor-pointer ${
                isCompleted
                  ? "border-success bg-success text-white shadow-2xs"
                  : isInProgress
                  ? "border-accent bg-accent-muted text-accent hover:bg-accent hover:text-white"
                  : "border-border-dark bg-surface hover:border-accent hover:bg-accent-muted/20"
              }`}
            >
              {isCompleted ? (
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              ) : isInProgress ? (
                <span className="h-2 w-2 rounded-full bg-accent" />
              ) : null}
            </button>

            {/* Title and Category */}
            <div className="min-w-0">
              <h3
                className={`text-sm font-semibold transition-colors line-clamp-2 ${
                  isCompleted
                    ? "text-text-muted line-through"
                    : "text-text-darkest group-hover:text-accent"
                }`}
              >
                {task.title}
              </h3>

              {task.description && (
                <p className="mt-1 text-xs text-text-secondary line-clamp-2 leading-relaxed">
                  {task.description}
                </p>
              )}
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-1.5">
            <TaskPriorityBadge priority={task.priority} />
          </div>
        </div>

        {/* Badges / Meta row */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
          {/* Category */}
          <span className="inline-flex items-center rounded-md bg-surface-secondary border border-border px-2 py-0.5 text-text-secondary font-medium">
            {task.category}
          </span>

          {/* Status badge if in progress */}
          {isInProgress && (
            <span className="inline-flex items-center gap-1 rounded-md bg-accent-muted px-2 py-0.5 text-accent font-semibold border border-accent/20">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
              </span>
              <span>In Progress</span>
            </span>
          )}

          {/* Due date badge */}
          {task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium border ${
                dueDateInfo.isOverdue
                  ? "bg-danger-lightest text-danger border-danger/20"
                  : dueDateInfo.isToday
                  ? "bg-accent-muted text-accent border-accent/20 font-semibold"
                  : "bg-surface-secondary text-text-muted border-border"
              }`}
            >
              {dueDateInfo.isOverdue ? (
                <AlertTriangle className="h-3 w-3" />
              ) : (
                <Calendar className="h-3 w-3" />
              )}
              <span>{dueDateInfo.label}</span>
            </span>
          )}

          {/* Estimated minutes */}
          {formattedEffort && (
            <span className="inline-flex items-center gap-1 text-text-muted">
              <Clock className="h-3 w-3" />
              <span>{formattedEffort}</span>
            </span>
          )}

          {/* Connected Roadmap milestone chip */}
          {task.roadmapNodeId && (
            <Link
              href={`/roadmap?node=${task.roadmapNodeId}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-md bg-info-lightest/40 text-info border border-info/30 px-2 py-0.5 text-[11px] font-medium hover:underline hover:bg-info-lightest transition-colors"
            >
              <Compass className="h-3 w-3" />
              <span>Milestone</span>
            </Link>
          )}

          {/* Roadmap Association */}
          {roadmapNode && (
            <span className="inline-flex items-center gap-1 rounded-md bg-info-lightest text-info-foreground border border-info/20 px-2 py-0.5 font-medium">
              <Compass className="h-3 w-3 text-info" />
              <span className="truncate max-w-[140px] sm:max-w-[200px]">
                {roadmapNode.title}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Bottom Footer Actions */}
      <div className="mt-3.5 flex items-center justify-between pt-3 border-t border-border-light text-xs">
        <div className="flex items-center gap-2">
          {/* Quick Action: Start */}
          {!isCompleted && !isInProgress && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStart(task, e);
              }}
              className="inline-flex items-center gap-1 rounded-md bg-surface-secondary px-2 py-1 text-[11px] font-semibold text-text-primary hover:bg-accent-muted hover:text-accent transition-colors cursor-pointer"
            >
              <Play className="h-3 w-3" />
              <span>Start</span>
            </button>
          )}

          {/* Quick Action: Reopen */}
          {isCompleted && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReopen(task, e);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-secondary hover:text-accent transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reopen</span>
            </button>
          )}

          {/* Edit */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task, e);
            }}
            aria-label={`Edit task ${task.title}`}
            className="flex h-6 w-6 items-center justify-center rounded-md text-text-muted hover:bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <Edit2 className="h-3.5 w-3.5" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task, e);
            }}
            aria-label={`Delete task ${task.title}`}
            className="flex h-6 w-6 items-center justify-center rounded-md text-text-muted hover:bg-danger-lightest hover:text-danger transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center text-[11px] font-semibold text-text-muted group-hover:text-accent transition-colors">
          <span>Details</span>
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </div>
  );
}
