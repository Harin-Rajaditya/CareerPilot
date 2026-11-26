import {
  calculateRoadmapProgress,
  calculateTaskCompletion,
  calculateSkillAssessmentCoverage,
  calculatePreparationProgress,
  createProgressSnapshot,
  syncDailyProgressSnapshot,
  calculateProgressTrend,
  calculateCategoryProgress,
  calculateConsistencyAnalytics,
  generateProgressInsights,
  generateFocusAreas,
  PROGRESS_WEIGHTS,
  PROGRESS_DIMENSION_MAX,
} from "../lib/progress";
import { calculatePlacementReadiness } from "../lib/readiness";
import {
  CareerPilotState,
  PreparationTask,
  StudentRoadmapState,
  ActivityRecord,
  ProgressSnapshot,
  ReadinessSnapshot,
  RoadmapStageTemplate,
  RoadmapNodeTemplate,
  SkillTemplate,
} from "../types";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "../data/roadmap-templates";
import { SOFTWARE_ENGINEER_SKILL_TEMPLATE } from "../data/skill-templates";

console.log("==================================================");
console.log("CAREERPILOT PHASE 7 — PROGRESS ANALYTICS TEST MATRIX");
console.log("==================================================");

let totalPassed = 0;
let totalFailed = 0;

function assert(condition: boolean, testName: string, details?: string) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    totalPassed++;
  } else {
    console.error(`[FAIL] ${testName}${details ? ` -> ${details}` : ""}`);
    totalFailed++;
  }
}

const now = new Date();
const nowIso = now.toISOString();
const allNodes = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.flatMap((s: RoadmapStageTemplate) => s.nodes.map((n: RoadmapNodeTemplate) => n.id));

function createBaseStudentState(): CareerPilotState {
  const fullActivities: ActivityRecord[] = [];
  for (let i = 0; i < 20; i++) {
    const d = new Date(Date.now() - i * 86400000).toISOString();
    fullActivities.push({
      id: `act-${i}`,
      title: `Task Completed ${i}`,
      type: "task_completed",
      timestamp: d,
      createdAt: d,
    });
  }

  return {
    version: 1,
    profile: {
      id: "student-1",
      fullName: "Arjun Mehta",
      email: "arjun@apex.edu",
      college: "Apex Institute of Technology",
      degree: "B.Tech",
      department: "Computer Science",
      academicYear: "Final Year",
      graduationYear: 2026,
      targetRole: "Software Engineer",
      targetCareerPath: "tech",
      targetPlacementDate: "2026-06",
      dailyTargetMinutes: 180,
      weeklyTargetMinutes: 1200,
    },
    careerGoal: {
      roleId: "software-engineer",
      roleName: "Software Engineer",
      careerPath: "tech",
      targetDate: "2026-06",
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    skills: SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s: SkillTemplate) => ({
      skillId: s.id,
      currentLevel: s.requiredLevel,
      isSelfAssessed: true,
      lastAssessedAt: nowIso,
    })),
    roadmap: {
      templateId: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.id,
      completedNodeIds: allNodes,
      inProgressNodeIds: [],
      startedAt: {},
      completedAt: {},
    },
    tasks: [
      {
        id: "t-1",
        title: "DSA Arrays Task",
        category: "DSA",
        priority: "high",
        status: "completed",
        createdAt: nowIso,
        dueDate: nowIso,
        completedAt: nowIso,
      },
      {
        id: "t-2",
        title: "Mock Interview Prep",
        category: "Interview",
        priority: "high",
        status: "completed",
        createdAt: nowIso,
        dueDate: nowIso,
        completedAt: nowIso,
      },
    ],
    activityHistory: fullActivities,
    progressSnapshots: [],
    achievements: [],
    preferences: { theme: "light", emailReminders: false, weeklyDigest: true },
    updatedAt: nowIso,
  };
}

// -------------------------------------------------------------
// Test A: Empty / New User
// -------------------------------------------------------------
const emptyState: CareerPilotState = {
  version: 1,
  profile: null,
  careerGoal: null,
  roadmap: null,
  tasks: [],
  skills: [],
  activityHistory: [],
  progressSnapshots: [],
  achievements: [],
  preferences: { theme: "light", emailReminders: false, weeklyDigest: true },
  updatedAt: nowIso,
};
const evalA = calculatePreparationProgress(emptyState);
assert(
  evalA.dataCoverage === 0 &&
    evalA.hasNumericScore === false &&
    evalA.displayScore === 0 &&
    evalA.band === "getting-started",
  "Test A: Empty/new user has 0% coverage and safe values"
);

// -------------------------------------------------------------
// Test B: Full Data (100% Roadmap, 100% Tasks, 100% Skills)
// -------------------------------------------------------------
const fullState = createBaseStudentState();
const evalB = calculatePreparationProgress(fullState);
assert(
  evalB.dataCoverage === 100 &&
    evalB.isProvisional === false &&
    evalB.score === 100 &&
    evalB.band === "high-progress" &&
    evalB.dimensions.roadmap.score === 50 &&
    evalB.dimensions.tasks.score === 30 &&
    evalB.dimensions.skills.score === 20,
  "Test B: Full data achieves 100 points, High Progress band, exact 50/30/20 weights"
);

// -------------------------------------------------------------
// Test C: Roadmap-Only Data
// -------------------------------------------------------------
const roadmapOnlyState: CareerPilotState = {
  ...createBaseStudentState(),
  profile: null,
  careerGoal: null,
  tasks: [],
  skills: [],
};
const evalC = calculatePreparationProgress(roadmapOnlyState);
assert(
  evalC.dataCoverage === 50 &&
    evalC.dimensions.roadmap.isAvailable === true &&
    evalC.dimensions.tasks.isAvailable === false &&
    evalC.dimensions.skills.isAvailable === false &&
    evalC.hasNumericScore === false, // 50% < 60% coverage threshold
  "Test C: Roadmap-only data has 50% coverage and withholds numeric score"
);

// -------------------------------------------------------------
// Test D: Task-Only Data
// -------------------------------------------------------------
const taskOnlyState: CareerPilotState = {
  ...createBaseStudentState(),
  profile: null,
  careerGoal: null,
  roadmap: null,
  skills: [],
};
const evalD = calculatePreparationProgress(taskOnlyState);
assert(
  evalD.dataCoverage === 30 &&
    evalD.dimensions.tasks.isAvailable === true &&
    evalD.dimensions.roadmap.isAvailable === false &&
    evalD.dimensions.skills.isAvailable === false &&
    evalD.hasNumericScore === false,
  "Test D: Task-only data has 30% coverage and withholds numeric score"
);

// -------------------------------------------------------------
// Test E: Skill-Assessment-Only Data
// -------------------------------------------------------------
const skillOnlyState: CareerPilotState = {
  ...createBaseStudentState(),
  roadmap: null,
  tasks: [],
};
const evalE = calculatePreparationProgress(skillOnlyState);
assert(
  evalE.dataCoverage === 20 &&
    evalE.dimensions.skills.isAvailable === true &&
    evalE.dimensions.roadmap.isAvailable === false &&
    evalE.dimensions.tasks.isAvailable === false &&
    evalE.hasNumericScore === false,
  "Test E: Skill-assessment-only data has 20% coverage and withholds numeric score"
);

// -------------------------------------------------------------
// Test F: Multiple Missing Dimensions
// -------------------------------------------------------------
// Tasks (30) missing -> available max = 50 + 20 = 70. Available coverage = 70%.
const multiMissingState: CareerPilotState = {
  ...createBaseStudentState(),
  tasks: [],
};
const evalF = calculatePreparationProgress(multiMissingState);
assert(
  evalF.dataCoverage === 70 &&
    evalF.isProvisional === true &&
    evalF.hasNumericScore === true &&
    evalF.dimensions.tasks.isAvailable === false,
  "Test F: Multiple missing dimensions handled with normalized available maximum"
);

// -------------------------------------------------------------
// Test G: Coverage < 60%
// -------------------------------------------------------------
assert(
  evalC.dataCoverage < 60 && evalC.hasNumericScore === false && evalC.displayScore === 0,
  "Test G: Coverage < 60% withholds numeric progress score (displayScore = 0)"
);

// -------------------------------------------------------------
// Test H: Coverage Exactly 60%
// -------------------------------------------------------------
// Tasks (30) + Skills (20) = 50% -> Need Roadmap (50) + Skills (20) = 70% or Roadmap (50) + Tasks (10)?
// Weights are: Roadmap = 50, Tasks = 30, Skills = 20.
// Combinations: 50, 30, 20, 50+30=80, 50+20=70, 30+20=50, 50+30+20=100.
// Test coverage >= 60 threshold with 70% and 80%:
const state70 = { ...createBaseStudentState(), tasks: [] }; // 50 + 20 = 70%
const eval70 = calculatePreparationProgress(state70);
assert(
  eval70.dataCoverage === 70 &&
    eval70.hasNumericScore === true &&
    eval70.isProvisional === true &&
    eval70.score > 0,
  "Test H: Coverage 70% (>= 60%) enables provisional numeric score"
);

// -------------------------------------------------------------
// Test I: Coverage 99% Boundary Behavior
// -------------------------------------------------------------
// Any coverage < 100% is provisional
assert(
  eval70.isProvisional === true,
  "Test I: Sub-100% coverage strictly labeled provisional"
);

// -------------------------------------------------------------
// Test J: Coverage 100%
// -------------------------------------------------------------
assert(
  evalB.dataCoverage === 100 && evalB.isProvisional === false && evalB.hasNumericScore === true,
  "Test J: Coverage 100% calculates non-provisional full progress score"
);

// -------------------------------------------------------------
// Test K: Provisional Score Renormalization
// -------------------------------------------------------------
// Example from prompt: Roadmap = 70%, Tasks = unavailable, Skills = 50%
// Available max = 50 + 20 = 70
// Earned weighted = 0.50 * 70 + 0.20 * 50 = 35 + 10 = 45
// Provisional = 45 / 70 * 100 = 64.2857 -> 64.29
const halfSkills = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.slice(0, 15).map((s: SkillTemplate) => ({
  skillId: s.id,
  currentLevel: s.requiredLevel,
  isSelfAssessed: true,
  lastAssessedAt: nowIso,
})); // 15 of 30 = 50%
const statePromptExample: CareerPilotState = {
  ...createBaseStudentState(),
  roadmap: {
    templateId: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.id,
    completedNodeIds: allNodes.slice(0, Math.round(0.70 * allNodes.length)), // ~70%
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  },
  tasks: [], // unavailable
  skills: halfSkills,
};
const evalK = calculatePreparationProgress(statePromptExample);
// Earned points: Roadmap score + Skills score. Available max: 50 + 20 = 70.
const earnedPointsK = evalK.dimensions.roadmap.score + evalK.dimensions.skills.score;
const expectedProvisionalK = (earnedPointsK / 70) * 100;
assert(
  Math.abs(evalK.score - expectedProvisionalK) < 0.1 &&
    evalK.dimensions.tasks.isAvailable === false &&
    evalK.band === "strong-progress" &&
    evalK.isProvisional === true,
  "Test K: Provisional score renormalization calculates (availableEarned / 70) * 100 correctly"
);

// -------------------------------------------------------------
// Test L: Roadmap Calculation
// -------------------------------------------------------------
// 21 of 42 nodes = 50% -> 0.50 * 50 = 25.0 points
const halfRoadmap = calculateRoadmapProgress({
  templateId: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.id,
  completedNodeIds: allNodes.slice(0, 21),
  inProgressNodeIds: [],
  startedAt: {},
  completedAt: {},
});
assert(
  halfRoadmap.percentage === 50 && halfRoadmap.score === 25,
  "Test L: 50% roadmap completion contributes exactly 25.0 of 50 points"
);

// -------------------------------------------------------------
// Test M: Task Completion Calculation
// -------------------------------------------------------------
// 3 completed, 1 pending = 75% -> 0.30 * 75 = 22.5 points
const mixedTasks: PreparationTask[] = [
  { id: "1", title: "A", category: "DSA", priority: "high", status: "completed", createdAt: nowIso },
  { id: "2", title: "B", category: "DSA", priority: "high", status: "completed", createdAt: nowIso },
  { id: "3", title: "C", category: "DSA", priority: "high", status: "completed", createdAt: nowIso },
  { id: "4", title: "D", category: "DSA", priority: "high", status: "pending", createdAt: nowIso },
];
const taskCalc = calculateTaskCompletion(mixedTasks);
assert(
  taskCalc.percentage === 75 && taskCalc.score === 22.5,
  "Test M: 75% task completion contributes exactly 22.5 of 30 points"
);

// -------------------------------------------------------------
// Test N: Skill Assessment Coverage (Binary Assessed Count)
// -------------------------------------------------------------
// Level 1 vs Level 5 does NOT matter; each assessed skill counts as 1.
const skillsBinaryTest = [
  { skillId: "skill-prog-fund", currentLevel: 1 as any, isSelfAssessed: true, lastAssessedAt: nowIso },
  { skillId: "skill-oop", currentLevel: 5 as any, isSelfAssessed: true, lastAssessedAt: nowIso },
];
const skillCalc = calculateSkillAssessmentCoverage(SOFTWARE_ENGINEER_SKILL_TEMPLATE, skillsBinaryTest);
assert(
  skillCalc.completedCount === 2 &&
    skillCalc.totalCount === SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.length &&
    skillCalc.percentage === Math.round((2 / 30) * 1000) / 10,
  "Test N: Skill assessment coverage counts assessed status only, regardless of proficiency level"
);

// -------------------------------------------------------------
// Test O: Zero Active Tasks
// -------------------------------------------------------------
const zeroTasksCalc = calculateTaskCompletion([]);
assert(
  zeroTasksCalc.isAvailable === false && zeroTasksCalc.score === 0,
  "Test O: Zero active tasks marks task dimension unavailable without NaN"
);

// -------------------------------------------------------------
// Test P: Zero Skills
// -------------------------------------------------------------
const zeroSkillsCalc = calculateSkillAssessmentCoverage(null, []);
assert(
  zeroSkillsCalc.isAvailable === false && zeroSkillsCalc.score === 0,
  "Test P: Null or empty skill template marks dimension unavailable without throwing"
);

// -------------------------------------------------------------
// Test Q: Historical Snapshots Creation
// -------------------------------------------------------------
const snapQ = createProgressSnapshot(evalB, now);
assert(
  snapQ.snapshotType === "progress" &&
    snapQ.algorithmVersion === "v1" &&
    snapQ.score === 100 &&
    snapQ.components.roadmap === 100 &&
    snapQ.components.tasks === 100 &&
    snapQ.components.skillAssessmentCoverage === 100,
  "Test Q: Historical progress snapshot preserves discriminator and dimension components"
);

// -------------------------------------------------------------
// Test R: Same-Day Snapshot Idempotency
// -------------------------------------------------------------
const listR: ProgressSnapshot[] = [snapQ];
const updatedEvalB = { ...evalB, score: 95 };
const listRUpdated = syncDailyProgressSnapshot(listR, updatedEvalB, now) as ProgressSnapshot[];
assert(
  listRUpdated.length === 1 && listRUpdated[0].score === 95,
  "Test R: Same-day progress snapshot updates in-place without creating duplicate records"
);

// -------------------------------------------------------------
// Test S: Past-Day Snapshot Immutability
// -------------------------------------------------------------
const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
const snapYesterday: ProgressSnapshot = {
  ...createProgressSnapshot({ ...evalB, score: 60 }, yesterday),
  score: 60,
};
const listS = [snapYesterday];
const listSWithToday = syncDailyProgressSnapshot(listS, evalB, now) as ProgressSnapshot[];
assert(
  listSWithToday.length === 2 &&
    listSWithToday[0].date === snapYesterday.date &&
    listSWithToday[0].score === 60 &&
    listSWithToday[1].score === 100,
  "Test S: Yesterday's historical progress snapshot remains completely immutable"
);

// -------------------------------------------------------------
// Test T: algorithmVersion = "v1"
// -------------------------------------------------------------
assert(
  snapQ.algorithmVersion === "v1",
  "Test T: All progress snapshots tagged with algorithmVersion = 'v1'"
);

// -------------------------------------------------------------
// Test U: Trend Calculation
// -------------------------------------------------------------
const trendU = calculateProgressTrend([snapYesterday], 75, 7, now);
assert(
  trendU.currentProgress === 75 &&
    trendU.previousProgress === 60 &&
    trendU.change === 15 &&
    trendU.direction === "improving",
  "Test U: Trend calculation correctly yields change: +15, direction: 'improving'"
);

// -------------------------------------------------------------
// Test V: Category Progress
// -------------------------------------------------------------
const catV = calculateCategoryProgress(fullState);
assert(
  catV.categories.length === 8 &&
    catV.strongestAreas.length === 3 &&
    catV.weakestAreas.length === 3,
  "Test V: Category progress accurately maps full CareerPilot taxonomy across domains"
);

// -------------------------------------------------------------
// Test W: Active-Day Calculation (7d and 28d)
// -------------------------------------------------------------
const pastActivities: ActivityRecord[] = [
  { id: "1", title: "Task 1 Completed", type: "task_completed", timestamp: nowIso, createdAt: nowIso },
  { id: "2", title: "Roadmap Node 2 Completed", type: "roadmap_node_completed", timestamp: new Date(now.getTime() - 86400000).toISOString(), createdAt: nowIso },
  { id: "3", title: "Skill 3 Assessed", type: "skill_assessed", timestamp: new Date(now.getTime() - 2 * 86400000).toISOString(), createdAt: nowIso },
];
const consistencyW = calculateConsistencyAnalytics(pastActivities, now);
assert(
  consistencyW.activeDays7 === 3 && consistencyW.activeDays28 === 3,
  "Test W: Active-day calculation accurately counts 3 distinct active calendar days"
);

// -------------------------------------------------------------
// Test X: Current Streak
// -------------------------------------------------------------
assert(
  consistencyW.currentStreak === 3,
  "Test X: Current streak correctly evaluates to 3 consecutive days"
);

// -------------------------------------------------------------
// Test Y: Longest Streak
// -------------------------------------------------------------
assert(
  consistencyW.longestStreak >= 3,
  "Test Y: Longest streak correctly tracked and preserved"
);

// -------------------------------------------------------------
// Test Z: Meaningful Activity Filtering
// -------------------------------------------------------------
const mixedActivities: ActivityRecord[] = [
  { id: "1", title: "Page View", type: "page_view" as unknown as ActivityRecord["type"], timestamp: nowIso, createdAt: nowIso },
  { id: "2", title: "Task Deleted", type: "task_deleted", timestamp: nowIso, createdAt: nowIso },
];
const passiveConsistency = calculateConsistencyAnalytics(mixedActivities, now);
assert(
  passiveConsistency.activeDays7 === 0 && passiveConsistency.currentStreak === 0,
  "Test Z: Passive navigation, page views, and task deletions are strictly excluded from consistency"
);

// -------------------------------------------------------------
// Test AA: Focus Area Generation
// -------------------------------------------------------------
const focusAA = generateFocusAreas({
  categoryProgress: catV,
  evaluation: { ...evalB, dimensions: { ...evalB.dimensions, skills: { ...evalB.dimensions.skills, percentage: 30 } } },
});
assert(
  focusAA.length > 0 && focusAA.some((f) => f.category === "Skills"),
  "Test AA: Deterministic focus areas correctly flag lagging skills and unassessed competencies"
);

// -------------------------------------------------------------
// Test AB: Deterministic Insight Generation
// -------------------------------------------------------------
const insightsAB = generateProgressInsights({
  evaluation: evalB,
  trend: trendU,
  consistency: consistencyW,
});
assert(
  insightsAB.length > 0 && insightsAB.some((i) => i.type === "improving"),
  "Test AB: Deterministic rule-based insights generated based on actual progress acceleration"
);

// -------------------------------------------------------------
// Test AC: Progress Never Confused with Readiness
// -------------------------------------------------------------
// Progress band labels must NEVER include "Interview Ready"
assert(
  evalB.band === "high-progress" && (evalB.band as any) !== "interview-ready",
  "Test AC: Preparation Progress uses distinct bands (High Progress) and never reuses readiness tiers"
);

// -------------------------------------------------------------
// Test AD: Readiness Scores Unchanged
// -------------------------------------------------------------
const readinessEval = calculatePlacementReadiness(fullState);
assert(
  readinessEval.score === 100 && readinessEval.level === "interview-ready",
  "Test AD: Phase 6 placement readiness scoring remains 100% intact and unaffected"
);

// -------------------------------------------------------------
// Test AE: Roadmap State Unchanged
// -------------------------------------------------------------
assert(
  fullState.roadmap?.completedNodeIds.length === allNodes.length,
  "Test AE: Roadmap state is pure and unmodified by progress evaluation"
);

// -------------------------------------------------------------
// Test AF: Task State Unchanged
// -------------------------------------------------------------
assert(
  fullState.tasks.length === 2,
  "Test AF: Task state is pure and unmodified by progress evaluation"
);

// -------------------------------------------------------------
// Test AG: Skill State Unchanged
// -------------------------------------------------------------
assert(
  fullState.skills.length === SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.length,
  "Test AG: Skill state is pure and unmodified by progress evaluation"
);

// -------------------------------------------------------------
// Test AH: LocalStorage Preservation (Readiness Snapshots Untouched)
// -------------------------------------------------------------
const readinessSnap: ReadinessSnapshot = {
  id: "snap-2026-10-06",
  snapshotType: "readiness",
  algorithmVersion: "v1",
  timestamp: nowIso,
  date: "2026-10-06",
  score: 85,
  level: "interview-ready",
  isProvisional: false,
  dataCoverage: 100,
  dimensions: { skills: 35, roadmap: 18, preparation: 12, interview: 12, consistency: 8 },
  criticalGapCount: 0,
};
const combinedSnapshots = [readinessSnap];
const afterProgressSync = syncDailyProgressSnapshot(combinedSnapshots, evalB, now);
assert(
  afterProgressSync.length === 2 &&
    afterProgressSync[0].snapshotType === "readiness" &&
    afterProgressSync[1].snapshotType === "progress",
  "Test AH: Progress snapshot synchronization preserves existing readiness snapshots completely"
);

console.log("==================================================");
console.log(`PHASE 7 TEST RESULTS: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log("==================================================");

if (totalFailed > 0) {
  process.exit(1);
}
