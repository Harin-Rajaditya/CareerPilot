"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Trophy, ArrowRight } from "lucide-react";
import { loadCareerPilotState, getStoredProgressSnapshots, saveDailyProgressSnapshot } from "@/lib/storage";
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
    const currentState = loadCareerPilotState();
    setState(currentState);

    if (currentState.profile && currentState.profile.targetRole) {
      // Deterministic pure progress calculation
      const currentEval = calculatePreparationProgress(currentState);
      setEvaluation(currentEval);

      // Only save snapshot if coverage >= 60%
      if (currentEval.dataCoverage >= 60) {
        saveDailyProgressSnapshot(currentEval);
      }

      const storedSnaps = getStoredProgressSnapshots();
      setSnapshots(storedSnaps);

      const catProgress = calculateCategoryProgress(currentState);
      setCategoryData(catProgress);

      const consistencyStats = calculateConsistencyAnalytics(currentState.activityHistory || []);
      setConsistency(consistencyStats);

      const trend = calculateProgressTrend(storedSnaps, currentEval.score);
      const generatedInsights = generateProgressInsights({
        evaluation: currentEval,
        trend,
        consistency: consistencyStats,
      });
      setInsights(generatedInsights);

      const generatedFocusAreas = generateFocusAreas({
        categoryProgress: catProgress,
        evaluation: currentEval,
      });
      setFocusAreas(generatedFocusAreas);
    } else {
      setSnapshots(getStoredProgressSnapshots());
    }

    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
            <p className="text-xs font-semibold text-text-muted">
              Loading progress intelligence workspace...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 1. Missing profile / career goal
  if (!state?.profile || !state.profile.targetRole) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ProgressEmptyState reason="no-profile" />
      </div>
    );
  }

  // 2. Insufficient data coverage (< 60%) or zero activity
  if (!evaluation || evaluation.dataCoverage < 60) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <ProgressHeader
          targetRole={state.profile.targetRole}
          isProvisional={evaluation?.isProvisional ?? true}
          dataCoverage={evaluation?.dataCoverage ?? 0}
        />
        <ProgressEmptyState reason="insufficient-data" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* 1. Header */}
      <ProgressHeader
        targetRole={state.profile.targetRole}
        isProvisional={evaluation.isProvisional}
        dataCoverage={evaluation.dataCoverage}
        calculatedAt={evaluation.calculatedAt}
      />

      {/* 2. Preparation Progress Overview (Hero + 50/30/20 Breakdown + Explainability) */}
      <ProgressOverview evaluation={evaluation} />

      {/* 2.5 Career Achievements Discovery */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-text-darkest">
                Career Activity & Achievements
              </h3>
              <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-[10px] font-bold text-accent">
                {state?.achievements?.length || 0} / 23 Earned
              </span>
            </div>
            <p className="mt-0.5 text-xs text-text-secondary">
              Track earned milestone badges for roadmap progress, task completion, skill assessments, and streak consistency.
            </p>
          </div>
        </div>

        <Link
          href="/achievements"
          data-testid="view-achievements-cta"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-text-darkest shadow-xs hover:border-accent hover:text-accent transition-colors"
        >
          <span>View Achievement Hall</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 3. Progress Trend (7d, 30d, 90d, All Time) */}
      <ProgressTrend snapshots={snapshots} currentScore={evaluation.score} />

      {/* 4. Curriculum Domain Progress (Category breakdown) */}
      {categoryData && (
        <CategoryProgress
          categories={categoryData.categories}
          strongestAreas={categoryData.strongestAreas}
          weakestAreas={categoryData.weakestAreas}
        />
      )}

      {/* 5. Consistency Analytics (Streak + 28d cadence) */}
      {consistency && <ConsistencyHeatmap consistency={consistency} />}

      {/* 6. Focus Areas (Analytical lagging areas) */}
      <FocusAreas focusAreas={focusAreas} />

      {/* 7. Deterministic Insights */}
      <ProgressInsights insights={insights} />

      {/* 8. Activity History Log */}
      <ActivityHistory activityHistory={state.activityHistory || []} />
    </div>
  );
}
