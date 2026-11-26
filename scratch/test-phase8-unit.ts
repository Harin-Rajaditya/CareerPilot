/**
 * CAREERPILOT PHASE 8 COMPREHENSIVE UNIT TEST SUITE
 * Validates deterministic achievements, permanence, activity events,
 * JSON export, and regression safety across all Phase 1-7.1 engines.
 */

import {
  ACHIEVEMENT_DEFINITIONS,
  ACHIEVEMENT_MAP,
  evaluateAchievementCriteria,
  evaluateAchievements,
  syncAchievements,
  exportCareerPilotStateJson,
} from "../lib/achievements";
import {
  CareerPilotState,
  AchievementRecord,
  StudentRoadmapState,
  PreparationTask,
  StudentSkill,
  ActivityRecord,
} from "../types";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "../data/roadmap-templates";
import { SOFTWARE_ENGINEER_SKILL_TEMPLATE } from "../data/skill-templates";
import { getSkillTemplate } from "../lib/skills";
import { calculatePlacementReadiness, DIMENSION_MAX_POINTS } from "../lib/readiness";
import {
  calculatePreparationProgress,
  calculateConsistencyAnalytics,
  PROGRESS_WEIGHTS,
} from "../lib/progress";

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, testName: string, details?: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  PASS: ${testName}`);
  } else {
    failedTests++;
    console.error(`  FAIL: ${testName}${details ? ` -> ${details}` : ""}`);
  }
}

function createBaseState(): CareerPilotState {
  return {
    version: 1,
    profile: {
      id: "student-1",
      fullName: "Jane Doe",
      email: "jane@example.com",
      college: "NIT",
      degree: "B.Tech",
      department: "CSE",
      academicYear: "Final Year",
      graduationYear: 2026,
      targetCareerPath: "Software Engineering",
      targetRole: "Software Development Engineer (SDE)",
      targetPlacementDate: "2026-12",
      dailyTargetMinutes: 90,
      weeklyTargetMinutes: 450,
    },
    careerGoal: {
      roleId: "software-engineer",
      roleName: "Software Development Engineer (SDE)",
      careerPath: "Software Engineering",
      targetDate: "2026-12",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    onboardingProfile: null,
    roadmap: {
      templateId: "software-engineer",
      roleId: "software-engineer",
      completedNodeIds: [],
      inProgressNodeIds: [],
      startedAt: {},
      completedAt: {},
    },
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

console.log("\n=======================================================");
console.log("PHASE 8 UNIT TESTS — CAREERPILOT ACTIVITY & ACHIEVEMENTS");
console.log("=======================================================\n");

// ===========================================================================
// A-D: ACHIEVEMENT DEFINITION UNIQUENESS & VALIDITY
// ===========================================================================
console.log("--- A-D: ACHIEVEMENT DEFINITION UNIQUENESS & VALIDITY ---");

assert(ACHIEVEMENT_DEFINITIONS.length === 23, "A: Exactly 23 achievement definitions exist");

const idSet = new Set<string>();
let allIdsUnique = true;
for (const def of ACHIEVEMENT_DEFINITIONS) {
  if (idSet.has(def.id)) {
    allIdsUnique = false;
  }
  idSet.add(def.id);
}
assert(allIdsUnique, "B: All achievement definition IDs are strictly unique");

const validCategories = new Set([
  "roadmap",
  "tasks",
  "skills",
  "consistency",
  "readiness",
  "progress",
]);

let allDefsValid = true;
for (const def of ACHIEVEMENT_DEFINITIONS) {
  if (
    !def.id ||
    !def.title ||
    !def.description ||
    !def.icon ||
    !validCategories.has(def.category)
  ) {
    allDefsValid = false;
  }
}
assert(allDefsValid, "C: All definitions have non-empty ID, title, description, icon, and valid category");

const roadmapDefs = ACHIEVEMENT_DEFINITIONS.filter((d: any) => d.category === "roadmap");
const taskDefs = ACHIEVEMENT_DEFINITIONS.filter((d: any) => d.category === "tasks");
const skillDefs = ACHIEVEMENT_DEFINITIONS.filter((d: any) => d.category === "skills");
const consistencyDefs = ACHIEVEMENT_DEFINITIONS.filter((d: any) => d.category === "consistency");
const readinessDefs = ACHIEVEMENT_DEFINITIONS.filter((d: any) => d.category === "readiness");
const progressDefs = ACHIEVEMENT_DEFINITIONS.filter((d: any) => d.category === "progress");

assert(roadmapDefs.length === 5, "D1: Exactly 5 Roadmap achievement definitions");
assert(taskDefs.length === 4, "D2: Exactly 4 Tasks achievement definitions");
assert(skillDefs.length === 4, "D3: Exactly 4 Skills achievement definitions");
assert(consistencyDefs.length === 4, "D4: Exactly 4 Consistency achievement definitions");
assert(readinessDefs.length === 3, "D5: Exactly 3 Readiness achievement definitions");
assert(progressDefs.length === 3, "D6: Exactly 3 Progress achievement definitions");

// ===========================================================================
// E-J: ROADMAP ACHIEVEMENTS
// ===========================================================================
console.log("\n--- E-J: ROADMAP ACHIEVEMENTS ---");

const stateEmpty = createBaseState();
const evalEmpty = evaluateAchievements(stateEmpty);
const roadmapEarnedEmpty = evalEmpty.items.filter(
  (i) => i.definition.category === "roadmap" && i.isEarned
);
assert(roadmapEarnedEmpty.length === 0, "E: 0 completed nodes yields 0 roadmap achievements earned");

// 1 Node -> First Step
const state1Node = createBaseState();
state1Node.roadmap!.completedNodeIds = ["se-found-prog"];
const eval1Node = evaluateAchievements(state1Node);
assert(
  eval1Node.items.find((i) => i.definition.id === "first-step")?.isEarned === true,
  "F: 1 completed node earns 'First Step'"
);
assert(
  eval1Node.items.find((i) => i.definition.id === "roadmap-builder")?.isEarned === false,
  "F2: 'Roadmap Builder' remains locked with 1 node"
);

// 10 Nodes -> Roadmap Builder
const state10Nodes = createBaseState();
state10Nodes.roadmap!.completedNodeIds = Array.from({ length: 10 }, (_, i) => `node-${i}`);
const eval10Nodes = evaluateAchievements(state10Nodes);
assert(
  eval10Nodes.items.find((i) => i.definition.id === "first-step")?.isEarned === true,
  "G1: 'First Step' remains earned with 10 nodes"
);
assert(
  eval10Nodes.items.find((i) => i.definition.id === "roadmap-builder")?.isEarned === true,
  "G2: 10 completed nodes earns 'Roadmap Builder'"
);
assert(
  eval10Nodes.items.find((i) => i.definition.id === "roadmap-explorer")?.isEarned === false,
  "G3: 'Roadmap Explorer' remains locked with 10 nodes"
);

// 25 Nodes -> Roadmap Explorer
const state25Nodes = createBaseState();
state25Nodes.roadmap!.completedNodeIds = Array.from({ length: 25 }, (_, i) => `node-${i}`);
const eval25Nodes = evaluateAchievements(state25Nodes);
assert(
  eval25Nodes.items.find((i) => i.definition.id === "roadmap-explorer")?.isEarned === true,
  "H: 25 completed nodes earns 'Roadmap Explorer'"
);

// Complete Stage 1 -> Roadmap Milestone
const stateStage1 = createBaseState();
const stage1NodeIds = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages[0].nodes.map((n: any) => n.id);
stateStage1.roadmap!.completedNodeIds = stage1NodeIds;
const evalStage1 = evaluateAchievements(stateStage1);
assert(
  evalStage1.items.find((i) => i.definition.id === "roadmap-milestone")?.isEarned === true,
  "I: Completing all nodes in Stage 1 earns 'Roadmap Milestone'"
);

// Complete all 42 nodes -> Roadmap Finisher
const all42NodeIds: string[] = [];
for (const stage of SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages) {
  for (const node of stage.nodes) {
    all42NodeIds.push(node.id);
  }
}
const stateAll42 = createBaseState();
stateAll42.roadmap!.completedNodeIds = all42NodeIds;
const evalAll42 = evaluateAchievements(stateAll42);
assert(
  evalAll42.items.find((i) => i.definition.id === "roadmap-finisher")?.isEarned === true,
  "J1: Completing all 42 nodes earns 'Roadmap Finisher'"
);
assert(
  evalAll42.items.filter((i) => i.definition.category === "roadmap" && i.isEarned).length === 5,
  "J2: All 5 roadmap achievements earned when roadmap is 100% complete"
);

// ===========================================================================
// K-Q: TASK ACHIEVEMENTS & ACTIVE TASK SEMANTICS
// ===========================================================================
console.log("\n--- K-Q: TASK ACHIEVEMENTS & ACTIVE TASK SEMANTICS ---");

const stateNoTasks = createBaseState();
const evalNoTasks = evaluateAchievements(stateNoTasks);
assert(
  evalNoTasks.items.filter((i) => i.definition.category === "tasks" && i.isEarned).length === 0,
  "K: 0 tasks yields 0 task achievements"
);

// 1 completed task -> First Task
const state1Task = createBaseState();
state1Task.tasks = [
  {
    id: "task-1",
    title: "Implement Two Sum",
    category: "DSA",
    priority: "high",
    status: "completed",
    estimatedMinutes: 45,
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  },
];
const eval1Task = evaluateAchievements(state1Task);
assert(
  eval1Task.items.find((i) => i.definition.id === "first-task")?.isEarned === true,
  "L: 1 completed active task earns 'First Task'"
);

// 10 tasks -> Task Momentum
const state10Tasks = createBaseState();
state10Tasks.tasks = Array.from({ length: 10 }, (_, i) => ({
  id: `task-${i}`,
  title: `Task ${i}`,
  category: "DSA",
  priority: "medium",
  status: "completed" as const,
  estimatedMinutes: 30,
  createdAt: new Date().toISOString(),
  completedAt: new Date().toISOString(),
}));
const eval10Tasks = evaluateAchievements(state10Tasks);
assert(
  eval10Tasks.items.find((i) => i.definition.id === "task-momentum")?.isEarned === true,
  "M: 10 completed tasks earns 'Task Momentum'"
);

// 25 tasks -> Task Master
const state25Tasks = createBaseState();
state25Tasks.tasks = Array.from({ length: 25 }, (_, i) => ({
  id: `task-${i}`,
  title: `Task ${i}`,
  category: "DSA",
  priority: "medium",
  status: "completed" as const,
  estimatedMinutes: 30,
  createdAt: new Date().toISOString(),
  completedAt: new Date().toISOString(),
}));
const eval25Tasks = evaluateAchievements(state25Tasks);
assert(
  eval25Tasks.items.find((i) => i.definition.id === "task-master")?.isEarned === true,
  "N: 25 completed tasks earns 'Task Master'"
);

// 50 tasks -> Task Finisher
const state50Tasks = createBaseState();
state50Tasks.tasks = Array.from({ length: 50 }, (_, i) => ({
  id: `task-${i}`,
  title: `Task ${i}`,
  category: "Technical Fundamentals",
  priority: "low",
  status: "completed" as const,
  estimatedMinutes: 20,
  createdAt: new Date().toISOString(),
  completedAt: new Date().toISOString(),
}));
const eval50Tasks = evaluateAchievements(state50Tasks);
assert(
  eval50Tasks.items.find((i) => i.definition.id === "task-finisher")?.isEarned === true,
  "O: 50 completed tasks earns 'Task Finisher'"
);

// P: Task Reopened -> Earned achievement remains permanently earned
const stateReopened = createBaseState();
stateReopened.achievements = [{ achievementId: "first-task", earnedAt: "2026-10-01T10:00:00Z" }];
stateReopened.tasks = [
  {
    id: "task-1",
    title: "Implement Two Sum",
    category: "DSA",
    priority: "high",
    status: "pending", // Reopened!
    estimatedMinutes: 45,
    createdAt: new Date().toISOString(),
  },
];
const evalReopened = evaluateAchievements(stateReopened);
assert(
  evalReopened.items.find((i) => i.definition.id === "first-task")?.isEarned === true,
  "P: Reopening task does not remove previously earned 'First Task'"
);
assert(
  evalReopened.items.find((i) => i.definition.id === "first-task")?.earnedAt === "2026-10-01T10:00:00Z",
  "P2: Original earnedAt timestamp is preserved"
);

// Q: Task Deletion -> Earned achievement remains permanently earned
const stateDeleted = createBaseState();
stateDeleted.achievements = [{ achievementId: "task-momentum", earnedAt: "2026-10-02T10:00:00Z" }];
stateDeleted.tasks = []; // Tasks deleted!
const evalDeleted = evaluateAchievements(stateDeleted);
assert(
  evalDeleted.items.find((i) => i.definition.id === "task-momentum")?.isEarned === true,
  "Q: Deleting completed tasks does not remove previously earned 'Task Momentum'"
);

// ===========================================================================
// R-V: SKILL ACHIEVEMENTS
// ===========================================================================
console.log("\n--- R-V: SKILL ACHIEVEMENTS ---");

const stateNoSkills = createBaseState();
const evalNoSkills = evaluateAchievements(stateNoSkills);
assert(
  evalNoSkills.items.filter((i) => i.definition.category === "skills" && i.isEarned).length === 0,
  "R: 0 assessed skills yields 0 skill achievements"
);

// 1 assessed skill -> First Skill Assessment
const state1Skill = createBaseState();
state1Skill.skills = [
  {
    skillId: "se-lang-cpp",
    currentLevel: 3,
    isSelfAssessed: true,
    lastAssessedAt: new Date().toISOString(),
  } as any,
];
const eval1Skill = evaluateAchievements(state1Skill);
assert(
  eval1Skill.items.find((i) => i.definition.id === "first-skill-assessment")?.isEarned === true,
  "S: 1 self-assessed skill earns 'First Skill Assessment'"
);

// 10 assessed skills -> Skill Builder
const state10Skills = createBaseState();
state10Skills.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.slice(0, 10).map((s: any) => ({
  skillId: s.id,
  currentLevel: 3 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
const eval10Skills = evaluateAchievements(state10Skills);
assert(
  eval10Skills.items.find((i) => i.definition.id === "skill-builder")?.isEarned === true,
  "T: 10 assessed skills earns 'Skill Builder'"
);

// ===========================================================================
// SKILL COVERAGE SEMANTICS (Item 3 Hardening Verification)
// Must mean 100% of the student's RESOLVED required skill template is assessed,
// NOT all skills across every possible career role.
// ===========================================================================

// U1: Software Engineer Role - Partial assessment (29 / 30) -> Locked
const stateSePartial = createBaseState();
stateSePartial.careerGoal = {
  careerPath: "tech",
  roleId: "software-engineer",
  roleName: "Software Development Engineer (SDE)",
  targetDate: "2026-06",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
stateSePartial.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.slice(0, 29).map((s: any) => ({
  skillId: s.id,
  currentLevel: 3 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
const evalSePartial = evaluateAchievements(stateSePartial);
const itemSePartial = evalSePartial.items.find((i) => i.definition.id === "skill-coverage");
assert(
  itemSePartial?.isEarned === false,
  "U1a: Software Engineer with 29/30 assessed skills has 'Skill Coverage' LOCKED"
);
assert(
  itemSePartial?.currentProgress === 29 && itemSePartial?.maxProgress === 30,
  "U1b: SE progress shows 29 / 30 skills"
);

// U2: Software Engineer Role - Complete assessment (30 / 30) -> Earned
const stateSeComplete = createBaseState();
stateSeComplete.careerGoal = { ...stateSePartial.careerGoal! };
stateSeComplete.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 3 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
const evalSeComplete = evaluateAchievements(stateSeComplete);
const itemSeComplete = evalSeComplete.items.find((i) => i.definition.id === "skill-coverage");
assert(
  itemSeComplete?.isEarned === true,
  "U2a: Software Engineer with 30/30 assessed skills has 'Skill Coverage' EARNED"
);
assert(
  itemSeComplete?.currentProgress === 30 && itemSeComplete?.maxProgress === 30,
  "U2b: SE progress shows 30 / 30 skills"
);

// U3: Unsupported / Specialized Role Fallback (DevOps Engineer) - Preserves role name, sets isFallback: true
const devOpsTemplate = getSkillTemplate("devops-engineer", "DevOps Engineer");
assert(
  devOpsTemplate.isFallback === true,
  "U3a: Specialized role (DevOps Engineer) resolves to fallback template with isFallback: true"
);
assert(
  devOpsTemplate.roleName === "DevOps Engineer",
  "U3b: Specialized role preserves student target role name"
);
assert(
  devOpsTemplate.skills.length === 30,
  "U3c: Fallback template currently provides 30 core foundational placement skills"
);

// U4: DevOps Fallback Role - Partial assessment (29 / 30) -> Locked
const stateDevOpsPartial = createBaseState();
stateDevOpsPartial.careerGoal = {
  careerPath: "tech",
  roleId: "devops-engineer",
  roleName: "DevOps Engineer",
  targetDate: "2026-06",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
stateDevOpsPartial.skills = devOpsTemplate.skills.slice(0, 29).map((s: any) => ({
  skillId: s.id,
  currentLevel: 3 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
const evalDevOpsPartial = evaluateAchievements(stateDevOpsPartial);
const itemDevOpsPartial = evalDevOpsPartial.items.find((i) => i.definition.id === "skill-coverage");
assert(
  itemDevOpsPartial?.isEarned === false,
  "U4a: DevOps student with 29/30 assessed skills has 'Skill Coverage' LOCKED"
);
assert(
  itemDevOpsPartial?.currentProgress === 29 && itemDevOpsPartial?.maxProgress === devOpsTemplate.skills.length,
  "U4b: DevOps progress shows 29 / 30 skills (threshold is 30, strictly matching resolved template)"
);

// U5: DevOps Fallback Role - Complete assessment (30 / 30) -> Earned
const stateDevOpsComplete = createBaseState();
stateDevOpsComplete.careerGoal = { ...stateDevOpsPartial.careerGoal! };
stateDevOpsComplete.skills = devOpsTemplate.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 3 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
const evalDevOpsComplete = evaluateAchievements(stateDevOpsComplete);
const itemDevOpsComplete = evalDevOpsComplete.items.find((i) => i.definition.id === "skill-coverage");
assert(
  itemDevOpsComplete?.isEarned === true,
  "U5a: DevOps student with 30/30 assessed skills has 'Skill Coverage' EARNED"
);
assert(
  itemDevOpsComplete?.currentProgress === devOpsTemplate.skills.length && itemDevOpsComplete?.maxProgress === devOpsTemplate.skills.length,
  "U5b: DevOps progress shows complete assessment (30 / 30)"
);

// U6: Foreign skills not in resolved template do NOT count towards Skill Coverage
const stateForeignSkills = createBaseState();
stateForeignSkills.careerGoal = { ...stateDevOpsPartial.careerGoal! };
stateForeignSkills.skills = [
  { skillId: "foreign-skill-alpha", currentLevel: 3, isSelfAssessed: true, lastAssessedAt: new Date().toISOString() },
  { skillId: "foreign-skill-beta", currentLevel: 3, isSelfAssessed: true, lastAssessedAt: new Date().toISOString() },
] as any;
const evalForeign = evaluateAchievements(stateForeignSkills);
const itemForeign = evalForeign.items.find((i) => i.definition.id === "skill-coverage");
assert(
  itemForeign?.isEarned === false,
  "U6a: Foreign skills not in resolved template do not earn 'Skill Coverage'"
);
assert(
  itemForeign?.currentProgress === 0 && itemForeign?.maxProgress === devOpsTemplate.skills.length,
  "U6b: Progress reflects 0 / 30 because foreign skills do not match resolved template"
);

// Skill Growth -> improve at least one skill level
const stateGrowth = createBaseState();
stateGrowth.activityHistory = [
  {
    id: "act-growth-1",
    type: "skill_assessed",
    title: "Assessed C++",
    previousLevel: 2,
    newLevel: 3,
    skillId: "se-lang-cpp",
    timestamp: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
];
const evalGrowth = evaluateAchievements(stateGrowth);
assert(
  evalGrowth.items.find((i) => i.definition.id === "skill-growth")?.isEarned === true,
  "V1: Increasing skill level recorded in activity earns 'Skill Growth'"
);

const stateGrowthFromLevel = createBaseState();
stateGrowthFromLevel.skills = [
  {
    skillId: "se-lang-cpp",
    currentLevel: 4 as any,
    previousLevel: 2,
    isSelfAssessed: true,
    lastAssessedAt: new Date().toISOString(),
  } as any,
];
const evalGrowthFromLevel = evaluateAchievements(stateGrowthFromLevel);
assert(
  evalGrowthFromLevel.items.find((i) => i.definition.id === "skill-growth")?.isEarned === true,
  "V2: Skill object with level > previousLevel earns 'Skill Growth'"
);

// ===========================================================================
// W-Z: CONSISTENCY ACHIEVEMENTS
// ===========================================================================
console.log("\n--- W-Z: CONSISTENCY ACHIEVEMENTS ---");

function createConsecutiveActivities(days: number): ActivityRecord[] {
  const records: ActivityRecord[] = [];
  const now = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dateIso = d.toISOString();
    records.push({
      id: `act-streak-${i}`,
      type: "task_completed",
      title: `Task ${i}`,
      timestamp: dateIso,
      createdAt: dateIso,
    });
  }
  return records;
}

// 3 days
const state3Days = createBaseState();
state3Days.activityHistory = createConsecutiveActivities(3);
const eval3Days = evaluateAchievements(state3Days);
assert(
  eval3Days.items.find((i) => i.definition.id === "3-day-momentum")?.isEarned === true,
  "W: 3-day streak earns '3-Day Momentum'"
);

// 7 days
const state7Days = createBaseState();
state7Days.activityHistory = createConsecutiveActivities(7);
const eval7Days = evaluateAchievements(state7Days);
assert(
  eval7Days.items.find((i) => i.definition.id === "7-day-consistency")?.isEarned === true,
  "X: 7-day streak earns '7-Day Consistency'"
);

// 14 days
const state14Days = createBaseState();
state14Days.activityHistory = createConsecutiveActivities(14);
const eval14Days = evaluateAchievements(state14Days);
assert(
  eval14Days.items.find((i) => i.definition.id === "14-day-consistency")?.isEarned === true,
  "Y: 14-day streak earns '14-Day Consistency'"
);

// 30 days
const state30Days = createBaseState();
state30Days.activityHistory = createConsecutiveActivities(30);
const eval30Days = evaluateAchievements(state30Days);
assert(
  eval30Days.items.find((i) => i.definition.id === "30-day-consistency")?.isEarned === true,
  "Z1: 30-day streak earns '30-Day Consistency'"
);

// Streak drop -> achievements remain earned
const stateStreakDropped = createBaseState();
stateStreakDropped.achievements = [
  { achievementId: "3-day-momentum", earnedAt: "2026-09-01T00:00:00Z" },
  { achievementId: "7-day-consistency", earnedAt: "2026-09-05T00:00:00Z" },
  { achievementId: "14-day-consistency", earnedAt: "2026-09-12T00:00:00Z" },
  { achievementId: "30-day-consistency", earnedAt: "2026-09-28T00:00:00Z" },
];
stateStreakDropped.activityHistory = []; // Streak is now 0
const evalDroppedStreak = evaluateAchievements(stateStreakDropped);
assert(
  evalDroppedStreak.items.filter((i) => i.definition.category === "consistency" && i.isEarned).length === 4,
  "Z2: Dropping streak to 0 does not remove earned streak achievements"
);

// ===========================================================================
// AA-AE: READINESS ACHIEVEMENT INTEGRATION & FORMULA REGRESSION
// ===========================================================================
console.log("\n--- AA-AE: READINESS ACHIEVEMENT INTEGRATION & FORMULA REGRESSION ---");

// Check frozen dimension weights: S(40), M(20), T(15), I(15), C(10)
assert(DIMENSION_MAX_POINTS.skills === 40, "AE1: Skills max points strictly 40");
assert(DIMENSION_MAX_POINTS.roadmap === 20, "AE2: Roadmap max points strictly 20");
assert(DIMENSION_MAX_POINTS.preparation === 15, "AE3: Preparation max points strictly 15");
assert(DIMENSION_MAX_POINTS.interview === 15, "AE4: Interview max points strictly 15");
assert(DIMENSION_MAX_POINTS.consistency === 10, "AE5: Consistency max points strictly 10");
assert(
  DIMENSION_MAX_POINTS.skills +
    DIMENSION_MAX_POINTS.roadmap +
    DIMENSION_MAX_POINTS.preparation +
    DIMENSION_MAX_POINTS.interview +
    DIMENSION_MAX_POINTS.consistency ===
    100,
  "AE6: Total readiness max points strictly 100"
);

// Intermediate (score >= 40)
const stateIntermediate = createBaseState();
stateIntermediate.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 3 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
stateIntermediate.roadmap!.completedNodeIds = all42NodeIds.slice(0, 15);
stateIntermediate.tasks = Array.from({ length: 15 }, (_, i) => ({
  id: `t-${i}`,
  title: `T ${i}`,
  category: "DSA",
  priority: "high",
  status: "completed" as const,
  estimatedMinutes: 30,
  createdAt: new Date().toISOString(),
}));
const readinessIntermediate = calculatePlacementReadiness(stateIntermediate);
assert(
  readinessIntermediate.score >= 40,
  "AA: Intermediate state has readiness score >= 40"
);
const evalIntermediate = evaluateAchievements(stateIntermediate);
assert(
  evalIntermediate.items.find((i) => i.definition.id === "foundation-built")?.isEarned === true,
  "AB: Intermediate readiness earns 'Foundation Built'"
);

// Advanced (score >= 60)
const stateAdvanced = createBaseState();
stateAdvanced.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 4 as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
stateAdvanced.roadmap!.completedNodeIds = all42NodeIds.slice(0, 30);
stateAdvanced.tasks = Array.from({ length: 30 }, (_, i) => ({
  id: `t-${i}`,
  title: `T ${i}`,
  category: "DSA",
  priority: "high",
  status: "completed" as const,
  estimatedMinutes: 30,
  createdAt: new Date().toISOString(),
}));
stateAdvanced.activityHistory = createConsecutiveActivities(14);
const readinessAdv = calculatePlacementReadiness(stateAdvanced);
assert(readinessAdv.score >= 60, "AC1: Advanced state has readiness score >= 60");
const evalAdv = evaluateAchievements(stateAdvanced);
assert(
  evalAdv.items.find((i) => i.definition.id === "advanced-preparation")?.isEarned === true,
  "AC2: Advanced readiness earns 'Advanced Preparation'"
);

// Interview Ready gate
const stateInterviewReady = createBaseState();
stateInterviewReady.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: s.requiredLevel as any,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
}));
stateInterviewReady.roadmap!.completedNodeIds = all42NodeIds;
stateInterviewReady.tasks = Array.from({ length: 40 }, (_, i) => ({
  id: `t-${i}`,
  title: `T ${i}`,
  category: i % 2 === 0 ? "DSA" : "Interview Preparation",
  priority: "high",
  status: "completed" as const,
  estimatedMinutes: 30,
  createdAt: new Date().toISOString(),
}));
stateInterviewReady.activityHistory = createConsecutiveActivities(28);
const readinessIR = calculatePlacementReadiness(stateInterviewReady);
assert(
  readinessIR.gate.isEligible === true,
  "AD1: Interview Ready gate condition satisfied"
);
const evalIR = evaluateAchievements(stateInterviewReady);
assert(
  evalIR.items.find((i) => i.definition.id === "interview-ready")?.isEarned === true,
  "AD2: Passing Interview Ready gate earns 'Interview Ready' achievement"
);

// ===========================================================================
// AF-AI: PROGRESS ACHIEVEMENT INTEGRATION & FORMULA REGRESSION
// ===========================================================================
console.log("\n--- AF-AI: PROGRESS ACHIEVEMENT INTEGRATION & FORMULA REGRESSION ---");

// Check frozen progress formula: 50% Roadmap + 30% Tasks + 20% Skills
assert(PROGRESS_WEIGHTS.roadmap === 0.5, "AF1: Roadmap progress weight is strictly 50%");
assert(PROGRESS_WEIGHTS.tasks === 0.3, "AF2: Tasks progress weight is strictly 30%");
assert(PROGRESS_WEIGHTS.skills === 0.2, "AF3: Skills assessment coverage weight is strictly 20%");

// State with progress >= 25
const stateProg25 = createBaseState();
stateProg25.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 1 as any,
  isSelfAssessed: false,
}));
stateProg25.tasks = [
  {
    id: "t-init",
    title: "Task",
    category: "DSA",
    priority: "high",
    status: "pending",
    estimatedMinutes: 30,
    createdAt: new Date().toISOString(),
  },
];
// 21 of 42 nodes = 50% roadmap * 0.5 = 25 points
stateProg25.roadmap!.completedNodeIds = all42NodeIds.slice(0, 21);
const progEval25 = calculatePreparationProgress(stateProg25);
assert(progEval25.score >= 25, "AG1: Preparation progress is >= 25");
const evalP25 = evaluateAchievements(stateProg25);
assert(
  evalP25.items.find((i) => i.definition.id === "progress-milestone-25")?.isEarned === true,
  "AG2: Overall progress >= 25 earns 'Progress Milestone 25'"
);

// State with progress >= 50
const stateProg50 = createBaseState();
stateProg50.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 1 as any,
  isSelfAssessed: false,
}));
stateProg50.tasks = [
  {
    id: "t-init",
    title: "Task",
    category: "DSA",
    priority: "high",
    status: "pending",
    estimatedMinutes: 30,
    createdAt: new Date().toISOString(),
  },
];
// All 42 nodes completed = 100% roadmap * 0.5 = 50 points
stateProg50.roadmap!.completedNodeIds = all42NodeIds;
const progEval50 = calculatePreparationProgress(stateProg50);
assert(progEval50.score >= 50, "AH1: Preparation progress is >= 50");
const evalP50 = evaluateAchievements(stateProg50);
assert(
  evalP50.items.find((i) => i.definition.id === "progress-milestone-50")?.isEarned === true,
  "AH2: Overall progress >= 50 earns 'Progress Milestone 50'"
);

// State with progress >= 75
const stateProg75 = createBaseState();
stateProg75.skills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: any) => ({
  skillId: s.id,
  currentLevel: 1 as any,
  isSelfAssessed: false,
}));
stateProg75.roadmap!.completedNodeIds = all42NodeIds; // 50 pts
// 100% tasks = 30 pts -> Total = 80 pts
stateProg75.tasks = Array.from({ length: 10 }, (_, i) => ({
  id: `t-${i}`,
  title: `T ${i}`,
  category: "DSA",
  priority: "high",
  status: "completed" as const,
  estimatedMinutes: 30,
  createdAt: new Date().toISOString(),
}));
const progEval75 = calculatePreparationProgress(stateProg75);
assert(progEval75.score >= 75, "AI1: Preparation progress is >= 75");
const evalP75 = evaluateAchievements(stateProg75);
assert(
  evalP75.items.find((i) => i.definition.id === "progress-milestone-75")?.isEarned === true,
  "AI2: Overall progress >= 75 earns 'Progress Milestone 75'"
);

// Progress drop -> Milestone achievements remain permanently earned
const stateProgDropped = createBaseState();
stateProgDropped.achievements = [
  { achievementId: "progress-milestone-25", earnedAt: "2026-09-01T00:00:00Z" },
  { achievementId: "progress-milestone-50", earnedAt: "2026-09-10T00:00:00Z" },
  { achievementId: "progress-milestone-75", earnedAt: "2026-09-20T00:00:00Z" },
];
// Reset roadmap to 5 nodes (< 25 progress)
stateProgDropped.roadmap!.completedNodeIds = all42NodeIds.slice(0, 5);
const evalProgDropped = evaluateAchievements(stateProgDropped);
assert(
  evalProgDropped.items.filter((i) => i.definition.category === "progress" && i.isEarned).length === 3,
  "AI3: Progress dropping from 80% to <25% does NOT remove earned progress milestones"
);

// ===========================================================================
// AJ-AM: PERSISTENCE & STATE PRESERVATION
// ===========================================================================
console.log("\n--- AJ-AM: PERSISTENCE & STATE PRESERVATION ---");

const stateBeforeSync = createBaseState();
stateBeforeSync.roadmap!.completedNodeIds = ["se-found-prog"];
const { updatedState, newlyEarned } = syncAchievements(stateBeforeSync);
assert(newlyEarned.length === 1, "AJ1: Exactly 1 newly earned achievement returned by syncAchievements");
assert(newlyEarned[0].achievementId === "first-step", "AJ2: Newly earned record has correct achievementId");
assert(Boolean(newlyEarned[0].earnedAt), "AJ3: Newly earned record has earnedAt ISO string");
assert(
  (updatedState.achievements as AchievementRecord[]).some((a) => a.achievementId === "first-step"),
  "AJ4: Updated state includes newly earned record"
);

// Pure function test: stateBeforeSync should NOT be mutated
assert(
  stateBeforeSync.achievements.length === 0,
  "AK: Input state object is not mutated by syncAchievements"
);

// Existing snapshots preserved
const stateWithSnapshots = createBaseState();
stateWithSnapshots.progressSnapshots = [
  {
    date: "2026-10-01",
    score: 65,
    algorithmVersion: "v1",
    snapshotType: "readiness",
    level: "advanced",
  } as any,
  {
    date: "2026-10-01",
    overallProgress: 42,
    algorithmVersion: "v1",
    snapshotType: "progress",
    band: "building-momentum",
  } as any,
];
stateWithSnapshots.roadmap!.completedNodeIds = ["se-found-prog"];
const syncedSnapshots = syncAchievements(stateWithSnapshots);
assert(
  syncedSnapshots.updatedState.progressSnapshots.length === 2,
  "AL1: All existing snapshots preserved without modification"
);
assert(
  syncedSnapshots.updatedState.progressSnapshots[0].snapshotType === "readiness" &&
    syncedSnapshots.updatedState.progressSnapshots[1].snapshotType === "progress",
  "AL2: Readiness and progress snapshot separation remains strictly preserved"
);

// State with undefined or empty arrays recovers cleanly
const stateCorrupted: any = {
  version: 1,
  profile: null,
  careerGoal: null,
  roadmap: null,
  tasks: undefined,
  skills: undefined,
  activityHistory: undefined,
  progressSnapshots: undefined,
  achievements: undefined,
  preferences: null,
  updatedAt: "2026-10-01T00:00:00Z",
};
let noCrashCorrupt = false;
try {
  const evalCorrupted = evaluateAchievements(stateCorrupted);
  noCrashCorrupt = evalCorrupted.items.length === 23;
} catch (e) {
  noCrashCorrupt = false;
}
assert(noCrashCorrupt, "AM: State with undefined/corrupt collections evaluates safely without throwing");

// ===========================================================================
// AN-AP: ACHIEVEMENT ACTIVITY & DUPLICATE PREVENTION
// ===========================================================================
console.log("\n--- AN-AP: ACHIEVEMENT ACTIVITY & DUPLICATE PREVENTION ---");

const stateActTest = createBaseState();
stateActTest.roadmap!.completedNodeIds = ["se-found-prog"];
const evalAct1 = evaluateAchievements(stateActTest);
assert(
  evalAct1.newActivityEvents.length === 1,
  "AN1: Newly earned achievement creates exactly 1 activity event"
);
assert(
  evalAct1.newActivityEvents[0].type === "achievement_earned",
  "AN2: Activity event type is strictly 'achievement_earned'"
);
assert(
  evalAct1.newActivityEvents[0].achievementId === "first-step",
  "AN3: Activity event includes achievementId"
);
assert(
  evalAct1.newActivityEvents[0].achievementName === "First Step",
  "AN4: Activity event includes achievementName"
);

// Idempotency: re-evaluating state that already has the achievement creates 0 new events
const stateWithEarned = createBaseState();
stateWithEarned.achievements = [{ achievementId: "first-step", earnedAt: new Date().toISOString() }];
stateWithEarned.roadmap!.completedNodeIds = ["se-found-prog"];
const evalActIdempotent = evaluateAchievements(stateWithEarned);
assert(
  evalActIdempotent.newlyEarnedRecords.length === 0,
  "AO1: Re-evaluating state with already-earned achievement produces 0 newly earned records"
);
assert(
  evalActIdempotent.newActivityEvents.length === 0,
  "AO2: Re-evaluating state with already-earned achievement produces 0 new activity events"
);

// Event already in activityHistory -> No duplicate event
const stateWithExistingEvent = createBaseState();
stateWithExistingEvent.roadmap!.completedNodeIds = ["se-found-prog"];
stateWithExistingEvent.activityHistory = [
  {
    id: "act-existing-1",
    type: "achievement_earned",
    title: "Achievement Earned: First Step",
    achievementId: "first-step",
    achievementName: "First Step",
    timestamp: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
];
const evalExistingEvent = evaluateAchievements(stateWithExistingEvent);
assert(
  evalExistingEvent.newActivityEvents.length === 0,
  "AP: If activity event already exists in history, duplicate event is strictly prevented"
);

// ===========================================================================
// AQ-AT: JSON DATA EXPORT
// ===========================================================================
console.log("\n--- AQ-AT: JSON DATA EXPORT ---");

const stateToExport = createBaseState();
stateToExport.roadmap!.completedNodeIds = ["se-found-prog", "se-found-vars"];
stateToExport.tasks = [
  {
    id: "t-1",
    title: "Test Task",
    category: "DSA",
    priority: "high",
    status: "completed",
    estimatedMinutes: 30,
    createdAt: new Date().toISOString(),
  },
];
stateToExport.achievements = [{ achievementId: "first-step", earnedAt: new Date().toISOString() }];

const jsonStr = exportCareerPilotStateJson(stateToExport);
assert(typeof jsonStr === "string" && jsonStr.length > 50, "AQ1: exportCareerPilotStateJson returns valid string");

let parsedExport: any = null;
let validJson = false;
try {
  parsedExport = JSON.parse(jsonStr);
  validJson = typeof parsedExport === "object" && parsedExport !== null;
} catch (e) {
  validJson = false;
}
assert(validJson, "AQ2: Export output is parseable, valid JSON");

const requiredKeys = [
  "version",
  "profile",
  "careerGoal",
  "onboardingProfile",
  "roadmap",
  "tasks",
  "skills",
  "activityHistory",
  "progressSnapshots",
  "achievements",
  "preferences",
  "updatedAt",
];

let allKeysPresent = true;
for (const k of requiredKeys) {
  if (!(k in parsedExport)) {
    allKeysPresent = false;
    console.error(`Missing required key in JSON export: ${k}`);
  }
}
assert(allKeysPresent, "AR: Exported state contains all required top-level schema keys");
assert(parsedExport.version === 1, "AR2: Exported state has version: 1");

// State immutability during export
assert(
  stateToExport.roadmap?.completedNodeIds.length === 2,
  "AS: Export does not mutate the source state"
);

// Works on empty state
const emptyStateToExport = createBaseState();
emptyStateToExport.profile = null;
emptyStateToExport.careerGoal = null;
emptyStateToExport.roadmap = null;
const emptyJsonStr = exportCareerPilotStateJson(emptyStateToExport);
let emptyParsed: any = null;
try {
  emptyParsed = JSON.parse(emptyJsonStr);
} catch (e) {}
assert(
  Boolean(emptyParsed && emptyParsed.tasks && Array.isArray(emptyParsed.tasks)),
  "AT: Export works seamlessly for empty/default state with zero errors"
);

// ===========================================================================
// AU-AZ: REGRESSION SUITE VERIFICATION
// ===========================================================================
console.log("\n--- AU-AZ: REGRESSION SUITE VERIFICATION ---");

assert(
  SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.length === 6,
  "AU1: Roadmap template has strictly 6 stages"
);
const totalRoadmapNodes = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.reduce(
  (acc: number, s: any) => acc + s.nodes.length,
  0
);
assert(totalRoadmapNodes === 42, "AU2: Roadmap template has strictly 42 nodes");

assert(
  SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.length === 30,
  "AV: Skill template has strictly 30 skills"
);

console.log("\n=======================================================");
console.log(`PHASE 8 UNIT TESTS COMPLETE: ${passedTests} PASSED, ${failedTests} FAILED`);
console.log("=======================================================\n");

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
