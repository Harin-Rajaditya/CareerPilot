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

function resolveTargetRole(currentState: CareerPilotState): string | undefined {
  return (
    currentState.careerGoal?.roleName ||
    currentState.profile?.targetRole ||
    currentState.onboardingProfile?.careerGoal?.targetRole ||
    undefined
  );
}

export default function ReadinessPage(): React.JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);
  const [state, setState] = useState<CareerPilotState | null>(null);
  const [evaluation, setEvaluation] = useState<PlacementReadinessEvaluation | null>(null);
  const [snapshots, setSnapshots] = useState<ReadinessSnapshot[]>([]);

  useEffect(() => {
    const currentState = loadCareerPilotState();
    setState(currentState);

    if (resolveTargetRole(currentState)) {
      const currentEvaluation = calculatePlacementReadiness(currentState);
      setEvaluation(currentEvaluation);

      // Keep the existing daily snapshot rule: only record a numeric evaluation at 60%+ coverage.
      if (currentEvaluation.hasNumericScore && currentEvaluation.dataCoverage >= 60) {
        saveDailyReadinessSnapshot(currentEvaluation);
      }
    }

    setSnapshots(getStoredReadinessSnapshots());
    setIsLoaded(true);
  }, []);

  const targetRole = state ? resolveTargetRole(state) : undefined;

  if (!isLoaded) {
    return (
      <div className="w-full space-y-6 py-7" aria-label="Loading readiness report">
        <div className="h-24 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-64 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-40 animate-pulse rounded-md bg-surface-subtle" />
      </div>
    );
  }

  if (!targetRole) {
    return (
      <div className="w-full px-4 py-7 sm:px-6" data-testid="readiness-page">
        <ReadinessEmptyState reason="no-profile" />
      </div>
    );
  }

  if (!evaluation || !evaluation.hasNumericScore || evaluation.dataCoverage < 60) {
    return (
      <div className="w-full px-4 py-7 sm:px-6" data-testid="readiness-page">
        <ReadinessEmptyState
          reason="insufficient-coverage"
          coverage={evaluation?.dataCoverage || 0}
        />
      </div>
    );
  }

  return (
    <div className="w-full space-y-7 px-4 py-7 sm:px-6" data-testid="readiness-page">
      <ReadinessHeader
        targetRole={targetRole}
        isProvisional={evaluation.isProvisional}
        dataCoverage={evaluation.dataCoverage}
        calculatedAt={evaluation.calculatedAt}
      />

      <ReadinessHero
        score={evaluation.score}
        displayScore={evaluation.displayScore}
        level={evaluation.level}
        isProvisional={evaluation.isProvisional}
        gate={evaluation.gate}
      />

      <ReadinessBreakdown dimensions={evaluation.dimensions} />

      <ReadinessRecommendations recommendations={evaluation.recommendations} />

      <ReadinessGateBlockers
        gate={evaluation.gate}
        score={evaluation.score}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ReadinessStrengths strengths={evaluation.strengths} />
        <ReadinessBlockers
          blockers={evaluation.blockers}
          criticalCount={evaluation.criticalGapCount}
        />
      </div>

      <ReadinessCoverage
        coverage={evaluation.dataCoverage}
        isProvisional={evaluation.isProvisional}
        skillAssessmentCoverage={evaluation.skillAssessmentCoverage}
        dimensions={evaluation.dimensions}
        evidenceCount={state?.evidence?.length || 0}
        skillsWithEvidenceCount={
          (state?.skills || []).filter(
            (s) => "skillId" in s && (state?.evidence || []).some((e) => e.skillIds.includes(s.skillId))
          ).length
        }
        totalSkillsCount={(state?.skills || []).length}
      />

      <ReadinessTrend
        snapshots={snapshots}
        currentScore={evaluation.score}
      />
    </div>
  );
}
