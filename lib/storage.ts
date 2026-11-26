import {
  CareerPilotState,
  CareerPilotProfile,
  StudentProfile,
  CareerGoal,
  StudentRoadmapState,
  ActivityRecord,
  PreparationTask,
  TaskStatus,
  SkillLevel,
  StudentSkill,
  ReadinessSnapshot,
  PlacementReadinessEvaluation,
  ProgressSnapshot,
  PreparationProgressEvaluation,
  AchievementRecord,
} from "@/types";
import { syncDailyReadinessSnapshot } from "@/lib/readiness";
import { syncDailyProgressSnapshot } from "@/lib/progress";
import {
  syncAchievements,
  exportCareerPilotStateJson,
  downloadCareerPilotStateJson,
} from "@/lib/achievements";

export const STORAGE_KEY = "careerpilot:v1:state";

export function getDefaultState(): CareerPilotState {
  return {
    version: 1,
    profile: null,
    careerGoal: null,
    onboardingProfile: null,
    roadmap: null,
    tasks: [],
    skills: [],
    activityHistory: [],
    progressSnapshots: [],
    achievements: [],
    preferences: {
      theme: "light",
      emailReminders: false,
      weeklyDigest: true,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function isStorageAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadState(): CareerPilotState {
  if (!isStorageAvailable()) {
    return getDefaultState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || parsed.version !== 1) {
      console.warn("[storage/load] State schema invalid or outdated version. Resetting to default state.");
      return getDefaultState();
    }

    return parsed as CareerPilotState;
  } catch (error) {
    console.error("[storage/load] Failed to parse saved state from LocalStorage:", error);
    return getDefaultState();
  }
}

export const loadCareerPilotState = loadState;

export function saveState(state: CareerPilotState): void {
  if (!isStorageAvailable()) {
    return;
  }

  try {
    const updatedState: CareerPilotState = {
      ...state,
      version: 1,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedState));
  } catch (error) {
    console.error("[storage/save] Failed to save state to LocalStorage:", error);
  }
}

export function getStoredProfile(): CareerPilotProfile | null {
  const state = loadState();
  if (state.onboardingProfile) {
    return state.onboardingProfile;
  }
  return null;
}

export function hasStoredProfile(): boolean {
  const profile = getStoredProfile();
  return Boolean(profile && profile.personal && profile.personal.fullName);
}

export function saveProfile(profile: CareerPilotProfile): CareerPilotState {
  const currentState = loadState();

  const studentProfile: StudentProfile = {
    id: currentState.profile?.id || `student-${Date.now()}`,
    fullName: profile.personal.fullName,
    email: profile.personal.email,
    college: profile.personal.college,
    degree: profile.personal.degree,
    department: profile.personal.branch,
    academicYear: currentState.profile?.academicYear || "Final Year",
    graduationYear: profile.personal.graduationYear,
    targetCareerPath: profile.careerGoal.careerPath,
    targetRole: profile.careerGoal.targetRole,
    targetPlacementDate: profile.careerGoal.placementTimeline,
    dailyTargetMinutes: currentState.profile?.dailyTargetMinutes || 90,
    weeklyTargetMinutes: currentState.profile?.weeklyTargetMinutes || 450,
  };

  const careerGoal: CareerGoal = {
    roleId: profile.careerGoal.targetRole.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    roleName: profile.careerGoal.targetRole,
    careerPath: profile.careerGoal.careerPath,
    targetDate: profile.careerGoal.placementTimeline,
    companyType: profile.careerGoal.companyType,
    createdAt: currentState.careerGoal?.createdAt || profile.createdAt,
    updatedAt: new Date().toISOString(),
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    onboardingProfile: profile,
    profile: studentProfile,
    careerGoal: careerGoal,
    updatedAt: new Date().toISOString(),
  };

  saveState(updatedState);
  return updatedState;
}

export function getStoredRoadmap(): StudentRoadmapState | null {
  const state = loadState();
  return state.roadmap || null;
}

export function saveRoadmapState(roadmap: StudentRoadmapState): CareerPilotState {
  const currentState = loadState();
  const updatedState: CareerPilotState = {
    ...currentState,
    roadmap,
    updatedAt: new Date().toISOString(),
  };
  saveState(updatedState);
  return updatedState;
}

export function addActivityRecord(
  activity: Omit<ActivityRecord, "id" | "createdAt"> & { createdAt?: string }
): CareerPilotState {
  const currentState = loadState();
  const now = new Date().toISOString();
  const record: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: activity.createdAt || now,
    timestamp: activity.timestamp || now,
    ...activity,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    activityHistory: [record, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function startRoadmapNode(
  nodeId: string,
  nodeTitle: string,
  templateId: string = "software-engineer"
): CareerPilotState {
  const currentState = loadState();
  const currentRoadmap = currentState.roadmap || {
    templateId,
    completedNodeIds: [],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  };

  const inProgressSet = new Set(currentRoadmap.inProgressNodeIds || []);
  inProgressSet.add(nodeId);

  const now = new Date().toISOString();
  const updatedStartedAt = {
    ...(currentRoadmap.startedAt || {}),
    [nodeId]: currentRoadmap.startedAt?.[nodeId] || now,
  };

  const updatedRoadmap: StudentRoadmapState = {
    ...currentRoadmap,
    templateId,
    inProgressNodeIds: Array.from(inProgressSet),
    startedAt: updatedStartedAt,
  };

  const record: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "roadmap_node_started",
    title: `Started Milestone: ${nodeTitle}`,
    description: `Began working on the "${nodeTitle}" preparation node.`,
    nodeId,
    nodeTitle,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    roadmap: updatedRoadmap,
    activityHistory: [record, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function completeRoadmapNode(
  nodeId: string,
  nodeTitle: string,
  templateId: string = "software-engineer"
): CareerPilotState {
  const currentState = loadState();
  const currentRoadmap = currentState.roadmap || {
    templateId,
    completedNodeIds: [],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  };

  const completedSet = new Set(currentRoadmap.completedNodeIds || []);
  completedSet.add(nodeId);

  const inProgressSet = new Set(currentRoadmap.inProgressNodeIds || []);
  inProgressSet.delete(nodeId);

  const now = new Date().toISOString();
  const updatedCompletedAt = {
    ...(currentRoadmap.completedAt || {}),
    [nodeId]: now,
  };

  const updatedRoadmap: StudentRoadmapState = {
    ...currentRoadmap,
    templateId,
    completedNodeIds: Array.from(completedSet),
    inProgressNodeIds: Array.from(inProgressSet),
    completedAt: updatedCompletedAt,
  };

  const record: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "roadmap_node_completed",
    title: `Completed Milestone: ${nodeTitle}`,
    description: `Successfully mastered and verified completion of "${nodeTitle}".`,
    nodeId,
    nodeTitle,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    roadmap: updatedRoadmap,
    activityHistory: [record, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function reopenRoadmapNode(
  nodeId: string,
  nodeTitle: string = "Milestone"
): CareerPilotState {
  const currentState = loadState();
  if (!currentState.roadmap) return currentState;

  const completedSet = new Set(currentState.roadmap.completedNodeIds || []);
  completedSet.delete(nodeId);

  const inProgressSet = new Set(currentState.roadmap.inProgressNodeIds || []);
  inProgressSet.add(nodeId);

  const completedAt = { ...(currentState.roadmap.completedAt || {}) };
  delete completedAt[nodeId];

  const updatedRoadmap: StudentRoadmapState = {
    ...currentState.roadmap,
    completedNodeIds: Array.from(completedSet),
    inProgressNodeIds: Array.from(inProgressSet),
    completedAt,
  };

  const now = new Date().toISOString();
  const record: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "roadmap_node_started",
    title: `Reopened Milestone: ${nodeTitle}`,
    description: `Returned "${nodeTitle}" to In Progress for further practice.`,
    nodeId,
    nodeTitle,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    roadmap: updatedRoadmap,
    activityHistory: [record, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function resetRoadmapProgress(templateId: string = "software-engineer"): CareerPilotState {
  const currentState = loadState();
  const updatedRoadmap: StudentRoadmapState = {
    templateId,
    completedNodeIds: [],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    roadmap: updatedRoadmap,
    updatedAt: new Date().toISOString(),
  };

  saveState(updatedState);
  return updatedState;
}

export function clearState(): void {
  if (!isStorageAvailable()) {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("[storage/clear] Failed to remove state from LocalStorage:", error);
  }
}

// ---------------------------------------------------------------------------
// Phase 4: Task Management & Preparation Tracking Storage Helpers
// ---------------------------------------------------------------------------

export function getStoredTasks(): PreparationTask[] {
  const state = loadState();
  return state.tasks || [];
}

export function createTask(
  data: Omit<PreparationTask, "id" | "createdAt" | "status"> & { status?: TaskStatus }
): { state: CareerPilotState; task: PreparationTask } {
  const currentState = loadState();
  const now = new Date().toISOString();
  const task: PreparationTask = {
    id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: data.title.trim(),
    description: data.description?.trim() || undefined,
    category: data.category,
    priority: data.priority || "medium",
    status: data.status || "pending",
    dueDate: data.dueDate || undefined,
    estimatedMinutes: data.estimatedMinutes,
    roadmapNodeId: data.roadmapNodeId || undefined,
    createdAt: now,
    completedAt: data.status === "completed" ? now : undefined,
  };

  const updatedTasks = [task, ...(currentState.tasks || [])];
  const activityRecord: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "task_created",
    title: `Created Task: ${task.title}`,
    description: `Added "${task.title}" to preparation tasks (${task.category}).`,
    taskId: task.id,
    taskTitle: task.title,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    tasks: updatedTasks,
    activityHistory: [activityRecord, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return { state: updatedState, task };
}

export function updateTask(
  taskId: string,
  updates: Partial<Omit<PreparationTask, "id" | "createdAt">>
): CareerPilotState {
  const currentState = loadState();
  const now = new Date().toISOString();
  const existingIndex = currentState.tasks.findIndex((t) => t.id === taskId);
  if (existingIndex === -1) return currentState;

  const existingTask = currentState.tasks[existingIndex];
  const updatedTask: PreparationTask = {
    ...existingTask,
    ...updates,
    id: existingTask.id, // Strictly immutable
    createdAt: existingTask.createdAt, // Strictly immutable
    title: updates.title !== undefined ? updates.title.trim() : existingTask.title,
  };

  const updatedTasks = [...currentState.tasks];
  updatedTasks[existingIndex] = updatedTask;

  const updatedState: CareerPilotState = {
    ...currentState,
    tasks: updatedTasks,
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function deleteTask(taskId: string): CareerPilotState {
  const currentState = loadState();
  const targetTask = currentState.tasks.find((t) => t.id === taskId);
  if (!targetTask) return currentState;

  const now = new Date().toISOString();
  const updatedTasks = currentState.tasks.filter((t) => t.id !== taskId);
  const activityRecord: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "task_deleted",
    title: `Deleted Task: ${targetTask.title}`,
    description: `Removed task "${targetTask.title}".`,
    taskId: targetTask.id,
    taskTitle: targetTask.title,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    tasks: updatedTasks,
    activityHistory: [activityRecord, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function startTask(taskId: string): CareerPilotState {
  const currentState = loadState();
  const existingTask = currentState.tasks.find((t) => t.id === taskId);
  if (!existingTask || existingTask.status === "in-progress") return currentState;

  const now = new Date().toISOString();
  const updatedTasks = currentState.tasks.map((t) => {
    if (t.id === taskId) {
      return {
        ...t,
        status: "in-progress" as const,
        completedAt: undefined,
      };
    }
    return t;
  });

  const activityRecord: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "task_started",
    title: `Started Task: ${existingTask.title}`,
    description: `Began working on "${existingTask.title}".`,
    taskId: existingTask.id,
    taskTitle: existingTask.title,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    tasks: updatedTasks,
    activityHistory: [activityRecord, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function completeTask(taskId: string): CareerPilotState {
  const currentState = loadState();
  const existingTask = currentState.tasks.find((t) => t.id === taskId);
  if (!existingTask || existingTask.status === "completed") return currentState;

  const now = new Date().toISOString();
  const updatedTasks = currentState.tasks.map((t) => {
    if (t.id === taskId) {
      return {
        ...t,
        status: "completed" as const,
        completedAt: now,
      };
    }
    return t;
  });

  const activityRecord: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "task_completed",
    title: `Completed Task: ${existingTask.title}`,
    description: `Completed "${existingTask.title}" (${existingTask.category}).`,
    taskId: existingTask.id,
    taskTitle: existingTask.title,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    tasks: updatedTasks,
    activityHistory: [activityRecord, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function reopenTask(taskId: string): CareerPilotState {
  const currentState = loadState();
  const existingTask = currentState.tasks.find((t) => t.id === taskId);
  if (!existingTask || existingTask.status === "pending") return currentState;

  const now = new Date().toISOString();
  const updatedTasks = currentState.tasks.map((t) => {
    if (t.id === taskId) {
      return {
        ...t,
        status: "pending" as const,
        completedAt: undefined,
      };
    }
    return t;
  });

  const activityRecord: ActivityRecord = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    type: "task_reopened",
    title: `Reopened Task: ${existingTask.title}`,
    description: `Returned task "${existingTask.title}" to pending.`,
    taskId: existingTask.id,
    taskTitle: existingTask.title,
    timestamp: now,
    createdAt: now,
  };

  const updatedState: CareerPilotState = {
    ...currentState,
    tasks: updatedTasks,
    activityHistory: [activityRecord, ...(currentState.activityHistory || [])].slice(0, 100),
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

// ==========================================
// Phase 5: Skill Management & Assessment
// ==========================================

export function getStoredSkills(): StudentSkill[] {
  const currentState = loadState();
  const rawSkills = currentState.skills || [];
  return rawSkills.filter((s): s is StudentSkill => "skillId" in s);
}

export function syncStudentSkills(skills: StudentSkill[]): CareerPilotState {
  const currentState = loadState();
  const now = new Date().toISOString();

  const updatedState: CareerPilotState = {
    ...currentState,
    skills,
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

export function updateSkillLevel(
  skillId: string,
  newLevel: SkillLevel,
  skillName: string,
  notes?: string
): CareerPilotState {
  const currentState = loadState();
  const rawSkills = currentState.skills || [];
  const existingSkills = rawSkills.filter((s): s is StudentSkill => "skillId" in s);

  const existing = existingSkills.find((s) => s.skillId === skillId);
  const previousLevel = existing ? existing.currentLevel : 2;

  // No-op check: If level didn't change and notes didn't change, return currentState without duplicate activity
  if (existing && existing.currentLevel === newLevel && existing.notes === notes) {
    return currentState;
  }

  const now = new Date().toISOString();

  let updatedSkills: StudentSkill[];
  if (existing) {
    updatedSkills = existingSkills.map((s) =>
      s.skillId === skillId
        ? {
            ...s,
            currentLevel: newLevel,
            lastAssessedAt: now,
            notes: notes !== undefined ? notes : s.notes,
          }
        : s
    );
  } else {
    updatedSkills = [
      ...existingSkills,
      {
        skillId,
        currentLevel: newLevel,
        lastAssessedAt: now,
        notes,
      },
    ];
  }

  // Only create activity record if the level actually changed
  let updatedActivity = currentState.activityHistory || [];
  if (previousLevel !== newLevel) {
    const activityRecord: ActivityRecord = {
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      type: "skill_assessed",
      title: `Assessed Skill: ${skillName}`,
      description: `Updated ${skillName} from Level ${previousLevel} to Level ${newLevel}.`,
      skillId,
      skillName,
      previousLevel,
      newLevel,
      timestamp: now,
      createdAt: now,
    };
    updatedActivity = [activityRecord, ...updatedActivity].slice(0, 100);
  }

  const updatedState: CareerPilotState = {
    ...currentState,
    skills: updatedSkills,
    activityHistory: updatedActivity,
    updatedAt: now,
  };

  saveState(updatedState);
  return updatedState;
}

// ===========================================================================
// Phase 6: Placement Readiness Historical Snapshots
// ===========================================================================
// Phase 6 & 7: Historical Snapshots
// ===========================================================================

export function getStoredReadinessSnapshots(): ReadinessSnapshot[] {
  const currentState = loadState();
  const list = currentState.progressSnapshots || [];
  return list.filter(
    (s): s is ReadinessSnapshot =>
      Boolean(s && "algorithmVersion" in s && s.algorithmVersion === "v1" && (!("snapshotType" in s) || s.snapshotType === "readiness"))
  );
}

export function saveDailyReadinessSnapshot(
  evaluation: PlacementReadinessEvaluation
): CareerPilotState {
  const currentState = loadState();
  const existingSnapshots = currentState.progressSnapshots || [];
  const updatedSnapshots = syncDailyReadinessSnapshot(existingSnapshots, evaluation);

  const updatedState: CareerPilotState = {
    ...currentState,
    progressSnapshots: updatedSnapshots,
    updatedAt: new Date().toISOString(),
  };

  saveState(updatedState);
  return updatedState;
}

export function getStoredProgressSnapshots(): ProgressSnapshot[] {
  const currentState = loadState();
  const list = currentState.progressSnapshots || [];
  return list.filter(
    (s): s is ProgressSnapshot =>
      Boolean(s && "snapshotType" in s && s.snapshotType === "progress")
  );
}

export function saveDailyProgressSnapshot(
  evaluation: PreparationProgressEvaluation,
  now: Date = new Date()
): CareerPilotState {
  const currentState = loadState();
  const existingSnapshots = currentState.progressSnapshots || [];
  const updatedSnapshots = syncDailyProgressSnapshot(existingSnapshots, evaluation, now);

  const updatedState: CareerPilotState = {
    ...currentState,
    progressSnapshots: updatedSnapshots,
    updatedAt: new Date().toISOString(),
  };

  saveState(updatedState);
  return updatedState;
}

// ===========================================================================
// Phase 8: Career Activity & Achievements Storage Helpers
// ===========================================================================

export function getStoredAchievements(): AchievementRecord[] {
  const currentState = loadState();
  const raw = currentState.achievements || [];
  return raw
    .map((item) => {
      if ("achievementId" in item && item.achievementId) {
        return {
          achievementId: item.achievementId,
          earnedAt: item.earnedAt,
        };
      }
      if ("id" in item && (item as any).unlocked) {
        return {
          achievementId: (item as any).id,
          earnedAt: (item as any).unlockedAt || currentState.updatedAt,
        };
      }
      return null;
    })
    .filter((a): a is AchievementRecord => a !== null);
}

export function syncStoredAchievements(now: Date = new Date()): {
  state: CareerPilotState;
  newlyEarned: AchievementRecord[];
} {
  const currentState = loadState();
  const { updatedState, newlyEarned } = syncAchievements(currentState, now);

  if (newlyEarned.length > 0) {
    saveState(updatedState);
  }

  return { state: updatedState, newlyEarned };
}

export { exportCareerPilotStateJson, downloadCareerPilotStateJson };
