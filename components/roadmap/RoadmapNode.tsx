import React from "react";
import { ArrowUpRight, Check, Clock, Lock, Play, RotateCcw } from "lucide-react";
import type { DerivedRoadmapNode } from "@/types";

interface RoadmapNodeProps {
  node: DerivedRoadmapNode;
  isSelected?: boolean;
  onSelect: (node: DerivedRoadmapNode) => void;
  onQuickComplete?: (node: DerivedRoadmapNode, e: React.MouseEvent) => void;
  onQuickStart?: (node: DerivedRoadmapNode, e: React.MouseEvent) => void;
}

const statusCopy: Record<DerivedRoadmapNode["status"], string> = {
  completed: "Completed",
  "in-progress": "In progress",
  available: "Available",
  locked: "Locked",
};

export function RoadmapNode({
  node,
  isSelected = false,
  onSelect,
  onQuickComplete,
  onQuickStart,
}: RoadmapNodeProps): React.JSX.Element {
  const statusStyle: Record<DerivedRoadmapNode["status"], string> = {
    completed: "bg-accent-sage",
    "in-progress": "bg-accent-steel",
    available: "bg-ink-muted",
    locked: "bg-border-hairline",
  };

  return (
    <article
      className={"grid grid-cols-[18px_minmax(0,1fr)] gap-3 py-4 transition-colors sm:grid-cols-[18px_minmax(0,1fr)_auto] sm:gap-4 " + (isSelected ? "bg-accent-steel-subtle/50" : "")}
      data-testid={"roadmap-node-" + node.id}
      data-node-status={node.status}
    >
      <span className="flex justify-center pt-1.5">
        <span
          className={"h-2.5 w-2.5 rounded-full ring-4 ring-surface " + statusStyle[node.status]}
          aria-label={statusCopy[node.status]}
          title={statusCopy[node.status]}
        />
      </span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <button
            type="button"
            onClick={() => onSelect(node)}
            className="text-left text-sm font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            aria-label={"View details for " + node.title}
          >
            {node.title}
          </button>
          <span className={"font-micro " + (
            node.isCompleted ? "text-accent-sage" :
            node.isInProgress ? "text-accent-steel" :
            node.isAvailable ? "text-ink-secondary" : "text-ink-muted"
          )}>
            {statusCopy[node.status]}
          </span>
        </div>

        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-ink-secondary">
          {node.description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {node.estimatedHours} hrs
          </span>
          {node.resources.length > 0 && (
            <span>
              {node.resources.length} learning {node.resources.length === 1 ? "resource" : "resources"}
            </span>
          )}
          {node.keyTopics?.slice(0, 2).map((topic, index) => (
            <span key={topic + index} className="border-l border-border-hairline pl-2">{topic}</span>
          ))}
          {node.keyTopics && node.keyTopics.length > 2 && (
            <span>+{node.keyTopics.length - 2} topics</span>
          )}
          {node.isLocked && node.unmetPrerequisites.length > 0 && (
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {node.unmetPrerequisites.length} prerequisite{node.unmetPrerequisites.length === 1 ? "" : "s"} remaining
            </span>
          )}
        </div>
      </div>

      <div className="col-start-2 flex flex-wrap items-center gap-2 sm:col-start-auto sm:justify-end">
        {node.isAvailable && onQuickStart && (
          <button
            type="button"
            onClick={(event) => onQuickStart(node, event)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border-hairline px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent-steel hover:bg-accent-steel-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            Start
          </button>
        )}
        {node.isInProgress && onQuickComplete && (
          <button
            type="button"
            onClick={(event) => onQuickComplete(node, event)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-accent-sage-subtle px-3 py-1.5 text-xs font-semibold text-accent-sage transition-colors hover:bg-accent-sage hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Mark complete
          </button>
        )}
        {node.isCompleted && (
          <button
            type="button"
            onClick={() => onSelect(node)}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Review
          </button>
        )}
        {node.isLocked && (
          <button
            type="button"
            onClick={() => onSelect(node)}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
