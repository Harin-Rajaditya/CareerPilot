import React, { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Clock } from "lucide-react";
import type { DerivedRoadmapStage, DerivedRoadmapNode } from "@/types";
import { RoadmapNode } from "./RoadmapNode";

interface RoadmapStageProps {
  stage: DerivedRoadmapStage;
  filteredNodes: DerivedRoadmapNode[];
  selectedNodeId?: string;
  onSelectNode: (node: DerivedRoadmapNode) => void;
  onQuickComplete?: (node: DerivedRoadmapNode, e: React.MouseEvent) => void;
  onQuickStart?: (node: DerivedRoadmapNode, e: React.MouseEvent) => void;
  defaultExpanded?: boolean;
}

export function RoadmapStage({
  stage,
  filteredNodes,
  selectedNodeId,
  onSelectNode,
  onQuickComplete,
  onQuickStart,
  defaultExpanded = true,
}: RoadmapStageProps): React.JSX.Element {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const isComplete = stage.totalCount > 0 && stage.completedCount === stage.totalCount;

  return (
    <section className="border-b border-border-hairline py-5 first:pt-3 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsExpanded((expanded) => !expanded)}
        aria-expanded={isExpanded}
        className="grid w-full grid-cols-[42px_minmax(0,1fr)_auto] items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:gap-4"
      >
        <span
          className={"flex h-10 w-10 items-center justify-center rounded-md border font-display text-sm font-semibold tabular-nums " + (isComplete
            ? "border-accent-sage/30 bg-accent-sage-subtle text-accent-sage"
            : stage.progress > 0
              ? "border-accent-steel/25 bg-accent-steel-subtle text-accent-steel"
              : "border-border-hairline bg-surface text-ink-muted")}
        >
          {isComplete ? <CheckCircle2 className="h-5 w-5" aria-label="Stage complete" /> : String(stage.stageNumber).padStart(2, "0")}
        </span>

        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-micro text-ink-muted">STAGE {String(stage.stageNumber).padStart(2, "0")}</span>
            {isComplete && <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-sage">Completed</span>}
          </span>
          <span className="mt-1 block font-display text-base font-semibold tracking-[-0.02em] text-ink-primary sm:text-lg">
            {stage.title}
          </span>
          <span className="mt-1 block max-w-3xl text-xs leading-relaxed text-ink-secondary">
            {stage.description}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-3 sm:gap-5">
          <span className="hidden text-right sm:block">
            <span className="block font-display text-sm font-semibold tabular-nums text-ink-primary">
              {stage.completedCount}/{stage.totalCount}
            </span>
            <span className="mt-0.5 block text-[10px] text-ink-muted">milestones</span>
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted">
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </span>
        </span>
      </button>

      <div className="ml-[54px] mt-3 flex items-center gap-3 sm:ml-[58px]">
        <div className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-surface-subtle">
          <div
            className={"h-full rounded-full " + (isComplete ? "bg-accent-sage" : "bg-accent-steel")}
            style={{ width: stage.progress + "%" }}
          />
        </div>
        <span className="shrink-0 text-[11px] tabular-nums text-ink-muted">{stage.progress}%</span>
        <span className="hidden shrink-0 items-center gap-1 text-[11px] text-ink-muted md:inline-flex">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {stage.estimatedHours} hrs
        </span>
      </div>

      {isExpanded && (
        <div className="ml-[54px] mt-4 border-t border-border-hairline sm:ml-[58px]" data-testid={"roadmap-stage-" + stage.stageNumber}>
          {filteredNodes.length > 0 ? (
            <div className="divide-y divide-border-hairline">
              {filteredNodes.map((node) => (
                <RoadmapNode
                  key={node.id}
                  node={node}
                  isSelected={selectedNodeId === node.id}
                  onSelect={onSelectNode}
                  onQuickComplete={onQuickComplete}
                  onQuickStart={onQuickStart}
                />
              ))}
            </div>
          ) : (
            <p className="py-4 text-xs leading-relaxed text-ink-muted">
              No milestones in this stage match the selected filter.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
