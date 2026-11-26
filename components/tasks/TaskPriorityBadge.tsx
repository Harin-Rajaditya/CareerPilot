import React from "react";
import { AlertCircle, ArrowUp, ArrowDown } from "lucide-react";
import { TaskPriority } from "@/types";

interface TaskPriorityBadgeProps {
  priority: TaskPriority;
  showIcon?: boolean;
}

export function TaskPriorityBadge({
  priority,
  showIcon = true,
}: TaskPriorityBadgeProps): React.JSX.Element {
  switch (priority) {
    case "high":
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-danger-lightest px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-danger border border-danger/20">
          {showIcon && <AlertCircle className="h-3 w-3" />}
          <span>High</span>
        </span>
      );
    case "medium":
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-warning-lightest px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-warning-foreground border border-warning/30">
          {showIcon && <ArrowUp className="h-3 w-3" />}
          <span>Medium</span>
        </span>
      );
    case "low":
    default:
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-surface-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-text-muted border border-border">
          {showIcon && <ArrowDown className="h-3 w-3" />}
          <span>Low</span>
        </span>
      );
  }
}
