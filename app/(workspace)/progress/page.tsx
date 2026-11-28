"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { syncStoredAchievements, getStoredProgressSnapshots, saveDailyProgressSnapshot } from "@/lib/storage";
import {
  calculatePreparationProgress,
  calculateProgressTrend,
  calculateCategoryProgress,
  calculateConsistencyAnalytics,
  generateProgressInsights,
  generateFocusAreas,
} from "@/lib/progress";
import {
  CareerPilotState,
  PreparationProgressEvaluation,
  ProgressSnapshot,
  CategoryProgressItem,
  ConsistencyAnalytics,
  ProgressInsight,
  FocusArea,
} from "@/types";
import { ProgressHeader } from "@/components/progress/ProgressHeader";
import { ProgressOverview } from "@/components/progress/ProgressOverview";
import { ProgressTrend } from "@/components/progress/ProgressTrend";
import { CategoryProgress } from "@/components/progress/CategoryProgress";
import { ConsistencyHeatmap } from "@/components/progress/ConsistencyHeatmap";
import { ProgressInsights } from "@/components/progress/ProgressInsights";
import { FocusAreas } from "@/components/progress/FocusAreas";
import { ActivityHistory } from "@/components/progress/ActivityHistory";
import { ProgressEmptyState } from "@/components/progress/ProgressEmptyState";

function resolveTargetRole(currentState: CareerPilotState): string | undefined {
  return (
    currentState.careerGoal?.roleName ||
    currentState.profile?.targetRole ||
    currentState.onboardingProfile?.careerGoal?.targetRole ||
    undefined
  );
}

export default function ProgressPage(): React.JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);
  const [state, setState] = useState<CareerPilotState | null>(null);
  const [evaluation, setEvaluation] = useState<PreparationProgressEvaluation | null>(null);
  const [snapshots, setSnapshots] = useState<ProgressSnapshot[]>([]);
  const [categoryData, setCategoryData] = useState<{
    categories: CategoryProgressItem[];
    strongestAreas: CategoryProgressItem[];
    weakestAreas: CategoryProgressItem[];
  } | null>(null);
  const [consistency, setConsistency] = useState<ConsistencyAnalytics | null>(null);
  const [insights, setInsights] = useState<ProgressInsight[]>([]);
  const [focusAreas, setFocusAreas] = useState<FocusArea[]>([]);

  useEffect(() => {
    // Synchronize permanent achievement records before rendering their stored count.
    // This uses the same canonical storage helper as the Achievement Hall.
    const { state: currentState } = syncStoredAchievements();
    setState(currentState);

    if (resolveTargetRole(currentState)) {
      const currentEvaluation = calculatePreparationProgress(currentState);
      setEvaluation(currentEvaluation);

      // Save at most one progress snapshot per local day when the canonical score is available.
      if (currentEvaluation.dataCoverage >= 60) {
        saveDailyProgressSnapshot(currentEvaluation);
      }

      const storedSnapshots = getStoredProgressSnapshots();
      setSnapshots(storedSnapshots);

      // Category analytics currently resolve a role from careerGoal/profile.
      // Avoid their default template when the only role source is onboarding.
      const hasCategoryRoleSource = Boolean(
        currentState.careerGoal?.roleName || currentState.profile?.targetRole
      );
      const categoryProgress = hasCategoryRoleSource
        ? calculateCategoryProgress(currentState)
        : null;
      setCategoryData(categoryProgress);

      const consistencyStats = calculateConsistencyAnalytics(currentState.activityHistory || []);
      setConsistency(consistencyStats);

      const trend = calculateProgressTrend(storedSnapshots, currentEvaluation.score);
      setInsights(generateProgressInsights({
        evaluation: currentEvaluation,
        trend,
        consistency: consistencyStats,
      }));

      setFocusAreas(categoryProgress
        ? generateFocusAreas({
            categoryProgress,
            evaluation: currentEvaluation,
          })
        : []);
    } else {
      setSnapshots(getStoredProgressSnapshots());
    }

    setIsLoaded(true);
  }, []);

  const targetRole = state ? resolveTargetRole(state) : undefined;

  if (!isLoaded) {
    return (
      <div className="w-full space-y-6 px-4 py-7 sm:px-6" aria-label="Loading progress workspace">
        <div className="h-24 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-56 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-36 animate-pulse rounded-md bg-surface-subtle" />
      </div>
    );
  }

  if (!targetRole) {
    return (
      <div className="w-full px-4 py-7 sm:px-6" data-testid="progress-page">
        <ProgressEmptyState reason="no-profile" />
      </div>
    );
  }

  if (!evaluation || evaluation.dataCoverage < 60) {
    return (
      <div className="w-full space-y-6 px-4 py-7 sm:px-6" data-testid="progress-page">
        <ProgressHeader
          targetRole={targetRole}
          isProvisional={evaluation?.isProvisional ?? true}
          dataCoverage={evaluation?.dataCoverage ?? 0}
          calculatedAt={evaluation?.calculatedAt}
          hasNumericScore={evaluation?.hasNumericScore ?? false}
        />
        <ProgressEmptyState
          reason="insufficient-data"
          coverage={evaluation?.dataCoverage ?? 0}
        />
      </div>
    );
  }

  return (
    <div className="w-full space-y-7 px-4 py-7 sm:px-6" data-testid="progress-page">
      <ProgressHeader
        targetRole={targetRole}
        isProvisional={evaluation.isProvisional}
        dataCoverage={evaluation.dataCoverage}
        calculatedAt={evaluation.calculatedAt}
        hasNumericScore={evaluation.hasNumericScore}
      />

      <ProgressOverview evaluation={evaluation} />

      <section className="flex flex-col gap-4 border-y border-border-hairline bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-sage-subtle text-accent-sage">
            <Award className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="text-sm font-semibold text-ink-primary">Career achievements</h2>
              <span className="text-xs tabular-nums text-ink-muted">
                {state?.achievements?.length || 0} / 23 earned
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Permanent milestone recognition across preparation, consistency, readiness and progress.
            </p>
          </div>
        </div>
        <Link
          href="/achievements"
          data-testid="view-achievements-cta"
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:self-auto"
        >
          View achievement hall
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>

      <ProgressTrend snapshots={snapshots} currentScore={evaluation.score} />

      {categoryData && (
        <CategoryProgress
          categories={categoryData.categories}
          strongestAreas={categoryData.strongestAreas}
          weakestAreas={categoryData.weakestAreas}
        />
      )}

      {consistency && <ConsistencyHeatmap consistency={consistency} />}

      <FocusAreas focusAreas={focusAreas} />
      <ProgressInsights insights={insights} />
      <ActivityHistory activityHistory={state?.activityHistory || []} />
    </div>
  );
}
