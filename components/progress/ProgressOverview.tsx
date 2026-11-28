import React from "react";
import { Info, Map, CheckSquare, Layers, CircleHelp, AlertCircle } from "lucide-react";
import { PreparationProgressEvaluation, ProgressBand } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PROGRESS_BAND_CONFIG } from "@/lib/progress";

interface ProgressOverviewProps {
  evaluation: PreparationProgressEvaluation;
}

const DIMENSIONS = [
  {
    key: "roadmap" as const,
    title: "Roadmap progress",
    subtitle: "Completed milestones across the selected career curriculum",
    weight: "50%",
    max: 50,
    Icon: Map,
  },
  {
    key: "tasks" as const,
    title: "Task completion",
    subtitle: "Completed preparation tasks from the active task list",
    weight: "30%",
    max: 30,
    Icon: CheckSquare,
  },
  {
    key: "skills" as const,
    title: "Skill assessment coverage",
    subtitle: "Share of role competencies with recorded assessment data",
    weight: "20%",
    max: 20,
    Icon: Layers,
  },
];

const BAND_TONE: Record<ProgressBand, string> = {
  "getting-started": "text-ink-secondary bg-surface-subtle",
  "building-momentum": "text-accent-steel bg-accent-steel-subtle",
  "strong-progress": "text-accent-terracotta bg-accent-terracotta/10",
  "high-progress": "text-accent-sage bg-accent-sage-subtle",
};

const BAND_BAR: Record<ProgressBand, "accent" | "success" | "warning"> = {
  "getting-started": "warning",
  "building-momentum": "accent",
  "strong-progress": "accent",
  "high-progress": "success",
};

export function ProgressOverview({ evaluation }: ProgressOverviewProps): React.JSX.Element {
  const { displayScore, band, bandLabel, isProvisional, hasNumericScore, dataCoverage, dimensions } = evaluation;
  const bandInfo = PROGRESS_BAND_CONFIG[band];

  return (
    <section className="space-y-5" data-testid="progress-overview">
      <div className="flex items-start gap-3 border-l-2 border-accent-steel bg-accent-steel-subtle/50 px-4 py-3.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-steel" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-ink-secondary">
          <strong className="font-semibold text-ink-primary">Preparation Progress is not Placement Readiness.</strong>{" "}
          This score tracks curriculum coverage and execution: Roadmap 50%, Tasks 30%, and Skill Assessment Coverage 20%. Placement Readiness is a separate evaluation of role benchmarks and interview eligibility.
        </p>
      </div>

      <div data-testid="progress-hero" className="grid gap-6 border-y border-border-hairline bg-surface px-4 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] sm:items-center sm:px-6 sm:py-7">
        <div className="min-w-0">
          <p className="font-micro text-ink-muted">OVERALL PREPARATION PROGRESS</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span data-testid="progress-score-display" className="font-display text-6xl font-semibold tracking-[-0.055em] tabular-nums text-ink-primary sm:text-7xl">
              {hasNumericScore ? displayScore : "—"}
            </span>
            <span className="text-lg font-medium text-ink-muted">/ 100</span>
            <span data-testid="progress-band-badge" className={"inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold " + BAND_TONE[band]}>
              {bandLabel}
            </span>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">{bandInfo.description}</p>
          {isProvisional && (
            <div data-testid="progress-provisional-note" className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true"/>
              Provisional calculation · {dataCoverage}% coverage. Unavailable dimensions are excluded from the available maximum, not counted as zero.
            </div>
          )}
        </div>

        <div className="border-t border-border-hairline pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-micro text-ink-muted">CURRENT POSITION</p>
              <p className="mt-1 text-xs text-ink-secondary">{isProvisional ? "Renormalized across available dimensions" : "Full 100-point model"}</p>
            </div>
            <span className="font-display text-2xl font-semibold tabular-nums text-ink-primary">{hasNumericScore ? displayScore : "—"}%</span>
          </div>
          <div className="mt-3">
            <ProgressBar value={hasNumericScore ? displayScore : 0} size="lg" color={BAND_BAR[band]} />
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-ink-muted">
            <span>0 · Getting started</span>
            <span>100 · Complete</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border-hairline pt-3 text-xs">
            <span className="text-ink-muted">Evidence coverage</span>
            <strong className="tabular-nums text-ink-primary">{dataCoverage}%</strong>
          </div>
        </div>
      </div>

      <div data-testid="progress-breakdown" className="border-y border-border-hairline bg-surface">
        <div className="flex flex-col gap-1 border-b border-border-hairline px-4 py-3 sm:px-5">
          <p className="font-micro text-ink-muted">WEIGHTED CONTRIBUTIONS</p>
          <h2 className="font-display text-lg font-semibold text-ink-primary">Where your progress comes from</h2>
          <p className="text-xs leading-relaxed text-ink-secondary">Each dimension contributes up to its fixed share of the 100-point preparation score.</p>
        </div>

        {DIMENSIONS.map(({ key, title, subtitle, weight, max, Icon }) => {
          const dimension = dimensions[key];
          return (
            <article key={key} data-testid={"dimension-card-" + key} className="grid gap-3 border-b border-border-hairline px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(190px,0.9fr)_minmax(0,1.4fr)_110px] sm:items-center sm:gap-5 sm:px-5">
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-subtle text-ink-secondary">
                  <Icon className="h-4 w-4" aria-hidden="true"/>
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-ink-primary">{title}</h3>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">{subtitle}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">Weight {weight}</p>
                </div>
              </div>

              <div className="min-w-0">
                {dimension.isAvailable ? (
                  <>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-ink-secondary">{dimension.details}</span>
                      <strong className="shrink-0 tabular-nums text-ink-primary">{dimension.percentage}%</strong>
                    </div>
                    <div className="mt-2">
                      <ProgressBar value={dimension.percentage} size="sm" color={dimension.percentage >= 75 ? "success" : dimension.percentage >= 40 ? "accent" : "warning"}/>
                    </div>
                  </>
                ) : (
                  <p className="flex items-center gap-1.5 text-xs text-ink-muted">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true"/>
                    Unavailable · excluded from this calculation
                  </p>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-2 border-t border-border-hairline pt-2 sm:flex sm:flex-col sm:items-end sm:gap-1 sm:border-0 sm:pt-0 sm:text-right">
                {dimension.isAvailable ? (
                  <p className="font-display text-xl font-semibold tabular-nums text-ink-primary">
                    {dimension.score}<span className="ml-1 text-xs font-medium text-ink-muted">/ {max} pts</span>
                  </p>
                ) : (
                  <p className="text-xs font-semibold text-ink-muted leading-tight">
                    — / {max} pts
                  </p>
                )}
                <span className="text-[10px] text-ink-muted">{dimension.completedCount}/{dimension.totalCount} recorded</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 border-l-2 border-border-hairline px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <CircleHelp className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true"/>
          <span className="text-xs font-semibold text-ink-secondary">Scoring formula</span>
        </div>
        <code className="text-[11px] leading-relaxed text-ink-muted">
          Progress = 0.50 × Roadmap + 0.30 × Tasks + 0.20 × Skill Coverage
        </code>
      </div>
    </section>
  );
}
