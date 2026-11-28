import React from "react";
import { AlertCircle, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ReadinessBlockersProps {
  blockers: string[];
  criticalCount: number;
}

export function ReadinessBlockers({
  blockers,
  criticalCount,
}: ReadinessBlockersProps): React.JSX.Element {
  return (
    <section data-testid="readiness-blockers" className="space-y-3 border-y border-border-hairline py-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-micro text-ink-muted">GAPS TO ADDRESS</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">Current blockers</h2>
        </div>
        <div className="text-right">
          {criticalCount > 0 && (
            <p className="text-xs font-semibold text-accent-terracotta">
              {criticalCount} critical {criticalCount === 1 ? "gap" : "gaps"}
            </p>
          )}
          <p className="text-[11px] tabular-nums text-ink-muted">{blockers.length} items</p>
        </div>
      </div>

      {blockers.length === 0 ? (
        <p className="border-y border-dashed border-border-hairline py-5 text-xs leading-relaxed text-ink-secondary">
          No active blockers were identified by the current evaluation.
        </p>
      ) : (
        <ul className="divide-y divide-border-hairline border-y border-border-hairline">
          {blockers.map((blocker, index) => {
            const isCritical = blocker.includes("CRITICAL") || blocker.includes("gap 3") || blocker.includes("gap 4");
            return (
              <li
                key={index}
                data-testid={"blocker-item-" + index}
                className="flex items-start gap-2.5 py-3"
              >
                {isCritical ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent-terracotta" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                )}
                <span className={"text-xs leading-relaxed " + (isCritical ? "font-semibold text-accent-terracotta" : "text-ink-secondary")}>{blocker}</span>
              </li>
            );
          })}
        </ul>
      )}

      <div className="flex justify-end pt-1">
        <Link
          href="/skills"
          className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
        >
          View skill benchmarks
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
