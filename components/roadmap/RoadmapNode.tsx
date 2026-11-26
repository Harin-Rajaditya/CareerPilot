import React from "react";
import {
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { DerivedRoadmapNode } from "@/types";

interface RoadmapNodeProps {
  node: DerivedRoadmapNode;
  isSelected?: boolean;
  onSelect: (node: DerivedRoadmapNode) => void;
  onQuickComplete?: (node: DerivedRoadmapNode, e: React.MouseEvent) => void;
  onQuickStart?: (node: DerivedRoadmapNode, e: React.MouseEvent) => void;
}

export function RoadmapNode({
  node,
  isSelected = false,
  onSelect,
  onQuickComplete,
  onQuickStart,
}: RoadmapNodeProps): React.JSX.Element {
  const getStatusBadge = () => {
    switch (node.status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-success-lightest px-2 py-0.5 text-[11px] font-semibold text-success-foreground border border-success/20">
            <CheckCircle2 className="h-3 w-3 text-success" />
            <span>Completed</span>
          </span>
        );
      case "in-progress":
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-accent-muted px-2 py-0.5 text-[11px] font-semibold text-accent border border-accent/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span>In Progress</span>
          </span>
        );
      case "available":
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-info-lightest px-2 py-0.5 text-[11px] font-semibold text-info-foreground border border-info/20">
            <Unlock className="h-3 w-3 text-info" />
            <span>Ready to Start</span>
          </span>
        );
      case "locked":
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-text-muted border border-border">
            <Lock className="h-3 w-3 text-text-muted" />
            <span>Locked</span>
          </span>
        );
    }
  };

  const getNodeStyles = () => {
    if (isSelected) {
      return "border-accent ring-2 ring-accent/20 bg-accent-muted/10 shadow-xs";
    }
    if (node.isCompleted) {
      return "border-border hover:border-success/40 bg-surface hover:shadow-xs";
    }
    if (node.isInProgress) {
      return "border-accent/40 bg-accent-muted/5 hover:border-accent hover:shadow-xs";
    }
    if (node.isAvailable) {
      return "border-border hover:border-info/40 bg-surface hover:shadow-xs";
    }
    // locked
    return "border-border/60 bg-surface/60 opacity-80 hover:opacity-100 hover:border-border";
  };

  return (
    <div
      onClick={() => onSelect(node)}
      className={`group relative flex flex-col justify-between rounded-xl border p-4 transition-all duration-150 cursor-pointer ${getNodeStyles()}`}
    >
      <div>
        {/* Header row: Status badge + Hours */}
        <div className="flex items-center justify-between gap-2 mb-2">
          {getStatusBadge()}
          <span className="flex items-center gap-1 text-[11px] font-medium text-text-muted">
            <Clock className="h-3 w-3" />
            {node.estimatedHours} hrs
          </span>
        </div>

        {/* Node Title */}
        <h4 className="text-sm font-semibold text-text-darkest group-hover:text-accent transition-colors line-clamp-1">
          {node.title}
        </h4>

        {/* Short Description */}
        <p className="mt-1 text-xs text-text-secondary leading-relaxed line-clamp-2">
          {node.description}
        </p>

        {/* Key Topics preview */}
        {node.keyTopics && node.keyTopics.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {node.keyTopics.slice(0, 2).map((topic, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-sm bg-surface-secondary border border-border-light px-1.5 py-0.5 text-[10px] text-text-muted"
              >
                {topic}
              </span>
            ))}
            {node.keyTopics.length > 2 && (
              <span className="text-[10px] text-text-muted self-center">
                +{node.keyTopics.length - 2} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer / Action row */}
      <div className="mt-3.5 flex items-center justify-between pt-3 border-t border-border-light text-xs">
        <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
          {node.resources.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <BookOpen className="h-3 w-3 text-text-muted" />
              <span>{node.resources.length} resources</span>
            </span>
          )}
          {node.isLocked && node.unmetPrerequisites.length > 0 && (
            <span className="text-warning text-[10px] font-medium">
              • Prereq required
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {node.isAvailable && onQuickStart && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickStart(node, e);
              }}
              className="rounded-md bg-info-lightest px-2 py-1 text-[11px] font-semibold text-info-foreground hover:bg-info/20 transition-colors cursor-pointer"
            >
              Start
            </button>
          )}

          {node.isInProgress && onQuickComplete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickComplete(node, e);
              }}
              className="rounded-md bg-accent px-2 py-1 text-[11px] font-semibold text-accent-foreground hover:bg-accent-dark transition-colors cursor-pointer shadow-2xs"
            >
              Mark Done
            </button>
          )}

          <div className="flex items-center text-[11px] font-semibold text-text-muted group-hover:text-accent transition-colors">
            <span>Details</span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
