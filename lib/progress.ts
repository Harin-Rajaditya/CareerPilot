import {
  CareerPilotState,
  PreparationProgressEvaluation,
  ProgressBand,
  ProgressDimensionKey,
  ProgressDimensionScore,
  ProgressSnapshot,
  ProgressTrend,
  ProgressTrendDirection,
  CategoryProgressItem,
  CategoryProgressStatus,
  ConsistencyAnalytics,
  ProgressInsight,
  FocusArea,
  RoadmapState,
  PreparationTask,
  StudentSkill,
  SkillProgress,
  ActivityRecord,
  RoadmapTemplate,
  RoleSkillTemplate,
} from "@/types";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "@/data/roadmap-templates";
import {
  SOFTWARE_ENGINEER_SKILL_TEMPLATE,
  getFallbackSkillTemplate,
} from "@/data/skill-templates";
import { getSkillTemplate } from "@/lib/skills";

// ===========================================================================
// CONSTANTS & FROZEN PROGRESS WEIGHTS
// ===========================================================================

export const PROGRESS_WEIGHTS = {
  roadmap: 0.50, // 50 points maximum
  tasks: 0.30,   // 30 points maximum
  skills: 0.20,  // 20 points maximum
} as const;

export const PROGRESS_DIMENSION_MAX = {
  roadmap: 50,
  tasks: 30,
  skills: 20,
} as const;

export const MIN_PROGRESS_NUMERIC_COVERAGE = 60;
export const PROGRESS_ALGORITHM_VERSION = "v1" as const;

export const PROGRESS_BAND_CONFIG: Record<
  ProgressBand,
  { label: string; min: number; max: number; description: string }
> = {
  "getting-started": {
    label: "Getting Started",
    min: 0,
    max: 24,
    description: "Initial preparation setup. Begin tackling your foundational roadmap nodes and first tasks.",
  },
  "building-momentum": {
    label: "Building Momentum",
    min: 25,
    max: 49,
    description: "Consistent preparation underway with active tasks and early curriculum progress.",
  },
  "strong-progress": {
    label: "Strong Progress",
    min: 50,
    max: 74,
    description: "Substantial preparation milestones completed across roadmap topics, tasks, and skill audits.",
  },
  "high-progress": {
    label: "High Progress",
    min: 75,
    max: 100,
    description: "Comprehensive preparation execution across the full syllabus and task catalog.",
  },
};

const MEANINGFUL_ACTIVITY_TYPES = new Set([
  "roadmap_node_started",
  "roadmap_node_completed",
  "task_started",
  "task_completed",
  "skill_assessed",
]);

// Standard CareerPilot category taxonomy
export const PROGRESS_TAXONOMY_CATEGORIES = [
  "Programming",
  "DSA",
  "Core CS",
  "Development",
  "Databases",
  "Engineering",
  "Projects",
  "Placement",
] as const;

// Helper to format local date YYYY-MM-DD
function getLocalDateString(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// ===========================================================================
// 1. ROADMAP PROGRESS — 50%
// ===========================================================================

/**
 * Calculates overall roadmap progress percentage (0-100) and weighted points (0-50).
 * RoadmapProgress = (completed roadmap nodes / total roadmap nodes) * 100
 * If no roadmap data exists: dimension unavailable.
 */
export function calculateRoadmapProgress(
  roadmap: RoadmapState | null,
  template: RoadmapTemplate = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE
): ProgressDimensionScore {
  const totalNodes =
    template && template.stages
      ? template.stages.reduce((acc, stage) => acc + (stage.nodes?.length || 0), 0)
      : 42;

  if (!roadmap || !roadmap.completedNodeIds || totalNodes === 0) {
    return {
      key: "roadmap",
      label: "Roadmap Progress",
      percentage: 0,
      score: 0,
      maxPoints: PROGRESS_DIMENSION_MAX.roadmap,
      weight: PROGRESS_WEIGHTS.roadmap,
      isAvailable: false,
      completedCount: 0,
      totalCount: totalNodes,
      details: "No active roadmap initialized",
    };
  }

  const completedSet = new Set(roadmap.completedNodeIds);
  // Count nodes completed that belong to this roadmap curriculum
  let completedCount = 0;
  if (template && template.stages) {
    for (const stage of template.stages) {
      for (const node of stage.nodes) {
        if (completedSet.has(node.id)) {
          completedCount++;
        }
      }
    }
  } else {
    completedCount = completedSet.size;
  }

  const percentage = Math.min(100, Math.max(0, (completedCount / totalNodes) * 100));
  const score = Math.round(PROGRESS_WEIGHTS.roadmap * percentage * 100) / 100;

  return {
    key: "roadmap",
    label: "Roadmap Progress",
    percentage: Math.round(percentage * 10) / 10,
    score,
    maxPoints: PROGRESS_DIMENSION_MAX.roadmap,
    weight: PROGRESS_WEIGHTS.roadmap,
    isAvailable: true,
    completedCount,
    totalCount: totalNodes,
    details: `${completedCount} of ${totalNodes} curriculum milestones completed`,
  };
}

// ===========================================================================
// 2. TASK COMPLETION — 30%
// ===========================================================================

/**
 * Calculates preparation task completion percentage (0-100) and weighted points (0-30).
 * TaskCompletion = (completed active tasks / total active tasks) * 100
 * If zero active tasks exist: dimension unavailable.
 */
export function calculateTaskCompletion(
  tasks: PreparationTask[] | null
): ProgressDimensionScore {
  const list = Array.isArray(tasks) ? tasks : [];
  const totalTasks = list.length;

  if (totalTasks === 0) {
    return {
      key: "tasks",
      label: "Task Completion",
      percentage: 0,
      score: 0,
      maxPoints: PROGRESS_DIMENSION_MAX.tasks,
      weight: PROGRESS_WEIGHTS.tasks,
      isAvailable: false,
      completedCount: 0,
      totalCount: 0,
      details: "No preparation tasks created yet",
    };
  }

  const completedCount = list.filter((t) => t.status === "completed").length;
  const percentage = Math.min(100, Math.max(0, (completedCount / totalTasks) * 100));
  const score = Math.round(PROGRESS_WEIGHTS.tasks * percentage * 100) / 100;

  return {
    key: "tasks",
    label: "Task Completion",
    percentage: Math.round(percentage * 10) / 10,
    score,
    maxPoints: PROGRESS_DIMENSION_MAX.tasks,
    weight: PROGRESS_WEIGHTS.tasks,
    isAvailable: true,
    completedCount,
    totalCount: totalTasks,
    details: `${completedCount} of ${totalTasks} preparation tasks completed`,
  };
}

// ===========================================================================
// 3. SKILL ASSESSMENT COVERAGE — 20%
// ===========================================================================

/**
 * Calculates skill assessment coverage percentage (0-100) and weighted points (0-20).
 * SkillAssessmentCoverage = (explicitly assessed skills / total skills in catalog) * 100
 * Measures assessment coverage ONLY (not proficiency/competence).
 * If skill catalog is empty or unavailable: dimension unavailable.
 */
export function calculateSkillAssessmentCoverage(
  template: RoleSkillTemplate | null,
  studentSkills: (StudentSkill | SkillProgress)[] | null
): ProgressDimensionScore {
  if (!template || !template.skills || template.skills.length === 0) {
    return {
      key: "skills",
      label: "Skill Assessment Coverage",
      percentage: 0,
      score: 0,
      maxPoints: PROGRESS_DIMENSION_MAX.skills,
      weight: PROGRESS_WEIGHTS.skills,
      isAvailable: false,
      completedCount: 0,
      totalCount: 0,
      details: "Skill catalog unavailable",
    };
  }

  const totalSkills = template.skills.length;
  const list = Array.isArray(studentSkills) ? studentSkills : [];

  // Set of skills that have been explicitly assessed
  const assessedSkillIds = new Set<string>();

  for (const s of list) {
    if (!s) continue;
    if ("skillId" in s && s.skillId) {
      if ((s as any).isSelfAssessed !== false && (s.lastAssessedAt || (s as any).isSelfAssessed)) {
        assessedSkillIds.add(s.skillId);
      } else if (s.lastAssessedAt) {
        assessedSkillIds.add(s.skillId);
      }
    } else if ("id" in s && (s as any).id) {
      assessedSkillIds.add((s as any).id);
    }
  }

  // Count template skills that have matching assessment
  let assessedCount = 0;
  for (const skill of template.skills) {
    if (assessedSkillIds.has(skill.id)) {
      assessedCount++;
    }
  }

  const percentage = Math.min(100, Math.max(0, (assessedCount / totalSkills) * 100));
  const score = Math.round(PROGRESS_WEIGHTS.skills * percentage * 100) / 100;

  return {
    key: "skills",
    label: "Skill Assessment Coverage",
    percentage: Math.round(percentage * 10) / 10,
    score,
    maxPoints: PROGRESS_DIMENSION_MAX.skills,
    weight: PROGRESS_WEIGHTS.skills,
    isAvailable: true,
    completedCount: assessedCount,
    totalCount: totalSkills,
    details: `${assessedCount} of ${totalSkills} catalog skills assessed`,
  };
}

// ===========================================================================
// 4. PROGRESS BAND DERIVATION
// ===========================================================================

export function getProgressBand(score: number): ProgressBand {
  if (score >= 75) return "high-progress";
  if (score >= 50) return "strong-progress";
  if (score >= 25) return "building-momentum";
  return "getting-started";
}

export function getProgressBandLabel(band: ProgressBand): string {
  return PROGRESS_BAND_CONFIG[band].label;
}

/**
 * Calculates provisional progress score when data coverage is between 60% and 99%.
 * Formula: provisionalScore = (availableEarnedPoints / availableMaximumPoints) * 100
 * where availableMaximumPoints is the sum of max weights for available dimensions only.
 */
export function calculateProvisionalProgressScore(
  availableEarnedPoints: number,
  availableMaximumPoints: number
): number {
  if (availableMaximumPoints <= 0) return 0;
  const score = (availableEarnedPoints / availableMaximumPoints) * 100;
  return Math.max(0, Math.min(100, Math.round(score * 100) / 100));
}

// ===========================================================================
// 5. CANONICAL PREPARATION PROGRESS EVALUATION
// ===========================================================================

/**
 * Pure evaluation function for Preparation Progress /100.
 *
 * Progress = 0.50 * RoadmapProgress + 0.30 * TaskCompletion + 0.20 * SkillAssessmentCoverage
 *
 * Missing Data Rules:
 * - Coverage < 60%: no numeric progress score.
 * - 60% <= Coverage < 100%: provisional progress score = (availableEarned / availableMax) * 100.
 * - Coverage = 100%: canonical 100-point formula directly.
 * - Unavailable dimensions are NEVER penalized as zero.
 */
export function calculatePreparationProgress(
  state: CareerPilotState,
  now: Date = new Date()
): PreparationProgressEvaluation {
  const profile = state.profile;
  const careerGoal = state.careerGoal;
  const onboardingProfile = state.onboardingProfile;

  const targetRole =
    careerGoal?.roleName ||
    profile?.targetRole ||
    onboardingProfile?.careerGoal?.targetRole;

  // Resolve skill template only if targetRole is defined
  const skillTemplate = targetRole
    ? getSkillTemplate(careerGoal?.roleId, targetRole)
    : null;

  // 1. Calculate each dimension
  const roadmapScore = calculateRoadmapProgress(state.roadmap);
  const taskScore = calculateTaskCompletion(state.tasks || []);
  const skillScore = calculateSkillAssessmentCoverage(skillTemplate, state.skills || []);

  // 2. Data coverage calculation
  let availableMax = 0;
  let availableEarned = 0;

  if (roadmapScore.isAvailable) {
    availableMax += PROGRESS_DIMENSION_MAX.roadmap;
    availableEarned += roadmapScore.score;
  }
  if (taskScore.isAvailable) {
    availableMax += PROGRESS_DIMENSION_MAX.tasks;
    availableEarned += taskScore.score;
  }
  if (skillScore.isAvailable) {
    availableMax += PROGRESS_DIMENSION_MAX.skills;
    availableEarned += skillScore.score;
  }

  const dataCoverage = Math.round(availableMax);
  const hasNumericScore = dataCoverage >= MIN_PROGRESS_NUMERIC_COVERAGE;
  const isProvisional = dataCoverage < 100;

  // 3. Score calculation
  let finalScore = 0;
  if (!hasNumericScore) {
    finalScore = 0;
  } else if (dataCoverage === 100) {
    // Canonical formula
    finalScore = roadmapScore.score + taskScore.score + skillScore.score;
  } else {
    // Provisional renormalized formula: (availableEarned / availableMax) * 100
    finalScore = calculateProvisionalProgressScore(availableEarned, availableMax);
  }

  const clampedScore = Math.max(0, Math.min(100, Math.round(finalScore * 100) / 100));
  const displayScore = Math.round(clampedScore * 10) / 10;
  const band = getProgressBand(clampedScore);
  const bandLabel = getProgressBandLabel(band);

  return {
    score: clampedScore,
    displayScore,
    band,
    bandLabel,
    isProvisional,
    hasNumericScore,
    dataCoverage,
    dimensions: {
      roadmap: roadmapScore,
      tasks: taskScore,
      skills: skillScore,
    },
    calculatedAt: now.toISOString(),
  };
}

// ===========================================================================
// 6. HISTORICAL SNAPSHOTS ENGINE
// ===========================================================================

/**
 * Creates a ProgressSnapshot object conforming to the Phase 7 contract.
 */
export function createProgressSnapshot(
  evaluation: PreparationProgressEvaluation,
  now: Date = new Date()
): ProgressSnapshot {
  const dateStr = getLocalDateString(now);
  const timestamp = now.toISOString();

  return {
    id: `snap-progress-${dateStr}`,
    snapshotType: "progress",
    algorithmVersion: PROGRESS_ALGORITHM_VERSION,
    date: dateStr,
    timestamp,
    score: evaluation.score,
    band: evaluation.band,
    isProvisional: evaluation.isProvisional,
    dataCoverage: evaluation.dataCoverage,
    components: {
      roadmap: evaluation.dimensions.roadmap.percentage,
      tasks: evaluation.dimensions.tasks.percentage,
      skillAssessmentCoverage: evaluation.dimensions.skills.percentage,
    },
    componentScores: {
      roadmap: evaluation.dimensions.roadmap.score,
      tasks: evaluation.dimensions.tasks.score,
      skillAssessmentCoverage: evaluation.dimensions.skills.score,
    },
    overallProgress: Math.round(evaluation.score),
    readinessScore: Math.round(evaluation.score),
    completedTasks: evaluation.dimensions.tasks.completedCount,
    streak: 0,
  };
}

/**
 * Synchronizes at most ONE progress snapshot per local calendar day.
 * - If today's progress snapshot exists: updates in place.
 * - Past-day progress snapshots are immutable.
 * - Preserves readiness snapshots untouched.
 */
export function syncDailyProgressSnapshot(
  existingSnapshots: (ProgressSnapshot | any)[] = [],
  evaluation: PreparationProgressEvaluation | ProgressSnapshot,
  now: Date = new Date()
): (ProgressSnapshot | any)[] {
  // Only record snapshot if there is enough data for a numeric score
  if ("hasNumericScore" in evaluation && evaluation.hasNumericScore === false) {
    return existingSnapshots;
  }

  const todayStr = getLocalDateString(now);
  const newSnapshot: ProgressSnapshot =
    "algorithmVersion" in evaluation && (evaluation as ProgressSnapshot).snapshotType === "progress"
      ? {
          ...(evaluation as ProgressSnapshot),
          date: (evaluation as ProgressSnapshot).date || todayStr,
        }
      : createProgressSnapshot(evaluation as PreparationProgressEvaluation, now);

  const list = Array.isArray(existingSnapshots) ? [...existingSnapshots] : [];
  const todayIndex = list.findIndex(
    (s) => s && s.date === todayStr && s.snapshotType === "progress"
  );

  if (todayIndex >= 0) {
    list[todayIndex] = {
      ...list[todayIndex],
      ...newSnapshot,
      id: list[todayIndex].id || newSnapshot.id,
    };
  } else {
    list.push(newSnapshot);
  }

  return list.sort((a, b) => (a.date > b.date ? 1 : -1));
}

// ===========================================================================
// 7. PROGRESS TREND (7d, 30d, 90d, All Time)
// ===========================================================================

export function calculateProgressTrend(
  snapshots: ProgressSnapshot[] = [],
  currentScore: number,
  windowDays: 7 | 30 | 90 | "all" = 7,
  now: Date = new Date()
): ProgressTrend {
  const progressSnaps = (snapshots || []).filter(
    (s) => Boolean(s && s.snapshotType === "progress")
  );

  const nowTime = now.getTime();
  let filtered = progressSnaps;

  if (windowDays !== "all") {
    const cutoffTime = nowTime - (windowDays - 1) * 24 * 60 * 60 * 1000;
    filtered = progressSnaps.filter((s) => {
      const snapTime = new Date(s.date).getTime();
      return !Number.isNaN(snapTime) && snapTime >= cutoffTime;
    });
  }

  filtered.sort((a, b) => (a.date > b.date ? 1 : -1));

  const previousSnapshot = filtered.length > 0 ? filtered[0] : null;
  const previousProgress = previousSnapshot ? previousSnapshot.score : null;

  let change = 0;
  if (previousProgress !== null) {
    change = Math.round((currentScore - previousProgress) * 10) / 10;
  }

  let direction: ProgressTrendDirection = "stable";
  if (change > 0) direction = "improving";
  else if (change < 0) direction = "declining";

  return {
    currentProgress: currentScore,
    previousProgress,
    change,
    direction,
    snapshots: filtered,
  };
}

// ===========================================================================
// 8. CATEGORY PROGRESS
// ===========================================================================

export function calculateCategoryProgress(
  state: CareerPilotState
): {
  categories: CategoryProgressItem[];
  strongestAreas: CategoryProgressItem[];
  developingAreas: CategoryProgressItem[];
  weakestAreas: CategoryProgressItem[];
} {
  const profile = state.profile;
  const careerGoal = state.careerGoal;
  const targetRole =
    careerGoal?.roleName || profile?.targetRole || "Software Engineer";

  const skillTemplate = getSkillTemplate(careerGoal?.roleId, targetRole);
  const roadmap = state.roadmap;
  const tasks = state.tasks || [];
  const studentSkills = state.skills || [];

  const completedNodes = new Set(roadmap?.completedNodeIds || []);

  const assessedSkills = new Set<string>();
  for (const s of studentSkills) {
    if (!s) continue;
    if ("skillId" in s && (s.lastAssessedAt || (s as any).isSelfAssessed)) {
      assessedSkills.add(s.skillId);
    } else if ("id" in s && (s as any).id) {
      assessedSkills.add((s as any).id);
    }
  }

  // Aggregate by standard taxonomy categories
  const categoryMap = new Map<string, CategoryProgressItem>();

  for (const cat of PROGRESS_TAXONOMY_CATEGORIES) {
    categoryMap.set(cat, {
      category: cat,
      roadmapNodesCompleted: 0,
      roadmapNodesTotal: 0,
      roadmapPercentage: 0,
      tasksCompleted: 0,
      tasksTotal: 0,
      taskPercentage: 0,
      skillsAssessed: 0,
      skillsTotal: 0,
      skillAssessmentPercentage: 0,
      overallCategoryPercentage: 0,
      status: "developing",
    });
  }

  // 1. Roadmap nodes mapped to categories
  // Stage 1 -> Programming, Stage 2 -> DSA, Stage 3 -> Core CS, Stage 4 -> Development, Stage 5 -> Projects, Stage 6 -> Placement
  const STAGE_CATEGORY_MAP: Record<number, string> = {
    1: "Programming",
    2: "DSA",
    3: "Core CS",
    4: "Development",
    5: "Projects",
    6: "Placement",
  };

  if (SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages) {
    for (const stage of SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages) {
      const cat = STAGE_CATEGORY_MAP[stage.stageNumber] || "Engineering";
      const item = categoryMap.get(cat);
      if (item) {
        for (const node of stage.nodes) {
          item.roadmapNodesTotal++;
          if (completedNodes.has(node.id)) {
            item.roadmapNodesCompleted++;
          }
        }
      }
    }
  }

  // 2. Tasks mapped by category
  for (const task of tasks) {
    const rawCat = (task.category || "").trim().toLowerCase();
    let matchedCat: string = "Engineering";

    if (rawCat.includes("dsa") || rawCat.includes("algo")) matchedCat = "DSA";
    else if (rawCat.includes("prog") || rawCat.includes("code")) matchedCat = "Programming";
    else if (rawCat.includes("core") || rawCat.includes("cs")) matchedCat = "Core CS";
    else if (rawCat.includes("dev") || rawCat.includes("web")) matchedCat = "Development";
    else if (rawCat.includes("db") || rawCat.includes("sql")) matchedCat = "Databases";
    else if (rawCat.includes("proj")) matchedCat = "Projects";
    else if (rawCat.includes("interview") || rawCat.includes("resume") || rawCat.includes("aptitude"))
      matchedCat = "Placement";

    const item = categoryMap.get(matchedCat);
    if (item) {
      item.tasksTotal++;
      if (task.status === "completed") {
        item.tasksCompleted++;
      }
    }
  }

  // 3. Skills mapped by category
  if (skillTemplate.skills) {
    for (const skill of skillTemplate.skills) {
      const item = categoryMap.get(skill.category);
      if (item) {
        item.skillsTotal++;
        if (assessedSkills.has(skill.id)) {
          item.skillsAssessed++;
        }
      }
    }
  }

  // Calculate percentages and overall score for each category
  const categoriesList: CategoryProgressItem[] = [];

  for (const item of categoryMap.values()) {
    item.roadmapPercentage =
      item.roadmapNodesTotal > 0
        ? Math.round((item.roadmapNodesCompleted / item.roadmapNodesTotal) * 100)
        : 0;

    item.taskPercentage =
      item.tasksTotal > 0
        ? Math.round((item.tasksCompleted / item.tasksTotal) * 100)
        : 0;

    item.skillAssessmentPercentage =
      item.skillsTotal > 0
        ? Math.round((item.skillsAssessed / item.skillsTotal) * 100)
        : 0;

    // Available weights for this category
    let catAvailableWeight = 0;
    let catEarned = 0;

    if (item.roadmapNodesTotal > 0) {
      catAvailableWeight += 0.50;
      catEarned += 0.50 * item.roadmapPercentage;
    }
    if (item.tasksTotal > 0) {
      catAvailableWeight += 0.30;
      catEarned += 0.30 * item.taskPercentage;
    }
    if (item.skillsTotal > 0) {
      catAvailableWeight += 0.20;
      catEarned += 0.20 * item.skillAssessmentPercentage;
    }

    item.overallCategoryPercentage =
      catAvailableWeight > 0 ? Math.round(catEarned / catAvailableWeight) : 0;

    categoriesList.push(item);
  }

  // Sort descending by overall percentage
  categoriesList.sort((a, b) => b.overallCategoryPercentage - a.overallCategoryPercentage);

  // Assign status
  const strongestAreas = categoriesList.slice(0, 3).map((c) => ({ ...c, status: "strongest" as const }));
  const weakestAreas = categoriesList
    .slice(-3)
    .reverse()
    .map((c) => ({ ...c, status: "weakest" as const }));
  const developingAreas = categoriesList
    .slice(3, -3)
    .map((c) => ({ ...c, status: "developing" as const }));

  return {
    categories: categoriesList,
    strongestAreas,
    developingAreas,
    weakestAreas,
  };
}

// ===========================================================================
// 9. CONSISTENCY ANALYTICS
// ===========================================================================

export function calculateConsistencyAnalytics(
  activityHistory: ActivityRecord[] = [],
  now: Date = new Date()
): ConsistencyAnalytics {
  const activeDates = new Set<string>();

  for (const record of activityHistory) {
    if (!MEANINGFUL_ACTIVITY_TYPES.has(record.type)) continue;
    const dateStr = record.timestamp || record.createdAt;
    if (!dateStr) continue;
    const parsed = new Date(dateStr);
    if (!Number.isNaN(parsed.getTime())) {
      activeDates.add(getLocalDateString(parsed));
    }
  }

  const nowTime = now.getTime();
  const dayMs = 24 * 60 * 60 * 1000;

  // Active days in last 7 days
  let activeDays7 = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(nowTime - i * dayMs);
    if (activeDates.has(getLocalDateString(d))) {
      activeDays7++;
    }
  }

  // Active days in last 28 days
  let activeDays28 = 0;
  for (let i = 0; i < 28; i++) {
    const d = new Date(nowTime - i * dayMs);
    if (activeDates.has(getLocalDateString(d))) {
      activeDays28++;
    }
  }

  // Current Streak (consecutive days ending today or yesterday)
  let currentStreak = 0;
  const checkDate = new Date(now);
  let checkStr = getLocalDateString(checkDate);

  if (!activeDates.has(checkStr)) {
    // If not active today, check yesterday
    checkDate.setDate(checkDate.getDate() - 1);
    checkStr = getLocalDateString(checkDate);
  }

  while (activeDates.has(checkStr)) {
    currentStreak++;
    checkDate.setDate(checkDate.getDate() - 1);
    checkStr = getLocalDateString(checkDate);
  }

  // Longest Streak across all recorded dates
  let longestStreak = 0;
  if (activeDates.size > 0) {
    const sortedDates = Array.from(activeDates).sort();
    let currentRun = 0;
    let prevDate: Date | null = null;

    for (const dStr of sortedDates) {
      const curDate = new Date(dStr);
      if (prevDate) {
        const diffDays = Math.round((curDate.getTime() - prevDate.getTime()) / dayMs);
        if (diffDays === 1) {
          currentRun++;
        } else {
          currentRun = 1;
        }
      } else {
        currentRun = 1;
      }
      prevDate = curDate;
      if (currentRun > longestStreak) {
        longestStreak = currentRun;
      }
    }
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    activeDays7,
    activeDays28,
    totalActiveDays: activeDates.size,
    recentActivityDates: Array.from(activeDates).sort().reverse().slice(0, 14),
  };
}

// ===========================================================================
// 10. PROGRESS INSIGHTS ENGINE (DETERMINISTIC)
// ===========================================================================

export function generateProgressInsights(params: {
  evaluation: PreparationProgressEvaluation;
  trend: ProgressTrend;
  consistency: ConsistencyAnalytics;
}): ProgressInsight[] {
  const insights: ProgressInsight[] = [];
  const { evaluation, trend, consistency } = params;

  // 1. Trend Insights
  if (trend.direction === "improving" && trend.change >= 3) {
    insights.push({
      id: "insight-improving",
      type: "improving",
      title: "Preparation Momentum Accelerating",
      description: `Your preparation progress increased by +${trend.change}% over the observation window. Maintain this execution pace.`,
      impact: "positive",
    });
  } else if (trend.direction === "declining" && Math.abs(trend.change) >= 3) {
    insights.push({
      id: "insight-declining",
      type: "declining",
      title: "Preparation Velocity Slower Recently",
      description: `Preparation progress is down by ${trend.change}% relative to previous periods. Complete pending tasks to resume upward trend.`,
      impact: "warning",
    });
  }

  // 2. Consistency Insights
  if (consistency.activeDays7 >= 5) {
    insights.push({
      id: "insight-consistent",
      type: "consistent",
      title: "Consistent Daily Cadence",
      description: `You logged active preparation on ${consistency.activeDays7} of the last 7 days with a ${consistency.currentStreak}-day active streak.`,
      impact: "positive",
    });
  } else if (consistency.activeDays7 <= 1 && consistency.totalActiveDays > 0) {
    insights.push({
      id: "insight-stagnating",
      type: "stagnating",
      title: "Activity Stagnation Detected",
      description: `Only ${consistency.activeDays7} active preparation day recorded in the past 7 days. Consistency directly accelerates preparation.`,
      impact: "warning",
    });
  }

  // 3. Dimensional Gaps
  const roadmapPct = evaluation.dimensions.roadmap.percentage;
  const taskPct = evaluation.dimensions.tasks.percentage;
  const skillPct = evaluation.dimensions.skills.percentage;

  if (taskPct >= 50 && roadmapPct < 30) {
    insights.push({
      id: "insight-roadmap-gap",
      type: "roadmap_gap",
      title: "Roadmap Milestones Lagging Tasks",
      description: `Task completion (${taskPct}%) is progressing faster than core curriculum milestones (${roadmapPct}%). Align daily tasks with roadmap nodes.`,
      impact: "neutral",
    });
  }

  if (roadmapPct >= 50 && taskPct < 25 && evaluation.dimensions.tasks.isAvailable) {
    insights.push({
      id: "insight-task-gap",
      type: "task_gap",
      title: "Hands-on Practice Execution Needed",
      description: `Curriculum milestone coverage (${roadmapPct}%) exceeds active task execution (${taskPct}%). Convert roadmap concepts into completed exercises.`,
      impact: "neutral",
    });
  }

  if (skillPct < 50 && evaluation.dimensions.skills.isAvailable) {
    insights.push({
      id: "insight-skill-assessment-gap",
      type: "skill_assessment_gap",
      title: "Skill Assessment Incomplete",
      description: `Only ${skillPct}% of target role skills have been self-assessed. Complete your skill audits to get accurate gap analytics.`,
      impact: "warning",
    });
  }

  return insights.slice(0, 4);
}

// ===========================================================================
// 11. FOCUS AREAS ENGINE (ANALYTICAL)
// ===========================================================================

export function generateFocusAreas(params: {
  categoryProgress: { categories: CategoryProgressItem[]; weakestAreas: CategoryProgressItem[] };
  evaluation: PreparationProgressEvaluation;
}): FocusArea[] {
  const focusAreas: FocusArea[] = [];
  const { categoryProgress, evaluation } = params;

  // 1. Weakest Category
  if (categoryProgress.weakestAreas.length > 0) {
    const weakest = categoryProgress.weakestAreas[0];
    focusAreas.push({
      id: `focus-cat-${weakest.category.toLowerCase().replace(/\s+/g, "-")}`,
      title: `${weakest.category} Preparation Lagging`,
      category: weakest.category,
      reason: `Overall progress in ${weakest.category} is only ${weakest.overallCategoryPercentage}%. Lowest across all curriculum domains.`,
      metricLabel: "Domain Progress",
      metricValue: `${weakest.overallCategoryPercentage}%`,
      suggestedAction: `Review ${weakest.category} roadmap milestones`,
      actionHref: "/roadmap",
    });
  }

  // 2. Unassessed Skills
  if (evaluation.dimensions.skills.percentage < 70 && evaluation.dimensions.skills.isAvailable) {
    const unassessed = evaluation.dimensions.skills.totalCount - evaluation.dimensions.skills.completedCount;
    focusAreas.push({
      id: "focus-unassessed-skills",
      title: "Audit Unassessed Competencies",
      category: "Skills",
      reason: `${unassessed} technical competencies in your target role catalog remain unassessed.`,
      metricLabel: "Assessment Coverage",
      metricValue: `${evaluation.dimensions.skills.percentage}%`,
      suggestedAction: "Complete skill assessments",
      actionHref: "/skills",
    });
  }

  // 3. Roadmap Milestone Unlock
  if (evaluation.dimensions.roadmap.percentage < 60 && evaluation.dimensions.roadmap.isAvailable) {
    const remaining = evaluation.dimensions.roadmap.totalCount - evaluation.dimensions.roadmap.completedCount;
    focusAreas.push({
      id: "focus-roadmap-backlog",
      title: "Advance Core Curriculum Topics",
      category: "Roadmap",
      reason: `${remaining} curriculum topics remain to complete full syllabus coverage.`,
      metricLabel: "Milestones Done",
      metricValue: `${evaluation.dimensions.roadmap.completedCount}/${evaluation.dimensions.roadmap.totalCount}`,
      suggestedAction: "View Next Roadmap Node",
      actionHref: "/roadmap",
    });
  }

  // 4. Tasks Backlog
  if (evaluation.dimensions.tasks.percentage < 50 && evaluation.dimensions.tasks.isAvailable) {
    const remainingTasks = evaluation.dimensions.tasks.totalCount - evaluation.dimensions.tasks.completedCount;
    focusAreas.push({
      id: "focus-tasks-backlog",
      title: "Clear Pending Preparation Tasks",
      category: "Tasks",
      reason: `${remainingTasks} active tasks are currently unfinished in your preparation queue.`,
      metricLabel: "Pending Tasks",
      metricValue: `${remainingTasks} pending`,
      suggestedAction: "Go to Task Manager",
      actionHref: "/tasks",
    });
  }

  return focusAreas.slice(0, 3);
}
