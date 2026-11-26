import React from "react";
import { CheckCircle2, XCircle, ShieldCheck, Lock, AlertTriangle } from "lucide-react";
import { ReadinessGateResult } from "@/types";

interface ReadinessGateBlockersProps {
  gate: ReadinessGateResult;
  score: number;
}

export function ReadinessGateBlockers({
  gate,
  score,
}: ReadinessGateBlockersProps): React.JSX.Element {
  const isEligible = gate.isEligible;
  const isHighScorer = score >= 80;

  return (
    <div
      data-testid="interview-ready-gate"
      className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-text-darkest">
              Interview Ready Gate Criteria
            </h2>
            {isEligible ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-success-lightest border border-success/30 px-2.5 py-0.5 text-xs font-semibold text-success">
                <ShieldCheck className="h-3.5 w-3.5" />
                All Gates Passed
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-xs font-semibold text-warning-foreground">
                <Lock className="h-3.5 w-3.5" />
                {gate.blockers.length} Gate(s) Blocking
              </span>
            )}
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Reaching 80+ points alone does not confer Interview Ready status. All 5 criteria below must strictly pass.
          </p>
        </div>

        {isHighScorer && !isEligible && (
          <div className="text-xs font-semibold text-warning-foreground bg-warning-lightest border border-warning/30 px-3 py-1.5 rounded-xl shrink-0">
            Score is 80+ but tier clamped to Advanced
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {gate.conditions.map((condition) => {
          const passed = condition.passed;
          return (
            <div
              key={condition.id}
              data-testid={`gate-condition-${condition.id}`}
              className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                passed
                  ? "border-success/20 bg-success-lightest/40"
                  : "border-border bg-surface-secondary/40"
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {passed ? (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                ) : (
                  <XCircle className="h-4 w-4 text-warning" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold text-text-darkest truncate">
                    {condition.label}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      passed
                        ? "bg-success-lightest text-success"
                        : "bg-surface-secondary text-text-muted"
                    }`}
                  >
                    {passed ? "PASSED" : "UNMET"}
                  </span>
                </div>

                {condition.reason && (
                  <p className="text-[11px] text-text-secondary mt-1">
                    {condition.reason}
                  </p>
                )}

                <div className="mt-2 flex items-center justify-between text-[11px] border-t border-border-light pt-1.5 text-text-muted">
                  <span>Requirement: {condition.requiredValue}</span>
                  <span
                    className={`font-semibold ${
                      passed ? "text-success" : "text-warning-foreground"
                    }`}
                  >
                    Actual: {condition.currentValue}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!isEligible && gate.blockers.length > 0 && (
        <div
          data-testid="gate-blockers-summary"
          className="rounded-xl border border-warning/30 bg-warning-lightest/50 p-4 space-y-2 text-xs text-warning-foreground"
        >
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
            <span>Why You Are Not Interview Ready:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-[11px] pl-1">
            {gate.blockers.map((blocker, index) => (
              <li key={index} className="leading-relaxed">
                {blocker}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
