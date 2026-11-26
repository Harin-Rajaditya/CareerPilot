import React from "react";
import { AlertTriangle, AlertCircle, ArrowRight } from "lucide-react";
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
    <div
      data-testid="readiness-blockers"
      className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-warning-lightest text-warning">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-text-darkest">
              Biggest Blockers
            </h2>
            <p className="text-xs text-text-secondary">
              Skill gaps and preparation deficits restricting placement eligibility
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <span className="text-xs font-bold text-error bg-error-lightest border border-error/30 px-2.5 py-0.5 rounded-full">
              {criticalCount} Critical Gap{criticalCount > 1 ? "s" : ""}
            </span>
          )}
          <span className="text-xs font-semibold text-warning-foreground bg-warning-lightest border border-warning/30 px-2.5 py-0.5 rounded-full">
            {blockers.length} Items
          </span>
        </div>
      </div>

      {blockers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-success/30 bg-success-lightest/20 p-6 text-center text-xs text-success">
          No active blockers found! All evaluated dimensions are currently aligned with preparation benchmarks.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {blockers.map((blocker, index) => {
            const isCritical = blocker.includes("CRITICAL") || blocker.includes("gap 3") || blocker.includes("gap 4");
            return (
              <div
                key={index}
                data-testid={`blocker-item-${index}`}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                  isCritical
                    ? "border-error/30 bg-error-lightest/40 text-error-foreground"
                    : "border-warning/30 bg-warning-lightest/40 text-warning-foreground"
                }`}
              >
                <AlertCircle
                  className={`h-4 w-4 shrink-0 mt-0.5 ${
                    isCritical ? "text-error" : "text-warning"
                  }`}
                />
                <span className="font-semibold leading-relaxed">{blocker}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="pt-2 flex justify-end">
        <Link
          href="/skills"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
        >
          <span>View Detailed Skills & Benchmarks</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
