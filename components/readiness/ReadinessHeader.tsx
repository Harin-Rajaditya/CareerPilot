import React from "react";
import { ShieldCheck, AlertCircle } from "lucide-react";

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
  const formattedTime = new Date(calculatedAt).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header className="flex flex-col gap-4 border-b border-border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between" data-testid="readiness-header">
      <div className="min-w-0">
        <p className="font-micro text-ink-muted">PLACEMENT DIAGNOSTIC</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
          Readiness report
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          A deterministic assessment across technical skills, roadmap coverage, preparation execution, interview readiness and consistency.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted">
          <span>Target role: <strong className="font-semibold text-ink-secondary">{targetRole}</strong></span>
          <span aria-hidden="true">·</span>
          {isProvisional ? (
            <span className="inline-flex items-center gap-1 text-ink-secondary" data-testid="provisional-badge">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Provisional · {dataCoverage}% data coverage
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-accent-sage" data-testid="full-coverage-badge">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              All dimensions available · 100% coverage
            </span>
          )}
        </div>
      </div>
      <div className="shrink-0 text-xs text-ink-muted sm:text-right">
        <p>Calculated</p>
        <p className="mt-1 font-medium text-ink-secondary">{formattedTime}</p>
      </div>
    </header>
  );
}
