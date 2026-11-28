import React from "react";
import { CheckCircle2 } from "lucide-react";

interface ReadinessStrengthsProps {
  strengths: string[];
}

export function ReadinessStrengths({ strengths }: ReadinessStrengthsProps): React.JSX.Element {
  return (
    <section data-testid="readiness-strengths" className="space-y-3 border-y border-border-hairline py-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-micro text-ink-muted">EVALUATION SIGNALS</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">Current strengths</h2>
        </div>
        <span className="text-xs tabular-nums text-ink-muted">{strengths.length} highlights</span>
      </div>

      {strengths.length === 0 ? (
        <p className="border-y border-dashed border-border-hairline py-5 text-xs leading-relaxed text-ink-muted">
          No strength signals have been identified by the current evaluation yet. Review skill levels and complete roadmap milestones to build stronger supporting evidence.
        </p>
      ) : (
        <ul className="divide-y divide-border-hairline border-y border-border-hairline">
          {strengths.map((strength, index) => (
            <li key={index} data-testid={"strength-item-" + index} className="flex items-start gap-2.5 py-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-sage" aria-hidden="true" />
              <span className="text-xs font-medium leading-relaxed text-ink-primary">{strength}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
