import React from "react";
import { Sparkles, ShieldCheck, AlertCircle, Compass } from "lucide-react";

interface ReadinessHeaderProps {
  targetRole: string;
  isProvisional: boolean;
  dataCoverage: number;
  calculatedAt: string;
}

export function ReadinessHeader({
  targetRole,
  isProvisional,
  dataCoverage,
  calculatedAt,
}: ReadinessHeaderProps): React.JSX.Element {
  const formattedTime = new Date(calculatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Placement Intelligence</span>
          </span>

          <span
            data-testid="target-role-badge"
            className="inline-flex items-center rounded-full bg-surface-secondary border border-border px-2.5 py-0.5 text-xs font-medium text-text-secondary"
          >
            {targetRole}
          </span>

          {isProvisional ? (
            <span
              data-testid="provisional-badge"
              className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-[11px] font-semibold text-warning-foreground"
            >
              <AlertCircle className="h-3 w-3" />
              <span>Provisional ({dataCoverage}% Data Coverage)</span>
            </span>
          ) : (
            <span
              data-testid="full-coverage-badge"
              className="inline-flex items-center gap-1 rounded-full bg-success-lightest border border-success/30 px-2.5 py-0.5 text-[11px] font-semibold text-success"
            >
              <ShieldCheck className="h-3 w-3" />
              <span>Full Assessment (100% Coverage)</span>
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-text-darkest sm:text-3xl">
          Placement Readiness Assessment
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Deterministic evaluation across 5 preparation dimensions: Technical Skills (40), Roadmap Coverage (20), Preparation Tasks (15), Interview (15), and Consistency (10).
        </p>
      </div>

      <div className="text-left sm:text-right text-xs text-text-muted shrink-0">
        <div>Evaluated on</div>
        <div className="font-semibold text-text-secondary mt-0.5">{formattedTime}</div>
      </div>
    </div>
  );
}
