import React from "react";
import { CheckCircle2, TrendingUp, Sparkles } from "lucide-react";

interface ReadinessStrengthsProps {
  strengths: string[];
}

export function ReadinessStrengths({
  strengths,
}: ReadinessStrengthsProps): React.JSX.Element {
  return (
    <div
      data-testid="readiness-strengths"
      className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-success-lightest text-success">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-text-darkest">
              Biggest Strengths
            </h2>
            <p className="text-xs text-text-secondary">
              Competencies and execution areas meeting or exceeding target benchmarks
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold text-success bg-success-lightest border border-success/30 px-2.5 py-0.5 rounded-full">
          {strengths.length} Highlights
        </span>
      </div>

      {strengths.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-text-muted">
          No demonstrated strengths recorded yet. Complete skill self-assessments or roadmap nodes to register verified strengths.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {strengths.map((strength, index) => (
            <div
              key={index}
              data-testid={`strength-item-${index}`}
              className="flex items-center gap-2.5 rounded-xl border border-success/20 bg-success-lightest/40 p-3 text-xs"
            >
              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
              <span className="font-semibold text-text-darkest">{strength}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
