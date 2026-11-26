import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
} from "lucide-react";
import { DerivedRoadmapStage, DerivedRoadmapNode } from "@/types";
import { RoadmapNode } from "./RoadmapNode";
import { ProgressBar } from "@/components/ui/ProgressBar";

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
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);

  const isStageFullyComplete =
    stage.totalCount > 0 && stage.completedCount === stage.totalCount;

  return (
    <div className="rounded-2xl border border-border bg-surface shadow-2xs overflow-hidden transition-all duration-200">
      {/* Stage Header Accordion Button */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-surface hover:bg-surface-secondary/40 transition-colors cursor-pointer"
      >
        <div className="flex items-start gap-4">
          {/* Stage Number / Completion Badge */}
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold text-sm ${
              isStageFullyComplete
                ? "bg-success-lightest text-success border border-success/30"
                : stage.progress > 0
                ? "bg-accent-muted text-accent border border-accent/30"
                : "bg-surface-secondary text-text-muted border border-border"
            }`}
          >
            {isStageFullyComplete ? (
              <CheckCircle2 className="h-5 w-5 text-success" />
            ) : (
              `0${stage.stageNumber}`
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Stage 0{stage.stageNumber}
              </span>
              {isStageFullyComplete && (
                <span className="inline-flex items-center rounded-md bg-success-lightest px-2 py-0.2 text-[10px] font-bold text-success-foreground border border-success/20">
                  Stage Mastered
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-text-darkest mt-0.5">
              {stage.title}
            </h3>
            <p className="mt-1 text-xs text-text-secondary max-w-2xl leading-relaxed">
              {stage.description}
            </p>
          </div>
        </div>

        {/* Right side: Progress Bar & Toggle Indicator */}
        <div className="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-border-light">
          <div className="w-40 sm:w-48 text-right">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-text-muted flex items-center gap-1 text-[11px]">
                <Clock className="h-3 w-3" />
                {stage.estimatedHours} hrs
              </span>
              <span className="font-bold text-text-primary text-[11px]">
                {stage.completedCount} / {stage.totalCount} completed
              </span>
            </div>
            <ProgressBar
              value={stage.progress}
              size="sm"
              color={isStageFullyComplete ? "success" : stage.progress > 0 ? "accent" : "info"}
            />
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-light bg-surface-secondary text-text-muted">
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </div>
        </div>
      </button>

      {/* Stage Nodes Body */}
      {isExpanded && (
        <div className="p-5 sm:p-6 pt-2 sm:pt-2 border-t border-border-light bg-surface-secondary/20">
          {filteredNodes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
            <div className="py-6 text-center text-xs text-text-muted bg-surface rounded-xl border border-dashed border-border">
              <Layers className="h-4 w-4 mx-auto mb-1 text-text-muted" />
              <span>No milestones in Stage {stage.stageNumber} match the current filter.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
