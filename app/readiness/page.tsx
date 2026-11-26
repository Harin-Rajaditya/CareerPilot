"use client";

import React, { useEffect, useState } from "react";
import {
  loadCareerPilotState,
  getStoredReadinessSnapshots,
  saveDailyReadinessSnapshot,
} from "@/lib/storage";
import { calculatePlacementReadiness } from "@/lib/readiness";
import {
  CareerPilotState,
  PlacementReadinessEvaluation,
  ReadinessSnapshot,
} from "@/types";
import { ReadinessHeader } from "@/components/readiness/ReadinessHeader";
import { ReadinessHero } from "@/components/readiness/ReadinessHero";
import { ReadinessBreakdown } from "@/components/readiness/ReadinessBreakdown";
import { ReadinessGateBlockers } from "@/components/readiness/ReadinessGateBlockers";
import { ReadinessRecommendations } from "@/components/readiness/ReadinessRecommendations";
import { ReadinessCoverage } from "@/components/readiness/ReadinessCoverage";
import { ReadinessStrengths } from "@/components/readiness/ReadinessStrengths";
import { ReadinessBlockers } from "@/components/readiness/ReadinessBlockers";
import { ReadinessTrend } from "@/components/readiness/ReadinessTrend";
import { ReadinessEmptyState } from "@/components/readiness/ReadinessEmptyState";

export default function ReadinessPage(): React.JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);
  const [state, setState] = useState<CareerPilotState | null>(null);
  const [evaluation, setEvaluation] =
    useState<PlacementReadinessEvaluation | null>(null);
  const [snapshots, setSnapshots] = useState<ReadinessSnapshot[]>([]);

  useEffect(() => {
    const currentState = loadCareerPilotState();
    setState(currentState);

    if (currentState.profile && currentState.profile.targetRole) {
      // Deterministic pure evaluation
      const currentEval = calculatePlacementReadiness(currentState);
      setEvaluation(currentEval);

      // Only save snapshot if coverage >= 60%
      if (currentEval.dataCoverage >= 60) {
        saveDailyReadinessSnapshot(currentEval);
      }
    }

    setSnapshots(getStoredReadinessSnapshots());
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
            <p className="text-xs font-semibold text-text-muted">
              Loading placement readiness engine...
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
        <ReadinessEmptyState reason="no-profile" />
      </div>
    );
  }

  // 2. Insufficient data coverage (< 60%)
  if (!evaluation || evaluation.dataCoverage < 60) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ReadinessEmptyState
          reason="insufficient-coverage"
          coverage={evaluation?.dataCoverage || 0}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* 1. Header */}
      <ReadinessHeader
        targetRole={state.profile.targetRole}
        isProvisional={evaluation.isProvisional}
        dataCoverage={evaluation.dataCoverage}
        calculatedAt={evaluation.calculatedAt}
      />

      {/* 2. Hero Score Card */}
      <ReadinessHero
        score={evaluation.score}
        displayScore={evaluation.displayScore}
        level={evaluation.level}
        isProvisional={evaluation.isProvisional}
        gate={evaluation.gate}
      />

      {/* 3. Five-Dimension Breakdown */}
      <ReadinessBreakdown dimensions={evaluation.dimensions} />

      {/* 4. Actionable Top 3 Recommendations */}
      <ReadinessRecommendations
        recommendations={evaluation.recommendations}
      />

      {/* 5. Interview Ready Gate Status */}
      <ReadinessGateBlockers
        gate={evaluation.gate}
        score={evaluation.score}
      />

      {/* 6. Strengths & Blockers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReadinessStrengths strengths={evaluation.strengths} />
        <ReadinessBlockers
          blockers={evaluation.blockers}
          criticalCount={evaluation.criticalGapCount}
        />
      </div>

      {/* 7. Data Coverage Assessment */}
      <ReadinessCoverage
        coverage={evaluation.dataCoverage}
        isProvisional={evaluation.isProvisional}
        skillAssessmentCoverage={evaluation.skillAssessmentCoverage}
        dimensions={evaluation.dimensions}
      />

      {/* 8. Historical Trend */}
      <ReadinessTrend
        snapshots={snapshots}
        currentScore={evaluation.score}
      />
    </div>
  );
}
