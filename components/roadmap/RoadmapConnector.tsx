import React from "react";

interface RoadmapConnectorProps {
  isCompleted?: boolean;
  stageNumber?: number;
}

export function RoadmapConnector({
  isCompleted = false,
  stageNumber,
}: RoadmapConnectorProps): React.JSX.Element {
  return (
    <div className="flex w-10 items-center justify-center py-1.5" aria-hidden="true">
      <span
        className={
          "w-0.5 h-7 rounded-full " +
          (isCompleted ? "bg-accent-sage" : "bg-border-hairline")
        }
      />
      {stageNumber ? <span className="sr-only">After stage {stageNumber}</span> : null}
    </div>
  );
}
