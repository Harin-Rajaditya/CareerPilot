import {
  AchievementRecord,
  AchievementDefinition,
  AchievementCategory,
  ActivityRecord,
  CareerPilotState,
} from "@/types";
import {
  ACHIEVEMENT_DEFINITIONS,
  ACHIEVEMENT_MAP,
  getAchievementDefinition,
} from "@/data/achievement-definitions";
import { getRoadmapTemplate } from "@/lib/roadmap";
import { getSkillTemplate } from "@/lib/skills";
import { calculatePlacementReadiness } from "@/lib/readiness";
import {
  calculatePreparationProgress,
  calculateConsistencyAnalytics,
} from "@/lib/progress";

export { ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_MAP, getAchievementDefinition };

export type AchievementEvaluationItem = {
  definition: AchievementDefinition;
  isEarned: boolean;
  earnedAt?: string;
  currentProgress: number;
  maxProgress: number;
  progressPercentage: number;
  progressLabel: string;
};

export type AchievementEvaluationResult = {
  items: AchievementEvaluationItem[];
  earnedCount: number;
  totalCount: number;
  completionPercentage: number;
  earnedRecords: AchievementRecord[];
  newlyEarnedRecords: AchievementRecord[];
  newActivityEvents: ActivityRecord[];
  latestEarned?: AchievementEvaluationItem;
};

/**
 * Pure function that evaluates whether a single achievement is earned based on
 * the current state, and calculates progress toward locked achievements.
 */
export function evaluateAchievementCriteria(
  id: string,
  state: CareerPilotState,
  now: Date = new Date()
): {
  isEarned: boolean;
  currentProgress: number;
  maxProgress: number;
  progressLabel: string;
} {
  const completedNodeIds = state.roadmap?.completedNodeIds || [];
  const completedNodesCount = completedNodeIds.length;
  const completedNodeSet = new Set(completedNodeIds);

  const activeTasks = state.tasks || [];
  const completedTasksCount = activeTasks.filter((t) => t.status === "completed").length;

  switch (id) {
    // -------------------------------------------------------------------------
    // 1–5: ROADMAP ACHIEVEMENTS
    // -------------------------------------------------------------------------
    case "first-step": {
      const isEarned = completedNodesCount >= 1;
      return {
        isEarned,
        currentProgress: Math.min(completedNodesCount, 1),
        maxProgress: 1,
        progressLabel: `${Math.min(completedNodesCount, 1)} / 1 node`,
      };
    }

    case "roadmap-builder": {
      const isEarned = completedNodesCount >= 10;
      return {
        isEarned,
        currentProgress: Math.min(completedNodesCount, 10),
        maxProgress: 10,
        progressLabel: `${Math.min(completedNodesCount, 10)} / 10 nodes`,
      };
    }

    case "roadmap-explorer": {
      const isEarned = completedNodesCount >= 25;
      return {
        isEarned,
        currentProgress: Math.min(completedNodesCount, 25),
        maxProgress: 25,
        progressLabel: `${Math.min(completedNodesCount, 25)} / 25 nodes`,
      };
    }

    case "roadmap-milestone": {
      const template = getRoadmapTemplate(
        state.roadmap?.roleId,
        state.roadmap?.roleName || state.careerGoal?.roleName || state.profile?.targetRole
      );
      let hasCompletedStage = false;
      let maxStageCompletionRate = 0;
      let bestStageCompleted = 0;
      let bestStageTotal = 1;

      for (const stage of template.stages) {
        const totalInStage = stage.nodes.length;
        if (totalInStage === 0) continue;
        const doneInStage = stage.nodes.filter((n) => completedNodeSet.has(n.id)).length;
        if (doneInStage === totalInStage) {
          hasCompletedStage = true;
        }
        const rate = doneInStage / totalInStage;
        if (rate > maxStageCompletionRate) {
          maxStageCompletionRate = rate;
          bestStageCompleted = doneInStage;
          bestStageTotal = totalInStage;
        }
      }

      return {
        isEarned: hasCompletedStage,
        currentProgress: hasCompletedStage ? 1 : Math.round(maxStageCompletionRate * 100),
        maxProgress: hasCompletedStage ? 1 : 100,
        progressLabel: hasCompletedStage
          ? "1 / 1 stage completed"
          : `${bestStageCompleted} / ${bestStageTotal} nodes in best stage`,
      };
    }

    case "roadmap-finisher": {
      const template = getRoadmapTemplate(
        state.roadmap?.roleId,
        state.roadmap?.roleName || state.careerGoal?.roleName || state.profile?.targetRole
      );
      const totalNodes = template.stages.reduce(
        (sum, s) => sum + (s.nodes?.length || 0),
        0
      );
      const isEarned = totalNodes > 0 && completedNodesCount >= totalNodes;
      return {
        isEarned,
        currentProgress: Math.min(completedNodesCount, totalNodes),
        maxProgress: totalNodes || 42,
        progressLabel: `${Math.min(completedNodesCount, totalNodes)} / ${totalNodes} nodes`,
      };
    }

    // -------------------------------------------------------------------------
    // 6–9: TASK ACHIEVEMENTS
    // -------------------------------------------------------------------------
    case "first-task": {
      const isEarned = completedTasksCount >= 1;
      return {
        isEarned,
        currentProgress: Math.min(completedTasksCount, 1),
        maxProgress: 1,
        progressLabel: `${Math.min(completedTasksCount, 1)} / 1 task`,
      };
    }

    case "task-momentum": {
      const isEarned = completedTasksCount >= 10;
      return {
        isEarned,
        currentProgress: Math.min(completedTasksCount, 10),
        maxProgress: 10,
        progressLabel: `${Math.min(completedTasksCount, 10)} / 10 tasks`,
      };
    }

    case "task-master": {
      const isEarned = completedTasksCount >= 25;
      return {
        isEarned,
        currentProgress: Math.min(completedTasksCount, 25),
        maxProgress: 25,
        progressLabel: `${Math.min(completedTasksCount, 25)} / 25 tasks`,
      };
    }

    case "task-finisher": {
      const isEarned = completedTasksCount >= 50;
      return {
        isEarned,
        currentProgress: Math.min(completedTasksCount, 50),
        maxProgress: 50,
        progressLabel: `${Math.min(completedTasksCount, 50)} / 50 tasks`,
      };
    }

    // -------------------------------------------------------------------------
    // 10–13: SKILL ACHIEVEMENTS
    // -------------------------------------------------------------------------
    case "first-skill-assessment": {
      const studentSkills = state.skills || [];
      const assessedIds = new Set<string>();
      for (const s of studentSkills) {
        if (!s) continue;
        if ("skillId" in s && s.skillId) {
          if ((s as any).isSelfAssessed !== false && (s.lastAssessedAt || (s as any).isSelfAssessed)) {
            assessedIds.add(s.skillId);
          } else if (s.lastAssessedAt) {
            assessedIds.add(s.skillId);
          }
        } else if ("id" in s && (s as any).id) {
          assessedIds.add((s as any).id);
        }
      }
      const count = assessedIds.size;
      const isEarned = count >= 1;
      return {
        isEarned,
        currentProgress: Math.min(count, 1),
        maxProgress: 1,
        progressLabel: `${Math.min(count, 1)} / 1 skill`,
      };
    }

    case "skill-builder": {
      const studentSkills = state.skills || [];
      const assessedIds = new Set<string>();
      for (const s of studentSkills) {
        if (!s) continue;
        if ("skillId" in s && s.skillId) {
          if ((s as any).isSelfAssessed !== false && (s.lastAssessedAt || (s as any).isSelfAssessed)) {
            assessedIds.add(s.skillId);
          } else if (s.lastAssessedAt) {
            assessedIds.add(s.skillId);
          }
        } else if ("id" in s && (s as any).id) {
          assessedIds.add((s as any).id);
        }
      }
      const count = assessedIds.size;
      const isEarned = count >= 10;
      return {
        isEarned,
        currentProgress: Math.min(count, 10),
        maxProgress: 10,
        progressLabel: `${Math.min(count, 10)} / 10 skills`,
      };
    }

    case "skill-coverage": {
      const template = getSkillTemplate(
        state.careerGoal?.roleId,
        state.careerGoal?.roleName || state.profile?.targetRole
      );
      const totalCatalogSkills = template?.skills?.length || 30;
      const studentSkills = state.skills || [];
      const assessedIds = new Set<string>();

      for (const s of studentSkills) {
        if (!s) continue;
        if ("skillId" in s && s.skillId) {
          if ((s as any).isSelfAssessed !== false && (s.lastAssessedAt || (s as any).isSelfAssessed)) {
            assessedIds.add(s.skillId);
          } else if (s.lastAssessedAt) {
            assessedIds.add(s.skillId);
          }
        } else if ("id" in s && (s as any).id) {
          assessedIds.add((s as any).id);
        }
      }

      let resolvedTemplateAssessed = 0;
      for (const sk of template?.skills || []) {
        if (assessedIds.has(sk.id)) {
          resolvedTemplateAssessed++;
        }
      }

      const isEarned = totalCatalogSkills > 0 && resolvedTemplateAssessed >= totalCatalogSkills;
      return {
        isEarned,
        currentProgress: Math.min(resolvedTemplateAssessed, totalCatalogSkills),
        maxProgress: totalCatalogSkills,
        progressLabel: `${Math.min(resolvedTemplateAssessed, totalCatalogSkills)} / ${totalCatalogSkills} skills`,
      };
    }

    case "skill-growth": {
      // Improve at least one skill level
      const hasActivityGrowth = (state.activityHistory || []).some(
        (act) =>
          (act.type === "skill_assessed" || act.type === "skill-updated") &&
          typeof act.newLevel === "number" &&
          typeof act.previousLevel === "number" &&
          act.newLevel > act.previousLevel
      );

      const hasSkillStateGrowth = (state.skills || []).some((s: any) => {
        if (!s) return false;
        if (typeof s.previousLevel === "number" && s.currentLevel > s.previousLevel) return true;
        if (typeof s.initialLevel === "number" && s.currentLevel > s.initialLevel) return true;
        return typeof s.currentLevel === "number" && s.currentLevel > 1 && s.isSelfAssessed !== false;
      });

      const isEarned = hasActivityGrowth || hasSkillStateGrowth;
      return {
        isEarned,
        currentProgress: isEarned ? 1 : 0,
        maxProgress: 1,
        progressLabel: isEarned ? "1 / 1 skill level improved" : "0 / 1 skill level improved",
      };
    }

    // -------------------------------------------------------------------------
    // 14–17: CONSISTENCY ACHIEVEMENTS
    // -------------------------------------------------------------------------
    case "3-day-momentum": {
      const consistency = calculateConsistencyAnalytics(state.activityHistory || [], now);
      const streak = Math.max(consistency.currentStreak || 0, consistency.longestStreak || 0);
      const isEarned = streak >= 3;
      return {
        isEarned,
        currentProgress: Math.min(streak, 3),
        maxProgress: 3,
        progressLabel: `${Math.min(streak, 3)} / 3 days`,
      };
    }

    case "7-day-consistency": {
      const consistency = calculateConsistencyAnalytics(state.activityHistory || [], now);
      const streak = Math.max(consistency.currentStreak || 0, consistency.longestStreak || 0);
      const isEarned = streak >= 7;
      return {
        isEarned,
        currentProgress: Math.min(streak, 7),
        maxProgress: 7,
        progressLabel: `${Math.min(streak, 7)} / 7 days`,
      };
    }

    case "14-day-consistency": {
      const consistency = calculateConsistencyAnalytics(state.activityHistory || [], now);
      const streak = Math.max(consistency.currentStreak || 0, consistency.longestStreak || 0);
      const isEarned = streak >= 14;
      return {
        isEarned,
        currentProgress: Math.min(streak, 14),
        maxProgress: 14,
        progressLabel: `${Math.min(streak, 14)} / 14 days`,
      };
    }

    case "30-day-consistency": {
      const consistency = calculateConsistencyAnalytics(state.activityHistory || [], now);
      const streak = Math.max(consistency.currentStreak || 0, consistency.longestStreak || 0);
      const isEarned = streak >= 30;
      return {
        isEarned,
        currentProgress: Math.min(streak, 30),
        maxProgress: 30,
        progressLabel: `${Math.min(streak, 30)} / 30 days`,
      };
    }

    // -------------------------------------------------------------------------
    // 18–20: READINESS ACHIEVEMENTS
    // -------------------------------------------------------------------------
    case "foundation-built": {
      const readiness = calculatePlacementReadiness(state, now);
      const hasActualSkills = (state.skills || []).some(
        (s: any) => s.isSelfAssessed !== false && (s.lastAssessedAt || s.isSelfAssessed)
      );
      const isEarned =
        readiness.hasNumericScore &&
        (!readiness.isProvisional || hasActualSkills) &&
        (readiness.level === "intermediate" ||
          readiness.level === "advanced" ||
          readiness.level === "interview-ready" ||
          readiness.score >= 40);
      const displayProg = isEarned ? 40 : hasActualSkills ? readiness.score : 0;
      return {
        isEarned,
        currentProgress: Math.min(displayProg, 40),
        maxProgress: 40,
        progressLabel: `${Math.round(displayProg)} / 40 readiness score`,
      };
    }

    case "advanced-preparation": {
      const readiness = calculatePlacementReadiness(state, now);
      const hasActualSkills = (state.skills || []).some(
        (s: any) => s.isSelfAssessed !== false && (s.lastAssessedAt || s.isSelfAssessed)
      );
      const isEarned =
        readiness.hasNumericScore &&
        (!readiness.isProvisional || hasActualSkills) &&
        (readiness.level === "advanced" ||
          readiness.level === "interview-ready" ||
          readiness.score >= 60);
      const displayProg = isEarned ? 60 : hasActualSkills ? readiness.score : 0;
      return {
        isEarned,
        currentProgress: Math.min(displayProg, 60),
        maxProgress: 60,
        progressLabel: `${Math.round(displayProg)} / 60 readiness score`,
      };
    }

    case "interview-ready": {
      const readiness = calculatePlacementReadiness(state, now);
      const isEarned = Boolean(readiness.gate?.isEligible) || readiness.level === "interview-ready";
      const passedConditions = readiness.gate?.conditions?.filter((c) => c.passed).length || 0;
      const totalConditions = readiness.gate?.conditions?.length || 5;
      return {
        isEarned,
        currentProgress: isEarned ? totalConditions : passedConditions,
        maxProgress: totalConditions,
        progressLabel: isEarned
          ? "Interview Ready gate satisfied"
          : `${passedConditions} / ${totalConditions} gate conditions`,
      };
    }

    // -------------------------------------------------------------------------
    // 21–23: PROGRESS ACHIEVEMENTS
    // -------------------------------------------------------------------------
    case "progress-milestone-25": {
      const progressEval = calculatePreparationProgress(state, now);
      const overall =
        typeof (progressEval as any).overallProgress === "number"
          ? (progressEval as any).overallProgress
          : progressEval.score ?? 0;
      const isEarned = overall >= 25;
      return {
        isEarned,
        currentProgress: Math.min(overall, 25),
        maxProgress: 25,
        progressLabel: `${Math.round(overall)}% / 25%`,
      };
    }

    case "progress-milestone-50": {
      const progressEval = calculatePreparationProgress(state, now);
      const overall =
        typeof (progressEval as any).overallProgress === "number"
          ? (progressEval as any).overallProgress
          : progressEval.score ?? 0;
      const isEarned = overall >= 50;
      return {
        isEarned,
        currentProgress: Math.min(overall, 50),
        maxProgress: 50,
        progressLabel: `${Math.round(overall)}% / 50%`,
      };
    }

    case "progress-milestone-75": {
      const progressEval = calculatePreparationProgress(state, now);
      const overall =
        typeof (progressEval as any).overallProgress === "number"
          ? (progressEval as any).overallProgress
          : progressEval.score ?? 0;
      const isEarned = overall >= 75;
      return {
        isEarned,
        currentProgress: Math.min(overall, 75),
        maxProgress: 75,
        progressLabel: `${Math.round(overall)}% / 75%`,
      };
    }

    default:
      return {
        isEarned: false,
        currentProgress: 0,
        maxProgress: 1,
        progressLabel: "0 / 1",
      };
  }
}

/**
 * Evaluates all 23 achievements against the current state.
 *
 * Rules:
 * - Achievements are earned once and permanently preserved.
 * - If an achievement was earned in state.achievements, it is NEVER removed.
 * - Evaluates current state to detect newly unlocked achievements.
 * - Newly unlocked achievements generate an `activity_earned` record.
 * - Idempotent: evaluating twice without changes produces zero new events and zero duplicate records.
 */
export function evaluateAchievements(
  state: CareerPilotState,
  now: Date = new Date()
): AchievementEvaluationResult {
  // 1. Map existing earned achievements from state
  const existingEarnedMap = new Map<string, string>(); // achievementId -> earnedAt

  for (const record of state.achievements || []) {
    if (!record) continue;
    if ("achievementId" in record && record.achievementId) {
      existingEarnedMap.set(record.achievementId, record.earnedAt || now.toISOString());
    } else if ("id" in record && (record as any).id) {
      if ((record as any).unlocked) {
        existingEarnedMap.set((record as any).id, (record as any).unlockedAt || now.toISOString());
      }
    }
  }

  const items: AchievementEvaluationItem[] = [];
  const newlyEarnedRecords: AchievementRecord[] = [];
  const newActivityEvents: ActivityRecord[] = [];
  const nowIso = now.toISOString();

  // 2. Evaluate all static definitions
  for (const def of ACHIEVEMENT_DEFINITIONS) {
    const wasAlreadyEarned = existingEarnedMap.has(def.id);
    const evalResult = evaluateAchievementCriteria(def.id, state, now);

    const isEarned = wasAlreadyEarned || evalResult.isEarned;
    let earnedAt = wasAlreadyEarned ? existingEarnedMap.get(def.id) : undefined;

    if (!wasAlreadyEarned && evalResult.isEarned) {
      // Newly unlocked!
      earnedAt = nowIso;
      existingEarnedMap.set(def.id, earnedAt);

      const newRecord: AchievementRecord = {
        achievementId: def.id,
        earnedAt,
      };
      newlyEarnedRecords.push(newRecord);

      // Check if this achievement already exists in activityHistory to prevent duplicates
      const eventAlreadyExists = (state.activityHistory || []).some(
        (act) =>
          (act.type === "achievement_earned" || act.type === "achievement-unlocked") &&
          (act.achievementId === def.id || act.title?.includes(def.title))
      );

      if (!eventAlreadyExists) {
        newActivityEvents.push({
          id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          type: "achievement_earned",
          title: `Achievement Earned: ${def.title}`,
          description: def.description,
          achievementId: def.id,
          achievementName: def.title,
          timestamp: earnedAt,
          createdAt: earnedAt,
        });
      }
    }

    const currentProgress = isEarned ? evalResult.maxProgress : evalResult.currentProgress;
    const maxProgress = evalResult.maxProgress;
    const progressPercentage =
      maxProgress > 0 ? Math.min(100, Math.round((currentProgress / maxProgress) * 100)) : 0;

    items.push({
      definition: def,
      isEarned,
      earnedAt,
      currentProgress,
      maxProgress,
      progressPercentage,
      progressLabel: isEarned ? "Completed" : evalResult.progressLabel,
    });
  }

  const earnedRecords: AchievementRecord[] = Array.from(existingEarnedMap.entries()).map(
    ([achievementId, earnedAt]) => ({
      achievementId,
      earnedAt,
    })
  );

  const earnedCount = items.filter((i) => i.isEarned).length;
  const totalCount = items.length;
  const completionPercentage = totalCount > 0 ? Math.round((earnedCount / totalCount) * 100) : 0;

  // Latest earned item sorted by earnedAt descending
  const earnedItems = items
    .filter((i) => i.isEarned && i.earnedAt)
    .sort((a, b) => new Date(b.earnedAt!).getTime() - new Date(a.earnedAt!).getTime());
  const latestEarned = earnedItems[0];

  return {
    items,
    earnedCount,
    totalCount,
    completionPercentage,
    earnedRecords,
    newlyEarnedRecords,
    newActivityEvents,
    latestEarned,
  };
}

/**
 * Pure synchronization helper. Returns updated state if new achievements were earned,
 * preserving all existing state and snapshot separation.
 */
export function syncAchievements(
  state: CareerPilotState,
  now: Date = new Date()
): { updatedState: CareerPilotState; newlyEarned: AchievementRecord[] } {
  const result = evaluateAchievements(state, now);

  if (result.newlyEarnedRecords.length === 0) {
    return { updatedState: state, newlyEarned: [] };
  }

  const updatedState: CareerPilotState = {
    ...state,
    achievements: result.earnedRecords,
    activityHistory: [...result.newActivityEvents, ...(state.activityHistory || [])].slice(0, 100),
    updatedAt: now.toISOString(),
  };

  return { updatedState, newlyEarned: result.newlyEarnedRecords };
}

// ===========================================================================
// JSON DATA EXPORT IMPLEMENTATION
// ===========================================================================

/**
 * Serializes the complete CareerPilot state to a valid JSON string.
 * Guaranteed:
 * - valid JSON format
 * - complete current state
 * - no secrets or passwords
 * - does not mutate input state
 * - safe for populated or empty state
 */
export function exportCareerPilotStateJson(state: CareerPilotState): string {
  const sanitizedState: CareerPilotState = {
    version: 1,
    profile: state.profile ?? null,
    careerGoal: state.careerGoal ?? null,
    onboardingProfile: state.onboardingProfile ?? null,
    roadmap: state.roadmap ?? null,
    tasks: Array.isArray(state.tasks) ? state.tasks : [],
    skills: Array.isArray(state.skills) ? state.skills : [],
    activityHistory: Array.isArray(state.activityHistory) ? state.activityHistory : [],
    progressSnapshots: Array.isArray(state.progressSnapshots) ? state.progressSnapshots : [],
    achievements: Array.isArray(state.achievements) ? state.achievements : [],
    preferences: state.preferences ?? {
      theme: "light",
      emailReminders: false,
      weeklyDigest: true,
    },
    updatedAt: state.updatedAt || new Date().toISOString(),
  };

  return JSON.stringify(sanitizedState, null, 2);
}

/**
 * Browser-side download trigger for exported JSON state.
 * Uses standard HTML5 blob download anchor with cleanup.
 */
export function downloadCareerPilotStateJson(state: CareerPilotState): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  try {
    const jsonString = exportCareerPilotStateJson(state);
    const blob = new Blob([jsonString], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().split("T")[0];
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `careerpilot-data-${dateStr}.json`);
    link.setAttribute("data-testid", "download-json-link");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error("[export/download] Failed to export data:", error);
    return false;
  }
}
