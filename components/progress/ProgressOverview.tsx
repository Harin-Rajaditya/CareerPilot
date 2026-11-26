import React from "react";
import {
  TrendingUp,
  Map as MapIcon,
  CheckSquare,
  Sparkles,
  Info,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { PreparationProgressEvaluation, ProgressBand } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PROGRESS_BAND_CONFIG } from "@/lib/progress";

interface ProgressOverviewProps {
  evaluation: PreparationProgressEvaluation;
}

export function ProgressOverview({
  evaluation,
}: ProgressOverviewProps): React.JSX.Element {
  const { score, displayScore, band, bandLabel, isProvisional, hasNumericScore, dataCoverage, dimensions } = evaluation;
  const bandInfo = PROGRESS_BAND_CONFIG[band];

  // Band styles
  const bandBadgeClasses: Record<ProgressBand, string> = {
    "getting-started": "bg-surface-secondary text-text-secondary border-border",
    "building-momentum": "bg-info-lightest text-info border-info/30",
    "strong-progress": "bg-accent-muted text-accent border-accent/30",
    "high-progress": "bg-success-lightest text-success border-success/30",
  };

  const bandProgressBarColor: Record<ProgressBand, "accent" | "success" | "warning"> = {
    "getting-started": "warning",
    "building-momentum": "accent",
    "strong-progress": "accent",
    "high-progress": "success",
  };

  const dimRoadmap = dimensions.roadmap;
  const dimTasks = dimensions.tasks;
  const dimSkills = dimensions.skills;

  return (
    <div className="space-y-6" data-testid="progress-overview">
      {/* 1. Crucial Differentiation Notice: Progress ≠ Readiness */}
      <div className="flex items-start gap-3 rounded-2xl border border-accent/20 bg-accent-muted/40 p-4 text-xs text-text-secondary">
        <Info className="h-4 w-4 shrink-0 text-accent mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-bold text-text-darkest">Preparation Progress is distinct from Placement Readiness:</strong>{" "}
          Preparation Progress measures your cumulative syllabus coverage and completion velocity across Roadmap (50%), Tasks (30%), and Skill Assessment Coverage (20%). It tracks <em>how much preparation work you have done</em>. It is completely independent from your Placement Readiness Score (which evaluates competitive benchmarks and interview gates).
        </div>
      </div>

      {/* 2. Hero Score Card */}
      <div
        data-testid="progress-hero"
        className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-testid="progress-band-badge"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${bandBadgeClasses[band]}`}
              >
                <TrendingUp className="h-3.5 w-3.5" />
                <span>{bandLabel}</span>
              </span>

              {isProvisional && (
                <span className="rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-[11px] font-semibold text-warning-foreground">
                  Provisional Score ({dataCoverage}% Data Coverage)
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-2">
              <span
                data-testid="progress-score-display"
                className="text-5xl sm:text-6xl font-black tracking-tight text-text-darkest"
              >
                {hasNumericScore ? displayScore : "—"}
              </span>
              <span className="text-xl font-bold text-text-muted">/ 100</span>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {bandInfo.description}
            </p>

            {isProvisional && (
              <div className="text-[11px] text-text-muted bg-surface-secondary/70 p-2.5 rounded-xl border border-border-light">
                <span className="font-semibold text-text-darkest">Provisional Calculation:</span> Missing dimensions are excluded from the available maximum rather than penalized as zeroes.
              </div>
            )}
          </div>

          {/* Quick Progress Bar Visualizer */}
          <div className="w-full lg:w-72 rounded-2xl border border-border bg-surface-secondary/40 p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-text-darkest">Overall Progress</span>
              <span className="font-extrabold text-accent">{displayScore}%</span>
            </div>
            <ProgressBar
              value={displayScore}
              size="md"
              color={bandProgressBarColor[band]}
            />
            <div className="flex justify-between text-[10px] text-text-muted">
              <span>0% Getting Started</span>
              <span>50% Strong</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Component Breakdown Cards (50 / 30 / 20) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="progress-breakdown">
        {/* Dimension 1: Roadmap (50%) */}
        <div
          data-testid="dimension-card-roadmap"
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-xs transition-shadow hover:shadow-sm"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
                  <MapIcon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text-darkest">
                    Roadmap Progress
                  </h3>
                  <div className="text-[11px] text-text-muted">
                    Weight: 50% (max 50 pts)
                  </div>
                </div>
              </div>

              {dimRoadmap.isAvailable ? (
                <div className="text-right">
                  <div className="text-lg font-extrabold text-text-darkest">
                    {dimRoadmap.score}{" "}
                    <span className="text-xs font-semibold text-text-muted">/ 50</span>
                  </div>
                  <div className="text-[11px] font-semibold text-accent">
                    {dimRoadmap.percentage}%
                  </div>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2 py-0.5 text-[10px] font-semibold text-warning-foreground">
                  <AlertCircle className="h-3 w-3" />
                  Unavailable
                </span>
              )}
            </div>

            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Measures completion across all stages of your career preparation curriculum.
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t border-border-light">
            <ProgressBar
              value={dimRoadmap.isAvailable ? dimRoadmap.percentage : 0}
              size="sm"
              color={dimRoadmap.percentage >= 60 ? "success" : "accent"}
            />
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="truncate max-w-[180px]">{dimRoadmap.details}</span>
              <span className="font-semibold text-text-secondary shrink-0 ml-1">
                {dimRoadmap.isAvailable ? `${dimRoadmap.score}/50 pts` : "Excluded (50 pts)"}
              </span>
            </div>
          </div>
        </div>

        {/* Dimension 2: Tasks (30%) */}
        <div
          data-testid="dimension-card-tasks"
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-xs transition-shadow hover:shadow-sm"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
                  <CheckSquare className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text-darkest">
                    Task Completion
                  </h3>
                  <div className="text-[11px] text-text-muted">
                    Weight: 30% (max 30 pts)
                  </div>
                </div>
              </div>

              {dimTasks.isAvailable ? (
                <div className="text-right">
                  <div className="text-lg font-extrabold text-text-darkest">
                    {dimTasks.score}{" "}
                    <span className="text-xs font-semibold text-text-muted">/ 30</span>
                  </div>
                  <div className="text-[11px] font-semibold text-accent">
                    {dimTasks.percentage}%
                  </div>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2 py-0.5 text-[10px] font-semibold text-warning-foreground">
                  <AlertCircle className="h-3 w-3" />
                  Unavailable
                </span>
              )}
            </div>

            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Measures completion ratio of all active preparation tasks in your queue.
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t border-border-light">
            <ProgressBar
              value={dimTasks.isAvailable ? dimTasks.percentage : 0}
              size="sm"
              color={dimTasks.percentage >= 60 ? "success" : "accent"}
            />
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="truncate max-w-[180px]">{dimTasks.details}</span>
              <span className="font-semibold text-text-secondary shrink-0 ml-1">
                {dimTasks.isAvailable ? `${dimTasks.score}/30 pts` : "Excluded (30 pts)"}
              </span>
            </div>
          </div>
        </div>

        {/* Dimension 3: Skills Assessment (20%) */}
        <div
          data-testid="dimension-card-skills"
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-xs transition-shadow hover:shadow-sm"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text-darkest">
                    Skill Assessment Coverage
                  </h3>
                  <div className="text-[11px] text-text-muted">
                    Weight: 20% (max 20 pts)
                  </div>
                </div>
              </div>

              {dimSkills.isAvailable ? (
                <div className="text-right">
                  <div className="text-lg font-extrabold text-text-darkest">
                    {dimSkills.score}{" "}
                    <span className="text-xs font-semibold text-text-muted">/ 20</span>
                  </div>
                  <div className="text-[11px] font-semibold text-accent">
                    {dimSkills.percentage}%
                  </div>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2 py-0.5 text-[10px] font-semibold text-warning-foreground">
                  <AlertCircle className="h-3 w-3" />
                  Unavailable
                </span>
              )}
            </div>

            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Measures what portion of your target role competency catalog has been audited.
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t border-border-light">
            <ProgressBar
              value={dimSkills.isAvailable ? dimSkills.percentage : 0}
              size="sm"
              color={dimSkills.percentage >= 60 ? "success" : "accent"}
            />
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="truncate max-w-[180px]">{dimSkills.details}</span>
              <span className="font-semibold text-text-secondary shrink-0 ml-1">
                {dimSkills.isAvailable ? `${dimSkills.score}/20 pts` : "Excluded (20 pts)"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Exact Mathematical Explainability Table */}
      <div className="rounded-2xl border border-border bg-surface p-5">
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-accent" />
            <h3 className="text-sm font-bold text-text-darkest">
              Exact Mathematical Explainability
            </h3>
          </div>
          <span className="text-xs font-mono font-semibold text-accent">
            Progress = 0.50×Roadmap + 0.30×Tasks + 0.20×Skills
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-surface-secondary/60">
            <div className="text-text-muted text-[11px]">Roadmap (50%)</div>
            <div className="text-base font-extrabold text-text-darkest mt-1">
              {dimRoadmap.isAvailable ? `${dimRoadmap.score} / 50` : "Unavailable"}
            </div>
            <div className="text-[10px] text-text-muted mt-0.5">
              {dimRoadmap.completedCount} of {dimRoadmap.totalCount} nodes
            </div>
          </div>

          <div className="p-3 rounded-xl bg-surface-secondary/60">
            <div className="text-text-muted text-[11px]">Tasks (30%)</div>
            <div className="text-base font-extrabold text-text-darkest mt-1">
              {dimTasks.isAvailable ? `${dimTasks.score} / 30` : "Unavailable"}
            </div>
            <div className="text-[10px] text-text-muted mt-0.5">
              {dimTasks.completedCount} of {dimTasks.totalCount} tasks
            </div>
          </div>

          <div className="p-3 rounded-xl bg-surface-secondary/60">
            <div className="text-text-muted text-[11px]">Skill Audits (20%)</div>
            <div className="text-base font-extrabold text-text-darkest mt-1">
              {dimSkills.isAvailable ? `${dimSkills.score} / 20` : "Unavailable"}
            </div>
            <div className="text-[10px] text-text-muted mt-0.5">
              {dimSkills.completedCount} of {dimSkills.totalCount} assessed
            </div>
          </div>

          <div className="p-3 rounded-xl bg-accent-muted/40 border border-accent/20">
            <div className="text-accent font-bold text-[11px]">Total Progress</div>
            <div className="text-base font-black text-accent mt-1">
              {hasNumericScore ? `${displayScore} / 100` : "No Score (<60%)"}
            </div>
            <div className="text-[10px] text-accent mt-0.5 font-semibold">
              {bandLabel}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
