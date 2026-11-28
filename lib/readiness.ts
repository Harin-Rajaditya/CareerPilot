import {
  ActivityRecord,
  CareerPilotProfile,
  CareerPilotState,
  DerivedSkill,
  PlacementReadinessEvaluation,
  PreparationTask,
  ReadinessDimensionKey,
  ReadinessDimensionScore,
  ReadinessGateCondition,
  ReadinessGateResult,
  ReadinessLevel,
  ReadinessRecommendation,
  ReadinessSnapshot,
  RoleSkillTemplate,
  RoadmapTemplate,
  StudentRoadmapState,
  StudentSkill,
} from "@/types";
import {
  deriveAllSkills,
  getSkillTemplate,
} from "./skills";
import {
  SOFTWARE_ENGINEER_ROADMAP_TEMPLATE,
} from "@/data/roadmap-templates";

// ===========================================================================
// FROZEN CONSTANTS & WEIGHTS — CAREERPILOT READINESS ENGINE v1.0
// ===========================================================================

export const ALGORITHM_VERSION = "v1" as const;

/**
 * 7 Technical skill categories and their frozen weights (sum to 1.00 = 100%).
 * Note: The "Placement" skill category is handled in Interview / Application Readiness.
 */
export const TECHNICAL_CATEGORY_WEIGHTS: Record<string, number> = {
  Programming: 0.10,
  DSA: 0.20,
  "Core CS": 0.15,
  Development: 0.15,
  Databases: 0.10,
  Engineering: 0.15,
  Projects: 0.15,
};

/**
 * 6 Roadmap stages and their frozen weights (sum to 1.00 = 100%).
 */
export const ROADMAP_STAGE_WEIGHTS: Record<number, number> = {
  1: 0.10, // Programming Foundations
  2: 0.15, // Core Computer Science
  3: 0.20, // DSA & Problem Solving
  4: 0.20, // Development & Architecture
  5: 0.20, // Projects & Portfolio
  6: 0.15, // Placement & Interview Prep
};

/**
 * 5 Readiness Dimensions and their maximum frozen point contributions.
 */
export const DIMENSION_MAX_POINTS: Record<ReadinessDimensionKey, number> = {
  skills: 40,
  roadmap: 20,
  preparation: 15,
  interview: 15,
  consistency: 10,
};

// ===========================================================================
// DATE UTILITIES
// ===========================================================================

export function getLocalTodayDateString(d: Date = new Date()): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateOnly(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) {
    const parsed = new Date(dateStr);
    return isNaN(parsed.getTime()) ? null : parsed;
  }
  return new Date(parseInt(match[1], 10), parseInt(match[2], 10) - 1, parseInt(match[3], 10));
}

// ===========================================================================
// 1. SKILL COMPETENCY SCORE (40 POINTS)
// ===========================================================================

export type SkillCompetencyResult = {
  score: number; // 0 to 40
  percentage: number;
  categoryScores: Record<string, number>;
  technicalSkillsCount: number;
  criticalTechnicalGapCount: number;
  assessedTechnicalSkillsCount: number;
  assessmentCoverage: number;
  isAvailable: boolean;
};

export function calculateSkillCompetency(
  derivedSkills: DerivedSkill[],
  hasRecordedSkills = true
): SkillCompetencyResult {
  const technicalSkills = derivedSkills.filter((s) => s.category !== "Placement");

  if (technicalSkills.length === 0 || !hasRecordedSkills) {
    return {
      score: 0,
      percentage: 0,
      categoryScores: {},
      technicalSkillsCount: 0,
      criticalTechnicalGapCount: 0,
      assessedTechnicalSkillsCount: 0,
      assessmentCoverage: 0,
      isAvailable: false,
    };
  }

  // Group by technical category
  const categoryGroups: Record<string, DerivedSkill[]> = {};
  for (const skill of technicalSkills) {
    if (!categoryGroups[skill.category]) {
      categoryGroups[skill.category] = [];
    }
    categoryGroups[skill.category].push(skill);
  }

  let criticalTechnicalGapCount = 0;
  let assessedTechnicalSkillsCount = 0;
  const categoryScores: Record<string, number> = {};
  let weightedAttainmentSum = 0;

  for (const [category, weight] of Object.entries(TECHNICAL_CATEGORY_WEIGHTS)) {
    const skillsInCat = categoryGroups[category] || [];

    if (skillsInCat.length === 0) {
      categoryScores[category] = 0;
      continue;
    }

    let categoryAttainmentSum = 0;
    for (const skill of skillsInCat) {
      if (skill.lastAssessedAt) {
        assessedTechnicalSkillsCount++;
      }

      // Attainment capped at 1.0 (Current level > required level receives no more than 100%)
      const attainment = Math.min(skill.currentLevel / skill.requiredLevel, 1);
      const gap = Math.max(skill.requiredLevel - skill.currentLevel, 0);

      // Critical gap adjustment (gap >= 3 incurs 25% penalty on attainment)
      let adjustedAttainment = attainment;
      if (gap >= 3) {
        criticalTechnicalGapCount++;
        adjustedAttainment = attainment * 0.75;
      }

      categoryAttainmentSum += adjustedAttainment;
    }

    const catScore = categoryAttainmentSum / skillsInCat.length;
    categoryScores[category] = catScore;
    weightedAttainmentSum += weight * catScore;
  }

  const score = Math.max(0, Math.min(40, 40 * weightedAttainmentSum));
  const percentage = (score / 40) * 100;
  const assessmentCoverage =
    technicalSkills.length > 0
      ? (assessedTechnicalSkillsCount / technicalSkills.length) * 100
      : 0;

  return {
    score: Math.round(score * 100) / 100,
    percentage: Math.round(percentage * 10) / 10,
    categoryScores,
    technicalSkillsCount: technicalSkills.length,
    criticalTechnicalGapCount,
    assessedTechnicalSkillsCount,
    assessmentCoverage: Math.round(assessmentCoverage * 10) / 10,
    isAvailable: true,
  };
}

// ===========================================================================
// 2. ROADMAP COVERAGE SCORE (20 POINTS)
// ===========================================================================

export type RoadmapCoverageResult = {
  score: number; // 0 to 20
  percentage: number;
  stageCompletions: Record<number, number>;
  stage6Completion: number;
  completedNodeCount: number;
  totalNodeCount: number;
  isAvailable: boolean;
};

export function calculateRoadmapCoverage(
  roadmapState?: StudentRoadmapState | null,
  template: RoadmapTemplate = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE
): RoadmapCoverageResult {
  if (!roadmapState || !template || !template.stages || template.stages.length === 0) {
    return {
      score: 0,
      percentage: 0,
      stageCompletions: {},
      stage6Completion: 0,
      completedNodeCount: 0,
      totalNodeCount: 0,
      isAvailable: false,
    };
  }

  const completedSet = new Set(roadmapState.completedNodeIds || []);
  const stageCompletions: Record<number, number> = {};
  let weightedStageSum = 0;
  let totalNodes = 0;

  for (const stage of template.stages) {
    const stageNodes = stage.nodes || [];
    totalNodes += stageNodes.length;

    let stageCompletedCount = 0;
    for (const node of stageNodes) {
      if (completedSet.has(node.id)) {
        stageCompletedCount++;
      }
    }

    const completion = stageNodes.length > 0 ? stageCompletedCount / stageNodes.length : 0;
    stageCompletions[stage.stageNumber] = completion;

    const weight = ROADMAP_STAGE_WEIGHTS[stage.stageNumber] || 0;
    weightedStageSum += weight * completion;
  }

  const stage6Completion = stageCompletions[6] || 0;
  const score = Math.max(0, Math.min(20, 20 * weightedStageSum));
  const percentage = (score / 20) * 100;

  return {
    score: Math.round(score * 100) / 100,
    percentage: Math.round(percentage * 10) / 10,
    stageCompletions,
    stage6Completion: Math.round(stage6Completion * 1000) / 1000,
    completedNodeCount: completedSet.size,
    totalNodeCount: totalNodes,
    isAvailable: true,
  };
}

// ===========================================================================
// 3. PREPARATION EXECUTION SCORE (15 POINTS)
// ===========================================================================

export type PreparationExecutionResult = {
  score: number; // 0 to 15
  percentage: number;
  completionRatio: number;
  onTimeRatio: number;
  eligibleTaskCount: number;
  completedEligibleTaskCount: number;
  isAvailable: boolean;
};

const ELIGIBLE_PREP_CATEGORIES = new Set([
  "programming",
  "dsa",
  "core cs",
  "development",
  "projects",
  "other",
]);

export function calculatePreparationExecution(
  tasks: PreparationTask[],
  now: Date = new Date()
): PreparationExecutionResult {
  // Rolling 30-day window
  const windowStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const eligibleTasks = tasks.filter((t) => {
    const catLower = (t.category || "").toLowerCase().trim();
    if (!ELIGIBLE_PREP_CATEGORIES.has(catLower)) return false;

    // Filter within 30-day window if createdAt or completedAt is defined
    const created = parseDateOnly(t.createdAt);
    if (created && created < windowStart) {
      // Check if task was completed inside the 30-day window
      const completed = parseDateOnly(t.completedAt);
      if (!completed || completed < windowStart) {
        return false;
      }
    }
    return true;
  });

  if (eligibleTasks.length === 0) {
    return {
      score: 0,
      percentage: 0,
      completionRatio: 0,
      onTimeRatio: 0,
      eligibleTaskCount: 0,
      completedEligibleTaskCount: 0,
      isAvailable: false,
    };
  }

  const completedTasks = eligibleTasks.filter((t) => t.status === "completed");
  const completionRatio = completedTasks.length / eligibleTasks.length;

  // On-time calculation for completed tasks with due dates
  const dueDatedCompleted = completedTasks.filter((t) => Boolean(t.dueDate));

  let onTimeRatio = 1.0;
  let executionRatio = 0;

  if (dueDatedCompleted.length > 0) {
    let onTimeCount = 0;
    for (const t of dueDatedCompleted) {
      const dueDate = parseDateOnly(t.dueDate);
      const completedDate = parseDateOnly(t.completedAt) || now;

      if (dueDate && completedDate) {
        // Normalize to day boundaries
        const dueTime = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate()).getTime();
        const compTime = new Date(completedDate.getFullYear(), completedDate.getMonth(), completedDate.getDate()).getTime();
        if (compTime <= dueTime) {
          onTimeCount++;
        }
      } else {
        onTimeCount++;
      }
    }
    onTimeRatio = onTimeCount / dueDatedCompleted.length;
    executionRatio = 0.75 * completionRatio + 0.25 * onTimeRatio;
  } else {
    // If there are completed eligible tasks but ZERO completed tasks have due dates:
    // executionRatio = completionRatio because no timeliness evidence exists.
    // The unavailable on-time component does not penalize the student.
    onTimeRatio = 1.0;
    executionRatio = completionRatio;
  }

  const score = Math.max(0, Math.min(15, 15 * executionRatio));
  const percentage = (score / 15) * 100;

  return {
    score: Math.round(score * 100) / 100,
    percentage: Math.round(percentage * 10) / 10,
    completionRatio: Math.round(completionRatio * 100) / 100,
    onTimeRatio: Math.round(onTimeRatio * 100) / 100,
    eligibleTaskCount: eligibleTasks.length,
    completedEligibleTaskCount: completedTasks.length,
    isAvailable: true,
  };
}

// ===========================================================================
// 4. INTERVIEW / APPLICATION READINESS SCORE (15 POINTS)
// ===========================================================================

export type InterviewApplicationResult = {
  score: number; // 0 to 15
  percentage: number;
  placementSkillScore: number;
  placementTaskScore: number;
  placementSkillCount: number;
  placementTaskCount: number;
  criticalPlacementGapCount: number;
  isAvailable: boolean;
};

const PLACEMENT_TASK_CATEGORIES = new Set([
  "aptitude",
  "communication",
  "resume",
  "interview",
]);

export function calculateInterviewApplication(
  derivedSkills: DerivedSkill[],
  tasks: PreparationTask[],
  now: Date = new Date()
): InterviewApplicationResult {
  const placementSkills = derivedSkills.filter((s) => s.category === "Placement");
  const placementTasks = tasks.filter((t) =>
    PLACEMENT_TASK_CATEGORIES.has((t.category || "").toLowerCase().trim())
  );

  const assessedPlacementSkills = placementSkills.filter((s) => s.isSelfAssessed);

  // Dimension is available if user has assessed placement skills or placement tasks
  const isAvailable = assessedPlacementSkills.length > 0 || placementTasks.length > 0;

  if (!isAvailable) {
    return {
      score: 0,
      percentage: 0,
      placementSkillScore: 0,
      placementTaskScore: 0,
      placementSkillCount: 0,
      placementTaskCount: 0,
      criticalPlacementGapCount: 0,
      isAvailable: false,
    };
  }

  // 1. Placement Skill Score (70% contribution)
  let placementSkillScore = 0;
  let criticalPlacementGapCount = 0;

  if (placementSkills.length > 0) {
    let attainmentSum = 0;
    for (const skill of placementSkills) {
      const attainment = Math.min(skill.currentLevel / skill.requiredLevel, 1);
      const gap = Math.max(skill.requiredLevel - skill.currentLevel, 0);

      let adjustedAttainment = attainment;
      if (gap >= 3) {
        criticalPlacementGapCount++;
        adjustedAttainment = attainment * 0.75;
      }
      attainmentSum += adjustedAttainment;
    }
    placementSkillScore = attainmentSum / placementSkills.length;
  }

  // 2. Placement Task Score (30% contribution)
  let placementTaskScore = placementSkillScore; // safe baseline if no placement tasks created yet

  if (placementTasks.length > 0) {
    const completedTasks = placementTasks.filter((t) => t.status === "completed");
    const completionRatio = completedTasks.length / placementTasks.length;

    const dueDatedCompleted = completedTasks.filter((t) => Boolean(t.dueDate));
    let onTimeRatio = 1.0;
    if (dueDatedCompleted.length > 0) {
      let onTimeCount = 0;
      for (const t of dueDatedCompleted) {
        const dueDate = parseDateOnly(t.dueDate);
        const compDate = parseDateOnly(t.completedAt) || now;
        if (dueDate && compDate) {
          const dueTime = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate()).getTime();
          const compTime = new Date(compDate.getFullYear(), compDate.getMonth(), compDate.getDate()).getTime();
          if (compTime <= dueTime) onTimeCount++;
        } else {
          onTimeCount++;
        }
      }
      onTimeRatio = onTimeCount / dueDatedCompleted.length;
      placementTaskScore = 0.75 * completionRatio + 0.25 * onTimeRatio;
    } else {
      placementTaskScore = completionRatio;
    }
  }

  const combined = 0.70 * placementSkillScore + 0.30 * placementTaskScore;
  const score = Math.max(0, Math.min(15, 15 * combined));
  const percentage = (score / 15) * 100;

  return {
    score: Math.round(score * 100) / 100,
    percentage: Math.round(percentage * 10) / 10,
    placementSkillScore: Math.round(placementSkillScore * 100) / 100,
    placementTaskScore: Math.round(placementTaskScore * 100) / 100,
    placementSkillCount: placementSkills.length,
    placementTaskCount: placementTasks.length,
    criticalPlacementGapCount,
    isAvailable: true,
  };
}

export const calculateInterviewReadiness = calculateInterviewApplication;

// ===========================================================================
// 5. CONSISTENCY SCORE (10 POINTS)
// ===========================================================================

export type ConsistencyResult = {
  score: number; // 0 to 10
  percentage: number;
  activeDays: number;
  activeDayRatio: number;
  currentStreak: number;
  streakRatio: number;
  isAvailable: boolean;
};

const MEANINGFUL_ACTIVITY_TYPES = new Set([
  "roadmap_node_started",
  "roadmap_node_completed",
  "task_started",
  "task_completed",
  "skill_assessed",
]);

export function calculateConsistency(
  activityHistory: ActivityRecord[] = [],
  now: Date = new Date()
): ConsistencyResult {
  // If user has zero records of any activity, dimension is unavailable
  if (!activityHistory || activityHistory.length === 0) {
    return {
      score: 0,
      percentage: 0,
      activeDays: 0,
      activeDayRatio: 0,
      currentStreak: 0,
      streakRatio: 0,
      isAvailable: false,
    };
  }

  // Rolling 28-day window
  const windowDays = 28;
  const todayStr = getLocalTodayDateString(now);
  const nowTime = now.getTime();
  const windowStartTime = nowTime - (windowDays - 1) * 24 * 60 * 60 * 1000;

  const activeDates = new Set<string>();

  for (const record of activityHistory) {
    if (!MEANINGFUL_ACTIVITY_TYPES.has(record.type)) continue;

    const dateStr = record.timestamp || record.createdAt;
    const parsed = parseDateOnly(dateStr);
    if (!parsed) continue;

    const parsedTime = parsed.getTime();
    if (parsedTime >= windowStartTime && parsedTime <= nowTime + 24 * 60 * 60 * 1000) {
      activeDates.add(getLocalTodayDateString(parsed));
    }
  }

  // Active days capped at 14
  const activeDays = Math.min(activeDates.size, 14);
  const activeDayRatio = activeDays / 14;

  // Calculate current streak ending today or yesterday
  let currentStreak = 0;
  const checkDate = new Date(now);

  // Check if active today
  let pointerStr = getLocalTodayDateString(checkDate);
  if (!activeDates.has(pointerStr)) {
    // If not active today, check if active yesterday
    checkDate.setDate(checkDate.getDate() - 1);
    pointerStr = getLocalTodayDateString(checkDate);
  }

  while (activeDates.has(pointerStr)) {
    currentStreak++;
    checkDate.setDate(checkDate.getDate() - 1);
    pointerStr = getLocalTodayDateString(checkDate);
  }

  // Streak capped at 7 days
  const cappedStreak = Math.min(currentStreak, 7);
  const streakRatio = cappedStreak / 7;

  const score = Math.max(0, Math.min(10, 10 * (0.70 * activeDayRatio + 0.30 * streakRatio)));
  const percentage = (score / 10) * 100;

  return {
    score: Math.round(score * 100) / 100,
    percentage: Math.round(percentage * 10) / 10,
    activeDays,
    activeDayRatio: Math.round(activeDayRatio * 100) / 100,
    currentStreak: cappedStreak,
    streakRatio: Math.round(streakRatio * 100) / 100,
    isAvailable: true,
  };
}

// ===========================================================================
// 6. READINESS DATA COVERAGE & LEVEL MAPPING
// ===========================================================================

export type DataCoverageResult = {
  coveragePercentage: number;
  availableDimensions: ReadinessDimensionKey[];
  isProvisional: boolean;
  hasNumericScore: boolean;
};

export function calculateReadinessCoverage(dimensionScores: {
  skills: { isAvailable: boolean };
  roadmap: { isAvailable: boolean };
  preparation: { isAvailable: boolean };
  interview: { isAvailable: boolean };
  consistency: { isAvailable: boolean };
}): DataCoverageResult {
  let coverage = 0;
  const available: ReadinessDimensionKey[] = [];

  if (dimensionScores.skills.isAvailable) {
    coverage += DIMENSION_MAX_POINTS.skills;
    available.push("skills");
  }
  if (dimensionScores.roadmap.isAvailable) {
    coverage += DIMENSION_MAX_POINTS.roadmap;
    available.push("roadmap");
  }
  if (dimensionScores.preparation.isAvailable) {
    coverage += DIMENSION_MAX_POINTS.preparation;
    available.push("preparation");
  }
  if (dimensionScores.interview.isAvailable) {
    coverage += DIMENSION_MAX_POINTS.interview;
    available.push("interview");
  }
  if (dimensionScores.consistency.isAvailable) {
    coverage += DIMENSION_MAX_POINTS.consistency;
    available.push("consistency");
  }

  const coveragePercentage = Math.round(coverage);
  const hasNumericScore = coveragePercentage >= 60;
  const isProvisional = coveragePercentage < 100;

  return {
    coveragePercentage,
    availableDimensions: available,
    isProvisional,
    hasNumericScore,
  };
}

/**
 * Calculates provisional readiness score when data coverage is between 60% and 99%.
 * Formula: provisionalScore = (availableEarnedPoints / availableMaximumPoints) * 100
 * where availableMaximumPoints is the sum of max weights for available dimensions only.
 * Missing dimensions do NOT silently count as zero.
 */
export function calculateProvisionalScore(
  availableEarnedPoints: number,
  availableMaximumPoints: number
): number {
  if (availableMaximumPoints <= 0) return 0;
  const score = (availableEarnedPoints / availableMaximumPoints) * 100;
  return Math.max(0, Math.min(100, Math.round(score * 100) / 100));
}

export function getReadinessLevel(score: number): ReadinessLevel {
  if (score >= 80) return "interview-ready";
  if (score >= 60) return "advanced";
  if (score >= 40) return "intermediate";
  return "beginner";
}

// ===========================================================================
// 7. INTERVIEW READY GATE EVALUATION
// ===========================================================================

export function evaluateInterviewReadyGate(params: {
  overallScore: number;
  criticalSkillGapCount: number;
  interviewScore: number;
  stage6Completion: number;
  dataCoverage: number;
}): ReadinessGateResult {
  const displayOverallScore = Math.round(params.overallScore * 100) / 100;
  const displayInterviewScore = Math.round(params.interviewScore * 100) / 100;
  const conditions: ReadinessGateCondition[] = [
    {
      id: "score-threshold",
      label: "Overall Placement Readiness Score >= 80",
      passed: params.overallScore >= 80,
      currentValue: `${displayOverallScore} / 100`,
      requiredValue: ">= 80 / 100",
      reason:
        params.overallScore < 80
          ? `Overall score of ${displayOverallScore} is below the 80-point readiness threshold.`
          : undefined,
    },
    {
      id: "critical-gaps",
      label: "Zero Critical Skill Gaps (gap < 3 across all competencies)",
      passed: params.criticalSkillGapCount === 0,
      currentValue: `${params.criticalSkillGapCount} critical gaps`,
      requiredValue: "0 critical gaps",
      reason:
        params.criticalSkillGapCount > 0
          ? `${params.criticalSkillGapCount} critical skill gap(s) remain unaddressed.`
          : undefined,
    },
    {
      id: "interview-readiness",
      label: "Interview / Application Score >= 10.5 / 15 (70%)",
      passed: params.interviewScore >= 10.5,
      currentValue: `${displayInterviewScore} / 15`,
      requiredValue: ">= 10.5 / 15",
      reason:
        params.interviewScore < 10.5
          ? `Interview & application readiness score (${displayInterviewScore}) is below 10.5.`
          : undefined,
    },
    {
      id: "placement-roadmap",
      label: "Placement & Interview Preparation Roadmap Stage >= 50%",
      passed: params.stage6Completion >= 0.50,
      currentValue: `${Math.round(params.stage6Completion * 100)}%`,
      requiredValue: ">= 50%",
      reason:
        params.stage6Completion < 0.50
          ? `Stage 06 milestone coverage is currently ${Math.round(params.stage6Completion * 100)}% (requires 50%).`
          : undefined,
    },
    {
      id: "data-coverage",
      label: "Readiness Data Coverage = 100% (Non-provisional)",
      passed: params.dataCoverage === 100,
      currentValue: `${params.dataCoverage}%`,
      requiredValue: "100%",
      reason:
        params.dataCoverage < 100
          ? `Readiness evaluation is provisional (${params.dataCoverage}% coverage). Complete all dimensions.`
          : undefined,
    },
  ];

  const blockers = conditions
    .filter((c) => !c.passed && c.reason)
    .map((c) => c.reason!);

  return {
    isEligible: conditions.every((c) => c.passed),
    conditions,
    blockers,
  };
}

// ===========================================================================
// 8. STRENGTHS & BLOCKERS EXTRACTOR
// ===========================================================================

export function extractStrengthsAndBlockers(
  derivedSkills: DerivedSkill[],
  roadmapResult: RoadmapCoverageResult,
  taskResult: PreparationExecutionResult
): {
  strengths: string[];
  blockers: string[];
} {
  const strengths: string[] = [];
  const blockers: string[] = [];

  // Skills
  for (const skill of derivedSkills) {
    if (skill.status === "strong" || skill.gap === 0) {
      strengths.push(`${skill.name} — benchmark met`);
    } else if (skill.gap >= 3) {
      blockers.push(`${skill.name} — CRITICAL gap ${skill.gap}`);
    } else if (skill.gap === 2) {
      blockers.push(`${skill.name} — gap ${skill.gap}`);
    }
  }

  // Roadmap
  if (roadmapResult.isAvailable) {
    if (roadmapResult.percentage >= 70) {
      strengths.push(`Roadmap Coverage — strong (${Math.round(roadmapResult.percentage)}%)`);
    } else if (roadmapResult.percentage < 30) {
      blockers.push(`Roadmap Coverage — early stage (${Math.round(roadmapResult.percentage)}%)`);
    }
  }

  // Preparation Tasks
  if (taskResult.isAvailable) {
    if (taskResult.completionRatio >= 0.8) {
      strengths.push(`Task Execution — high velocity (${Math.round(taskResult.completionRatio * 100)}% completed)`);
    } else if (taskResult.completionRatio < 0.5) {
      blockers.push(`Task Execution — low velocity (${Math.round(taskResult.completionRatio * 100)}%)`);
    }
  }

  return {
    strengths: strengths.slice(0, 6),
    blockers: blockers.slice(0, 6),
  };
}

// ===========================================================================
// 9. DETERMINISTIC RECOMMENDATION ENGINE (MAX 3)
// ===========================================================================

/**
 * Resolves the next available roadmap node or the available prerequisite blocking progress.
 * A node is AVAILABLE iff all its prerequisites are completed.
 * Never recommends a locked node directly.
 */
export function resolveRecommendedRoadmapNode(
  template: RoadmapTemplate,
  completedSet: Set<string>
): { id: string; title: string; stageTitle: string; reason: string } | null {
  if (!template || !template.stages) return null;

  const nodeMap = new Map<string, { node: any; stageTitle: string }>();
  for (const stage of template.stages) {
    for (const node of stage.nodes) {
      nodeMap.set(node.id, { node, stageTitle: stage.title });
    }
  }

  function isAvailable(node: any): boolean {
    if (completedSet.has(node.id)) return false;
    if (!node.prerequisites || node.prerequisites.length === 0) return true;
    return node.prerequisites.every((pId: string) => completedSet.has(pId));
  }

  function findAvailablePrerequisite(
    nodeId: string,
    visited = new Set<string>()
  ): { node: any; stageTitle: string } | null {
    if (visited.has(nodeId)) return null;
    visited.add(nodeId);

    const entry = nodeMap.get(nodeId);
    if (!entry) return null;
    if (completedSet.has(nodeId)) return null;

    if (isAvailable(entry.node)) {
      return entry;
    }

    for (const prereqId of entry.node.prerequisites || []) {
      if (!completedSet.has(prereqId)) {
        const found = findAvailablePrerequisite(prereqId, visited);
        if (found) return found;
      }
    }

    return null;
  }

  for (const stage of template.stages) {
    for (const node of stage.nodes) {
      if (completedSet.has(node.id)) continue;

      if (isAvailable(node)) {
        return {
          id: node.id,
          title: node.title,
          stageTitle: stage.title,
          reason: `Next available curriculum topic in "${stage.title}". Completing it unlocks downstream preparation milestones.`,
        };
      } else {
        const prereqEntry = findAvailablePrerequisite(node.id);
        if (prereqEntry) {
          return {
            id: prereqEntry.node.id,
            title: prereqEntry.node.title,
            stageTitle: prereqEntry.stageTitle,
            reason: `Prerequisite required to unlock "${node.title}" in "${stage.title}".`,
          };
        }
      }
    }
  }

  return null;
}

export function generateReadinessRecommendations(params: {
  derivedSkills: DerivedSkill[];
  roadmapState?: StudentRoadmapState | null;
  tasks: PreparationTask[];
  consistencyResult: ConsistencyResult;
  template?: RoadmapTemplate;
}): ReadinessRecommendation[] {
  const recommendations: ReadinessRecommendation[] = [];

  const {
    derivedSkills,
    roadmapState,
    tasks,
    consistencyResult,
    template = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE,
  } = params;

  // PRIORITY 1: Critical skill gaps (gap >= 3)
  const criticalSkills = derivedSkills
    .filter((s) => s.gap >= 3)
    .sort((a, b) => {
      if (b.gap !== a.gap) return b.gap - a.gap;
      const weightA = TECHNICAL_CATEGORY_WEIGHTS[a.category] || 0.1;
      const weightB = TECHNICAL_CATEGORY_WEIGHTS[b.category] || 0.1;
      return weightB - weightA;
    });

  if (criticalSkills.length > 0) {
    const topCritical = criticalSkills[0];
    recommendations.push({
      id: `rec-critical-${topCritical.id}`,
      type: "skill",
      title: `Eliminate Critical Gap: ${topCritical.name}`,
      reason: `${topCritical.name} is ${topCritical.gap} levels below target benchmark (Current: L${topCritical.currentLevel}, Required: L${topCritical.requiredLevel}). This blocks Interview Ready status.`,
      priority: 1,
      priorityLabel: "high",
      targetId: topCritical.id,
      actionLabel: "Assess / Practice Skill",
      actionHref: "/skills",
    });
  }

  // PRIORITY 2: Needs Improvement skills (gap === 2)
  if (recommendations.length < 3) {
    const needsImpSkills = derivedSkills
      .filter((s) => s.gap === 2)
      .sort((a, b) => {
        const weightA = TECHNICAL_CATEGORY_WEIGHTS[a.category] || 0.1;
        const weightB = TECHNICAL_CATEGORY_WEIGHTS[b.category] || 0.1;
        return weightB - weightA;
      });

    if (needsImpSkills.length > 0) {
      const topNeedsImp = needsImpSkills[0];
      recommendations.push({
        id: `rec-needs-${topNeedsImp.id}`,
        type: "skill",
        title: `Advance ${topNeedsImp.name} to Target`,
        reason: `${topNeedsImp.name} has a moderate gap of 2 levels. Moving to L${topNeedsImp.requiredLevel} directly accelerates domain readiness.`,
        priority: 2,
        priorityLabel: "medium",
        targetId: topNeedsImp.id,
        actionLabel: "Review Skill Gap",
        actionHref: "/skills",
      });
    }
  }

  // PRIORITY 3: Roadmap bottleneck
  if (recommendations.length < 3 && template && template.stages) {
    const completedSet = new Set(roadmapState?.completedNodeIds || []);
    const resolvedRoadmap = resolveRecommendedRoadmapNode(template, completedSet);

    if (resolvedRoadmap) {
      recommendations.push({
        id: `rec-roadmap-${resolvedRoadmap.id}`,
        type: "roadmap",
        title: `Complete Milestone: ${resolvedRoadmap.title}`,
        reason: resolvedRoadmap.reason,
        priority: 3,
        priorityLabel: "medium",
        targetId: resolvedRoadmap.id,
        actionLabel: "View in Roadmap",
        actionHref: "/roadmap",
      });
    }
  }

  // PRIORITY 4: Preparation execution problem
  if (recommendations.length < 3) {
    const pendingTasks = tasks.filter((t) => t.status !== "completed");
    const highPri = pendingTasks.find((t) => t.priority === "high");

    if (highPri) {
      recommendations.push({
        id: `rec-task-${highPri.id}`,
        type: "task",
        title: `Complete High-Priority Task: ${highPri.title}`,
        reason: `Pending high-priority preparation task. Consistent execution directly improves your Preparation Execution score.`,
        priority: 4,
        priorityLabel: "medium",
        targetId: highPri.id,
        actionLabel: "Go to Tasks",
        actionHref: "/tasks",
      });
    }
  }

  // PRIORITY 5: Interview / Application weakness
  if (recommendations.length < 3) {
    const placementSkills = derivedSkills
      .filter((s) => s.category === "Placement" && s.currentLevel < s.requiredLevel)
      .sort((a, b) => b.gap - a.gap);

    if (placementSkills.length > 0) {
      const weakPlacement = placementSkills[0];
      recommendations.push({
        id: `rec-interview-${weakPlacement.id}`,
        type: "interview",
        title: `Strengthen ${weakPlacement.name}`,
        reason: `Interview readiness requires at least 70% in placement topics. ${weakPlacement.name} is currently ${weakPlacement.gap} level(s) below benchmark.`,
        priority: 5,
        priorityLabel: "high",
        targetId: weakPlacement.id,
        actionLabel: "Prepare Interview Topic",
        actionHref: "/skills",
      });
    }
  }

  // PRIORITY 6: Consistency recovery
  if (recommendations.length < 3 && consistencyResult.isAvailable && consistencyResult.activeDays < 7) {
    const isRoadmapDone = Boolean(
      template &&
      template.stages &&
      roadmapState?.completedNodeIds &&
      template.stages.flatMap((s) => s.nodes).length > 0 &&
      template.stages.flatMap((s) => s.nodes).every((n) => roadmapState.completedNodeIds.includes(n.id))
    );

    recommendations.push({
      id: "rec-consistency-recovery",
      type: "consistency",
      title: isRoadmapDone ? "Maintain Preparation Routine" : "Build Daily Preparation Consistency",
      reason: isRoadmapDone
        ? `Logged ${consistencyResult.activeDays} active day${consistencyResult.activeDays === 1 ? "" : "s"} in the past 28 days. Complete daily tasks and practice to maintain placement readiness.`
        : `Only ${consistencyResult.activeDays} active day${consistencyResult.activeDays === 1 ? "" : "s"} logged in the past 28 days. Complete at least one small milestone today to build streak momentum.`,
      priority: 6,
      priorityLabel: "low",
      actionLabel: isRoadmapDone ? "View Tasks" : "View Roadmap",
      actionHref: isRoadmapDone ? "/tasks" : "/roadmap",
    });
  }

  return recommendations.slice(0, 3);
}

/**
 * Validates that every generated recommendation targeting an entity resolves to an existing entity.
 */
export function validateRecommendationTargets(
  recommendations: ReadinessRecommendation[],
  entities: {
    skills: DerivedSkill[];
    template: RoadmapTemplate;
    tasks: PreparationTask[];
  }
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  const skillIds = new Set(entities.skills.map((s) => s.id));
  const roadmapNodeIds = new Set(
    entities.template && entities.template.stages
      ? entities.template.stages.flatMap((s) => s.nodes.map((n) => n.id))
      : []
  );
  const taskIds = new Set(entities.tasks.map((t) => t.id));

  for (const rec of recommendations) {
    if (!rec.targetId) continue;

    if (rec.type === "skill") {
      if (!skillIds.has(rec.targetId)) {
        errors.push(`Skill recommendation targetId "${rec.targetId}" does not exist in skill catalog.`);
      }
    } else if (rec.type === "roadmap") {
      if (!roadmapNodeIds.has(rec.targetId)) {
        errors.push(`Roadmap recommendation targetId "${rec.targetId}" does not exist in roadmap template.`);
      }
    } else if (rec.type === "task") {
      if (!taskIds.has(rec.targetId)) {
        errors.push(`Task recommendation targetId "${rec.targetId}" does not exist in task list.`);
      }
    } else if (rec.type === "interview") {
      if (!skillIds.has(rec.targetId) && !taskIds.has(rec.targetId)) {
        errors.push(`Interview recommendation targetId "${rec.targetId}" does not exist in skills or tasks.`);
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// ===========================================================================
// 10. CANONICAL READINESS EVALUATION FUNCTION
// ===========================================================================

export function calculatePlacementReadiness(
  state: CareerPilotState,
  now: Date = new Date()
): PlacementReadinessEvaluation {
  const profile = state.profile;
  const careerGoal = state.careerGoal;
  const onboardingProfile = state.onboardingProfile;

  const targetRole =
    careerGoal?.roleName ||
    profile?.targetRole ||
    onboardingProfile?.careerGoal?.targetRole;

  if (!targetRole) {
    return {
      score: 0,
      displayScore: 0,
      level: "beginner",
      isProvisional: false,
      hasNumericScore: false,
      dataCoverage: 0,
      assessmentCoverage: 0,
      skillAssessmentCoverage: 0,
      criticalGapCount: 0,
      dimensions: {
        skills: {
          key: "skills",
          label: "Skill Competency",
          score: 0,
          maxPoints: 40,
          percentage: 0,
          weight: 0.40,
          isAvailable: false,
          details: "Profile required",
        },
        roadmap: {
          key: "roadmap",
          label: "Roadmap Coverage",
          score: 0,
          maxPoints: 20,
          percentage: 0,
          weight: 0.20,
          isAvailable: false,
          details: "Profile required",
        },
        preparation: {
          key: "preparation",
          label: "Preparation Execution",
          score: 0,
          maxPoints: 15,
          percentage: 0,
          weight: 0.15,
          isAvailable: false,
          details: "Profile required",
        },
        interview: {
          key: "interview",
          label: "Interview / Application",
          score: 0,
          maxPoints: 15,
          percentage: 0,
          weight: 0.15,
          isAvailable: false,
          details: "Profile required",
        },
        consistency: {
          key: "consistency",
          label: "Consistency",
          score: 0,
          maxPoints: 10,
          percentage: 0,
          weight: 0.10,
          isAvailable: false,
          details: "Profile required",
        },
      },
      gate: {
        isEligible: false,
        conditions: [],
        blockers: ["Profile & career goal required to evaluate placement readiness."],
      },
      strengths: [],
      blockers: [],
      recommendations: [],
      calculatedAt: now.toISOString(),
      targetRole: "Unspecified Target Role",
    };
  }

  const template = getSkillTemplate(careerGoal?.roleId, targetRole);
  const derivedSkills = deriveAllSkills(template, state.skills || []);

  // 1. Five Dimension Calculations
  const skillResult = calculateSkillCompetency(derivedSkills);
  const roadmapResult = calculateRoadmapCoverage(state.roadmap);
  const prepResult = calculatePreparationExecution(state.tasks || [], now);
  const interviewResult = calculateInterviewApplication(derivedSkills, state.tasks || [], now);
  const consistencyResult = calculateConsistency(state.activityHistory || [], now);

  // 2. Data Coverage & Provisional Status
  const coverageResult = calculateReadinessCoverage({
    skills: skillResult,
    roadmap: roadmapResult,
    preparation: prepResult,
    interview: interviewResult,
    consistency: consistencyResult,
  });

  // 3. Score Calculation (Frozen Canonical vs Provisional Missing-Dimension Mathematics)
  let calculatedScore = 0;

  if (!coverageResult.hasNumericScore) {
    calculatedScore = 0;
  } else if (coverageResult.coveragePercentage === 100) {
    // Canonical 100% full assessment: R = S + M + T + I + C
    calculatedScore =
      skillResult.score +
      roadmapResult.score +
      prepResult.score +
      interviewResult.score +
      consistencyResult.score;
  } else {
    // Provisional score formula (60% <= coverage < 100%):
    // provisionalScore = (availableEarnedPoints / availableMaximumPoints) * 100
    let availableEarnedPoints = 0;
    let availableMaximumPoints = 0;

    if (skillResult.isAvailable) {
      availableEarnedPoints += skillResult.score;
      availableMaximumPoints += DIMENSION_MAX_POINTS.skills;
    }
    if (roadmapResult.isAvailable) {
      availableEarnedPoints += roadmapResult.score;
      availableMaximumPoints += DIMENSION_MAX_POINTS.roadmap;
    }
    if (prepResult.isAvailable) {
      availableEarnedPoints += prepResult.score;
      availableMaximumPoints += DIMENSION_MAX_POINTS.preparation;
    }
    if (interviewResult.isAvailable) {
      availableEarnedPoints += interviewResult.score;
      availableMaximumPoints += DIMENSION_MAX_POINTS.interview;
    }
    if (consistencyResult.isAvailable) {
      availableEarnedPoints += consistencyResult.score;
      availableMaximumPoints += DIMENSION_MAX_POINTS.consistency;
    }

    calculatedScore = calculateProvisionalScore(availableEarnedPoints, availableMaximumPoints);
  }

  const clampedScore = Math.max(0, Math.min(100, calculatedScore));
  const displayScore = Math.round(clampedScore * 10) / 10;

  // 4. Critical Gap Count across all skills (technical + placement)
  const totalCriticalGapCount = derivedSkills.filter((s) => s.gap >= 3).length;

  // 5. Evaluate Interview Ready Gate
  const gateResult = evaluateInterviewReadyGate({
    overallScore: clampedScore,
    criticalSkillGapCount: totalCriticalGapCount,
    interviewScore: interviewResult.score,
    stage6Completion: roadmapResult.stage6Completion,
    dataCoverage: coverageResult.coveragePercentage,
  });

  // 6. Final Level Assignment
  let level = getReadinessLevel(clampedScore);
  if (level === "interview-ready" && !gateResult.isEligible) {
    level = "advanced";
  }

  // 7. Dimension Breakdown Objects
  const dimensions: {
    skills: ReadinessDimensionScore;
    roadmap: ReadinessDimensionScore;
    preparation: ReadinessDimensionScore;
    interview: ReadinessDimensionScore;
    consistency: ReadinessDimensionScore;
  } = {
    skills: {
      key: "skills",
      label: "Skill Competency",
      score: skillResult.score,
      maxPoints: 40,
      percentage: skillResult.percentage,
      weight: 0.40,
      isAvailable: skillResult.isAvailable,
      details: skillResult.isAvailable
        ? `${skillResult.technicalSkillsCount} technical competencies weighted across 7 domains`
        : "Technical skills unavailable",
    },
    roadmap: {
      key: "roadmap",
      label: "Roadmap Coverage",
      score: roadmapResult.score,
      maxPoints: 20,
      percentage: roadmapResult.percentage,
      weight: 0.20,
      isAvailable: roadmapResult.isAvailable,
      details: roadmapResult.isAvailable
        ? `${roadmapResult.completedNodeCount} of ${roadmapResult.totalNodeCount} milestones completed`
        : "Roadmap progress unavailable",
    },
    preparation: {
      key: "preparation",
      label: "Preparation Execution",
      score: prepResult.score,
      maxPoints: 15,
      percentage: prepResult.percentage,
      weight: 0.15,
      isAvailable: prepResult.isAvailable,
      details: prepResult.isAvailable
        ? `${Math.round(prepResult.completionRatio * 100)}% 30-day task completion ratio`
        : "Preparation execution unavailable",
    },
    interview: {
      key: "interview",
      label: "Interview / Application",
      score: interviewResult.score,
      maxPoints: 15,
      percentage: interviewResult.percentage,
      weight: 0.15,
      isAvailable: interviewResult.isAvailable,
      details: interviewResult.isAvailable
        ? "Placement skill benchmark attainment & interview tasks"
        : "Interview & application unavailable",
    },
    consistency: {
      key: "consistency",
      label: "Consistency",
      score: consistencyResult.score,
      maxPoints: 10,
      percentage: consistencyResult.percentage,
      weight: 0.10,
      isAvailable: consistencyResult.isAvailable,
      details: consistencyResult.isAvailable
        ? `${consistencyResult.activeDays} active ${consistencyResult.activeDays === 1 ? "day" : "days"} in 28 days (${consistencyResult.currentStreak}-day streak)`
        : "Consistency history unavailable",
    },
  };

  // 8. Strengths, Blockers, Recommendations
  const { strengths, blockers } = extractStrengthsAndBlockers(derivedSkills, roadmapResult, prepResult);

  const recommendations = generateReadinessRecommendations({
    derivedSkills,
    roadmapState: state.roadmap,
    tasks: state.tasks || [],
    consistencyResult,
  });

  return {
    score: clampedScore,
    displayScore,
    level,
    isProvisional: coverageResult.isProvisional,
    hasNumericScore: coverageResult.hasNumericScore,
    dataCoverage: coverageResult.coveragePercentage,
    assessmentCoverage: skillResult.assessmentCoverage,
    skillAssessmentCoverage: skillResult.assessmentCoverage,
    criticalGapCount: totalCriticalGapCount,
    dimensions,
    gate: gateResult,
    strengths,
    blockers,
    recommendations,
    calculatedAt: now.toISOString(),
    targetRole,
  };
}

// ===========================================================================
// 11. HISTORICAL SNAPSHOT ENGINE
// ===========================================================================

export function createReadinessSnapshot(
  evaluation: PlacementReadinessEvaluation,
  now: Date = new Date()
): ReadinessSnapshot {
  const dateStr = getLocalTodayDateString(now);
  const timestamp = now.toISOString();

  return {
    id: `snap-${dateStr}`,
    snapshotType: "readiness",
    algorithmVersion: ALGORITHM_VERSION,
    timestamp,
    date: dateStr,
    score: evaluation.score,
    level: evaluation.level,
    isProvisional: evaluation.isProvisional,
    dataCoverage: evaluation.dataCoverage,
    dimensions: {
      skills: evaluation.dimensions.skills.score,
      roadmap: evaluation.dimensions.roadmap.score,
      preparation: evaluation.dimensions.preparation.score,
      interview: evaluation.dimensions.interview.score,
      consistency: evaluation.dimensions.consistency.score,
    },
    criticalGapCount: evaluation.criticalGapCount,
    overallProgress: Math.round(evaluation.dimensions.roadmap.percentage),
    readinessScore: Math.round(evaluation.score),
    completedTasks: evaluation.dimensions.preparation.score > 0 ? 1 : 0,
    streak: Math.round(evaluation.dimensions.consistency.score),
  };
}

/**
 * Records or updates at most ONE readiness snapshot per local calendar day.
 * Returns updated progressSnapshots array without mutating past days.
 */
export function syncDailyReadinessSnapshot(
  existingSnapshots: (ReadinessSnapshot | any)[] = [],
  evaluation: PlacementReadinessEvaluation | ReadinessSnapshot,
  now: Date = new Date()
): (ReadinessSnapshot | any)[] {
  // Only record snapshot if there is enough data for a numeric score
  if ("hasNumericScore" in evaluation && evaluation.hasNumericScore === false) {
    return existingSnapshots;
  }

  const todayStr = getLocalTodayDateString(now);
  const newSnapshot: ReadinessSnapshot =
    "algorithmVersion" in evaluation
      ? { ...(evaluation as ReadinessSnapshot), snapshotType: "readiness", date: (evaluation as ReadinessSnapshot).date || todayStr }
      : createReadinessSnapshot(evaluation, now);

  const list = Array.isArray(existingSnapshots) ? [...existingSnapshots] : [];
  const todayIndex = list.findIndex(
    (s) => s && s.date === todayStr && (!s.snapshotType || s.snapshotType === "readiness")
  );

  if (todayIndex >= 0) {
    // If today's snapshot exists, update today's snapshot with current calculation
    list[todayIndex] = {
      ...list[todayIndex],
      ...newSnapshot,
      id: list[todayIndex].id || newSnapshot.id,
    };
  } else {
    // Append today's new snapshot
    list.push(newSnapshot);
  }

  // Sort chronologically by date
  return list.sort((a, b) => (a.date > b.date ? 1 : -1));
}

export const synchronizeDailyReadinessSnapshot = syncDailyReadinessSnapshot;
