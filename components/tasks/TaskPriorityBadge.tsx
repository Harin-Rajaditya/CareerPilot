import React from "react";
import { AlertCircle, ArrowUp, ArrowDown } from "lucide-react";
import type { TaskPriority } from "@/types";

interface TaskPriorityBadgeProps {
  priority: TaskPriority;
  showIcon?: boolean;
}

export function TaskPriorityBadge({
  priority,
  showIcon = false,
}: TaskPriorityBadgeProps): React.JSX.Element {
  const config = priority === "high"
    ? { label: "High", style: "text-accent-terracotta", Icon: AlertCircle }
    : priority === "medium"
      ? { label: "Medium", style: "text-accent-steel", Icon: ArrowUp }
      : { label: "Low", style: "text-ink-muted", Icon: ArrowDown };

  const Icon = config.Icon;

  return (
    <span className={"inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] " + config.style}>
      {showIcon && <Icon className="h-3 w-3" aria-hidden="true" />}
      {config.label}
    </span>
  );
}
