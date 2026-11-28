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
    <section data-testid="interview-ready-gate" className="space-y-4 border-y border-border-hairline py-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-micro text-ink-muted">ELIGIBILITY CHECKLIST</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Interview Ready gate</h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-secondary">
            An 80+ score is necessary but not sufficient. All five mandatory conditions must pass before Interview Ready status is granted.
          </p>
        </div>
        <div className={"inline-flex items-center gap-1.5 text-xs font-semibold " + (isEligible ? "text-accent-sage" : "text-ink-secondary")}>
          {isEligible ? (
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Lock className="h-4 w-4" aria-hidden="true" />
          )}
          {isEligible ? "All five gates passed" : `${gate.blockers.length} ${gate.blockers.length === 1 ? "gate" : "gates"} unmet`}
        </div>
      </div>

      {isHighScorer && !isEligible && (
        <div className="flex items-start gap-2 border-l-2 border-accent-terracotta bg-accent-terracotta/10 px-3 py-2.5 text-xs text-ink-primary">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent-terracotta" aria-hidden="true" />
          <span>Score is 80+ but tier is held at Advanced until every eligibility condition passes.</span>
        </div>
      )}

      <div className="divide-y divide-border-hairline border-y border-border-hairline bg-surface">
        {gate.conditions.map((condition, index) => {
          const passed = condition.passed;
          return (
            <article
              key={condition.id}
              data-testid={"gate-condition-" + condition.id}
              className="grid gap-2 px-3 py-3 sm:grid-cols-[minmax(180px,0.9fr)_minmax(0,1.5fr)_auto] sm:items-center sm:gap-4 sm:px-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-micro tabular-nums text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
                {passed ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-sage" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                )}
                <h3 className="text-xs font-semibold text-ink-primary">{condition.label}</h3>
              </div>
              <div className="min-w-0">
                {condition.reason && <p className="text-[11px] leading-relaxed text-ink-secondary">{condition.reason}</p>}
                <p className="mt-1 text-[10px] text-ink-muted">
                  Required: {condition.requiredValue} <span aria-hidden="true">·</span> Actual: <strong className="font-semibold text-ink-secondary">{condition.currentValue}</strong>
                </p>
              </div>
              <span className={"text-[10px] font-semibold uppercase tracking-[0.08em] sm:text-right " + (passed ? "text-accent-sage" : "text-ink-muted")}>
                {passed ? "Passed" : "Unmet"}
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
