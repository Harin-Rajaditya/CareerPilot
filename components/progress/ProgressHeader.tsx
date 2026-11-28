import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, AlertCircle } from "lucide-react";

interface ProgressHeaderProps {
  targetRole: string;
  isProvisional: boolean;
  dataCoverage: number;
  calculatedAt?: string;
  hasNumericScore?: boolean;
}

export function ProgressHeader({
  targetRole,
  isProvisional,
  dataCoverage,
  calculatedAt,
  hasNumericScore = true,
}: ProgressHeaderProps): React.JSX.Element {
  const formattedDate = calculatedAt
    ? new Date(calculatedAt).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Today";

  return (
    <header className="flex flex-col gap-4 border-b border-border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between" data-testid="progress-header">
      <div className="min-w-0">
        <p className="font-micro text-ink-muted">PREPARATION ANALYTICS</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
          Preparation progress
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Follow cumulative curriculum completion and preparation execution for{" "}
          <strong className="font-semibold text-ink-primary">{targetRole}</strong>.
          This activity measure is separate from Placement Readiness.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted">
          {!hasNumericScore ? (
            <span className="inline-flex items-center gap-1.5 text-accent-terracotta" data-testid="progress-insufficient-coverage">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Insufficient coverage · {dataCoverage}% evidence
            </span>
          ) : isProvisional ? (
            <span className="inline-flex items-center gap-1.5 text-ink-secondary" data-testid="progress-provisional">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Provisional · {dataCoverage}% evidence coverage
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-accent-sage" data-testid="progress-full-coverage">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              All dimensions available
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Calculated {formattedDate}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/readiness"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border-hairline px-3 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
        >
          Placement readiness
        </Link>
        <Link
          href="/roadmap"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-accent-terracotta px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
        >
          Continue roadmap
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
