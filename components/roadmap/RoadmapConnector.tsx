import React from "react";
import { ArrowDown, CheckCircle2 } from "lucide-react";

interface RoadmapConnectorProps {
  isCompleted?: boolean;
  stageNumber?: number;
}

export function RoadmapConnector({
  isCompleted = false,
}: RoadmapConnectorProps): React.JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div
        className={`h-6 w-0.5 transition-colors ${
          isCompleted ? "bg-success" : "bg-border"
        }`}
      />
      <div
        className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
          isCompleted
            ? "border-success bg-success-lightest text-success shadow-xs"
            : "border-border bg-surface text-text-muted"
        }`}
      >
        {isCompleted ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )}
      </div>
      <div
        className={`h-6 w-0.5 transition-colors ${
          isCompleted ? "bg-success" : "bg-border"
        }`}
      />
    </div>
  );
}
