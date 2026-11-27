import React from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";

interface RoadmapConnectorProps {
  isCompleted?: boolean;
  stageNumber?: number;
}

export function RoadmapConnector({
  isCompleted = false,
  stageNumber,
}: RoadmapConnectorProps): React.JSX.Element {
  return (
    <div className="flex items-center gap-3 py-1 pl-5" aria-hidden="true">
      <span className={"h-5 w-px " + (isCompleted ? "bg-accent-sage" : "bg-border-hairline")} />
      {isCompleted ? (
        <CheckCircle2 className="h-3 w-3 text-accent-sage" />
      ) : (
        <ChevronDown className="h-3 w-3 text-ink-muted" />
      )}
      {stageNumber ? <span className="sr-only">After stage {stageNumber}</span> : null}
    </div>
  );
}
