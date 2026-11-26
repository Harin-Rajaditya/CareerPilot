import React from "react";
import { ShieldCheck, AlertCircle, Info, CheckCircle2, XCircle } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ReadinessDimensionKey, ReadinessDimensionScore } from "@/types";

interface ReadinessCoverageProps {
  coverage: number;
  isProvisional: boolean;
  skillAssessmentCoverage: number;
  dimensions: Record<ReadinessDimensionKey, ReadinessDimensionScore>;
}

export function ReadinessCoverage({
  coverage,
  isProvisional,
  skillAssessmentCoverage,
  dimensions,
}: ReadinessCoverageProps): React.JSX.Element {
  const dimensionList: { key: ReadinessDimensionKey; name: string; weight: number }[] = [
    { key: "skills", name: "Technical Skills", weight: 40 },
    { key: "roadmap", name: "Roadmap Progress", weight: 20 },
    { key: "preparation", name: "Preparation Tasks", weight: 15 },
    { key: "interview", name: "Interview & Placement", weight: 15 },
    { key: "consistency", name: "Consistency History", weight: 10 },
  ];

  return (
    <div
      data-testid="readiness-coverage-card"
      className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-text-darkest">
              Data Coverage & Reliability
            </h2>
            {coverage === 100 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-success-lightest border border-success/30 px-2.5 py-0.5 text-xs font-semibold text-success">
                <ShieldCheck className="h-3.5 w-3.5" />
                100% Complete Data
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-xs font-semibold text-warning-foreground">
                <AlertCircle className="h-3.5 w-3.5" />
                Provisional Assessment ({coverage}% Coverage)
              </span>
            )}
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Readiness scores require at least 60% data coverage to be calculated. Full assessments require 100% active data.
          </p>
        </div>

        <div className="text-right">
          <div className="text-2xl font-black text-text-darkest">
            {coverage}%
          </div>
          <div className="text-[11px] text-text-muted">Total Data Coverage</div>
        </div>
      </div>

      <ProgressBar
        value={coverage}
        size="md"
        color={coverage === 100 ? "success" : coverage >= 60 ? "warning" : "error"}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2">
        {dimensionList.map((item) => {
          const dim = dimensions[item.key];
          const isAvail = dim?.isAvailable;

          return (
            <div
              key={item.key}
              data-testid={`coverage-dimension-${item.key}`}
              className={`rounded-xl border p-2.5 text-xs ${
                isAvail
                  ? "border-success/20 bg-success-lightest/40"
                  : "border-border bg-surface-secondary/40 text-text-muted"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold truncate">{item.name}</span>
                {isAvail ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                ) : (
                  <XCircle className="h-3.5 w-3.5 text-text-muted shrink-0" />
                )}
              </div>
              <div className="text-[10px] text-text-secondary">
                Weight: {item.weight}% • {isAvail ? "Active" : "No Data"}
              </div>
            </div>
          );
        })}
      </div>

      {/* Explicit Skill Assessment Coverage */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl bg-surface-secondary/50 border border-border p-3 text-xs">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-accent shrink-0" />
          <span className="text-text-secondary">
            Technical Skill Assessment Coverage:{" "}
            <strong className="text-text-darkest">
              {Math.round(skillAssessmentCoverage)}%
            </strong>{" "}
            of technical skills have been explicitly self-assessed.
          </span>
        </div>
        <div className="text-[11px] text-text-muted">
          Unassessed skills default to Basic (L2) baseline
        </div>
      </div>
    </div>
  );
}
