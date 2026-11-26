import {
  calculatePreparationProgress,
  calculateTaskCompletion,
  calculateCategoryProgress,
  calculateProgressTrend,
  getProgressBand,
  getProgressBandLabel,
  syncDailyProgressSnapshot,
} from "../lib/progress";
import {
  calculatePlacementReadiness,
  syncDailyReadinessSnapshot,
} from "../lib/readiness";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "../data/roadmap-templates";
import { SOFTWARE_ENGINEER_SKILLS } from "../data/skill-templates";
import {
  CareerPilotState,
  PreparationTask,
  ProgressSnapshot,
  ReadinessSnapshot,
  StudentRoadmapState,
  StudentProfile,
  CareerGoal,
} from "../types";

let passed = 0;
let failed = 0;

function assert(condition: boolean, msg: string) {
  if (condition) {
    passed++;
    console.log(`  PASS: ${msg}`);
  } else {
    failed++;
    console.error(`  FAIL: ${msg}`);
  }
}

function assertClose(actual: number, expected: number, msg: string, eps = 0.05) {
  const diff = Math.abs(actual - expected);
  if (diff <= eps) {
    passed++;
    console.log(`  PASS: ${msg} (got ${actual}, expected ~${expected})`);
  } else {
    failed++;
    console.error(`  FAIL: ${msg} (got ${actual}, expected ~${expected})`);
  }
}

console.log("\n=======================================================");
console.log("PHASE 7.1 HARDENING — CAREERPILOT PROGRESS INTELLIGENCE");
console.log("=======================================================\n");

// ===========================================================================
// SECTION 1: ACTIVE TASK DEFINITION
// ===========================================================================
console.log("--- 1. ACTIVE TASK DEFINITION ---");

// A. 10 active tasks, 5 completed -> 50%
const tasks10: PreparationTask[] = Array.from({ length: 10 }, (_, i) => ({
  id: `task-${i + 1}`,
  title: `Task ${i + 1}`,
  category: "DSA",
  status: i < 5 ? "completed" : "pending",
  priority: "MEDIUM",
  estimatedMinutes: 45,
  createdAt: new Date().toISOString(),
}));

const resA = calculateTaskCompletion(tasks10);
assert(resA.isAvailable === true, "1A: Tasks dimension is available");
assert(resA.completedCount === 5, "1A: Completed count is 5");
assert(resA.totalCount === 10, "1A: Total count is 10");
assertClose(resA.percentage, 50, "1A: Percentage is 50%");
assertClose(resA.score, 15, "1A: Score is 15/30 (30 * 0.5)");

// B. Delete 5 completed tasks -> 5 pending tasks remain
const tasksOnlyPending = tasks10.filter((t) => t.status !== "completed");
const resB = calculateTaskCompletion(tasksOnlyPending);
assert(resB.isAvailable === true, "1B: Tasks dimension is available");
assert(resB.completedCount === 0, "1B: Completed count is 0");
assert(resB.totalCount === 5, "1B: Total count is 5");
assertClose(resB.percentage, 0, "1B: Percentage is 0%");
assertClose(resB.score, 0, "1B: Score is 0");

// C. Delete 5 pending tasks -> 5 completed tasks remain
const tasksOnlyCompleted = tasks10.filter((t) => t.status === "completed");
const resC = calculateTaskCompletion(tasksOnlyCompleted);
assert(resC.isAvailable === true, "1C: Tasks dimension is available");
assert(resC.completedCount === 5, "1C: Completed count is 5");
assert(resC.totalCount === 5, "1C: Total count is 5");
assertClose(resC.percentage, 100, "1C: Percentage is 100%");
assertClose(resC.score, 30, "1C: Score is 30/30");

// D. Delete all tasks -> 0 tasks remain
const resD = calculateTaskCompletion([]);
assert(resD.isAvailable === false, "1D: Tasks dimension is unavailable when 0 tasks");
assert(resD.completedCount === 0, "1D: Completed count is 0");
assert(resD.totalCount === 0, "1D: Total count is 0");
assert(resD.percentage === 0, "1D: Percentage is 0 (not NaN)");
assert(resD.score === 0, "1D: Score is 0 (not NaN)");
assert(!Number.isNaN(resD.percentage) && !Number.isNaN(resD.score), "1D: Zero NaN or Infinity");

// E. Reopen completed task -> completed count decreases correctly
const tasksReopened = tasks10.map((t, i) => (i === 0 ? { ...t, status: "pending" as const } : t));
const resE = calculateTaskCompletion(tasksReopened);
assert(resE.completedCount === 4, "1E: Completed count decreases from 5 to 4");
assert(resE.totalCount === 10, "1E: Total count remains 10");
assertClose(resE.percentage, 40, "1E: Percentage is 40%");
assertClose(resE.score, 12, "1E: Score is 12/30");

// F. Complete pending task -> completed count increases correctly
const tasksMoreCompleted = tasks10.map((t, i) => (i === 5 ? { ...t, status: "completed" as const } : t));
const resF = calculateTaskCompletion(tasksMoreCompleted);
assert(resF.completedCount === 6, "1F: Completed count increases from 5 to 6");
assert(resF.totalCount === 10, "1F: Total count remains 10");
assertClose(resF.percentage, 60, "1F: Percentage is 60%");
assertClose(resF.score, 18, "1F: Score is 18/30");

// ===========================================================================
// SECTION 2: CATEGORY PROGRESS SEMANTICS
// ===========================================================================
console.log("\n--- 2. CATEGORY PROGRESS SEMANTICS ---");

const mockState: CareerPilotState = {
  version: 1,
  profile: {
    id: "stu-1",
    fullName: "Alex",
    email: "alex@apex.edu",
    college: "Apex",
    degree: "B.Tech",
    department: "CSE",
    academicYear: "Final Year",
    graduationYear: "2026",
    targetCareerPath: "tech",
    targetRole: "Software Development Engineer (SDE)",
  },
  careerGoal: {
    roleId: "sde",
    roleName: "Software Development Engineer (SDE)",
  },
  roadmap: {
    templateId: "software-engineer",
    roleId: "sde",
    completedNodeIds: ["se-found-prog", "se-found-vars", "se-dsa-arr"],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  },
  tasks: [
    { id: "t1", title: "DSA Task 1", category: "DSA", status: "completed", priority: "HIGH", estimatedMinutes: 60, createdAt: new Date().toISOString() },
    { id: "t2", title: "DSA Task 2", category: "DSA", status: "pending", priority: "MEDIUM", estimatedMinutes: 45, createdAt: new Date().toISOString() },
    { id: "t3", title: "Web Task 1", category: "Development", status: "completed", priority: "LOW", estimatedMinutes: 30, createdAt: new Date().toISOString() },
  ],
  skills: [
    { id: "skill-prog-fund", skillId: "skill-prog-fund", name: "Programming Fundamentals", category: "Programming", level: 3, isSelfAssessed: true, assessedAt: new Date().toISOString() },
    { id: "skill-dsa-core", skillId: "skill-dsa-core", name: "Core Data Structures", category: "DSA", level: 4, isSelfAssessed: true, assessedAt: new Date().toISOString() },
  ],
  activityHistory: [],
  progressSnapshots: [],
  achievements: [],
  preferences: { theme: "light", emailReminders: false, weeklyDigest: true },
  updatedAt: new Date().toISOString(),
};

const categoryRes = calculateCategoryProgress(mockState);
assert(Array.isArray(categoryRes.categories), "2: categories is an array");
assert(categoryRes.categories.length > 0, "2: contains taxonomy categories");

let hasNaN = false;
let hasOutOfBounds = false;
for (const c of categoryRes.categories) {
  if (
    Number.isNaN(c.overallCategoryPercentage) ||
    Number.isNaN(c.roadmapPercentage) ||
    Number.isNaN(c.taskPercentage) ||
    Number.isNaN(c.skillAssessmentPercentage)
  ) {
    hasNaN = true;
  }
  if (
    c.overallCategoryPercentage < 0 || c.overallCategoryPercentage > 100 ||
    c.roadmapPercentage < 0 || c.roadmapPercentage > 100 ||
    c.taskPercentage < 0 || c.taskPercentage > 100 ||
    c.skillAssessmentPercentage < 0 || c.skillAssessmentPercentage > 100
  ) {
    hasOutOfBounds = true;
  }
}
assert(!hasNaN, "2: No NaN in any category percentage");
assert(!hasOutOfBounds, "2: All category percentages bounded in [0, 100]");

// Check DSA category transparent combination
const dsaCategory = categoryRes.categories.find((c) => c.category === "DSA");
assert(Boolean(dsaCategory), "2: DSA category found in taxonomy");
if (dsaCategory) {
  assert(dsaCategory.tasksTotal === 2, "2: DSA tasksTotal is 2");
  assert(dsaCategory.tasksCompleted === 1, "2: DSA tasksCompleted is 1");
  assertClose(dsaCategory.taskPercentage, 50, "2: DSA taskPercentage is 50%");
  assert(dsaCategory.skillsAssessed >= 1, "2: DSA skillsAssessed >= 1");
}

// Ensure state was not mutated by category calculation
assert(mockState.tasks.length === 3, "2: State tasks array untouched");
assert(mockState.skills.length === 2, "2: State skills array untouched");

// ===========================================================================
// SECTION 3 & 4: SNAPSHOT BACKWARD COMPATIBILITY & SEPARATION
// ===========================================================================
console.log("\n--- 3 & 4. SNAPSHOT COMPATIBILITY & SEPARATION ---");

// Old Phase 6 readiness snapshot (legacy: no snapshotType property)
const oldReadinessSnapshot: any = {
  id: "snap-readiness-2026-10-01",
  date: "2026-10-01",
  timestamp: "2026-10-01T10:00:00.000Z",
  score: 68,
  tier: "tier-3-stage-ready",
  tierLabel: "Stage Ready",
  tierDescription: "Strong foundation",
  isProvisional: false,
  dataCoverage: 100,
  dimensions: {
    skills: 32,
    roadmap: 14,
    preparation: 12,
    interview: 10,
    consistency: 8,
  },
  criticalGapsCount: 0,
  interviewReady: false,
  algorithmVersion: "v1",
};

// Initial state with only the old readiness snapshot
const initialSnapshots = [oldReadinessSnapshot];

// Simulate saving today's progress snapshot
const today = new Date("2026-10-08T12:00:00.000Z");
const evalToday = calculatePreparationProgress(mockState, today);
const updatedWithProgress = syncDailyProgressSnapshot(initialSnapshots, evalToday, today);

assert(updatedWithProgress.length === 2, "3: Both readiness and progress snapshots coexist (length 2)");

// Verify old readiness snapshot untouched
const preservedReadiness = updatedWithProgress.find((s) => s.id === "snap-readiness-2026-10-01");
assert(Boolean(preservedReadiness), "3: Old readiness snapshot preserved");
assert(preservedReadiness.score === 68, "3: Old readiness score unchanged (68)");
assert(preservedReadiness.algorithmVersion === "v1", "3: Old readiness algorithmVersion is v1");

// Verify new progress snapshot
const newProgressSnap = updatedWithProgress.find((s) => s.snapshotType === "progress");
assert(Boolean(newProgressSnap), "3: Progress snapshot has snapshotType === 'progress'");
assert(newProgressSnap.date === "2026-10-08", "3: Progress snapshot date is today");
assert(newProgressSnap.algorithmVersion === "v1", "3: Progress snapshot algorithmVersion is v1");

// Test separation:
// Progress filter should ONLY return snapshotType === "progress"
const progressOnly = updatedWithProgress.filter((s: any) => s.snapshotType === "progress");
assert(progressOnly.length === 1, "4: Progress snapshots list contains only progress snapshot");
assert(progressOnly[0].id.includes("progress"), "4: Progress snapshot ID matches progress");

// Readiness filter should ONLY return readiness (legacy without snapshotType or snapshotType === "readiness")
const readinessOnly = updatedWithProgress.filter(
  (s: any) => !s.snapshotType || s.snapshotType === "readiness"
);
assert(readinessOnly.length === 1, "4: Readiness snapshots list contains only readiness snapshot");
assert(readinessOnly[0].id === "snap-readiness-2026-10-01", "4: Readiness snapshot matches old readiness");

// Test idempotency: syncing progress snapshot again today does NOT create a duplicate
const reUpdatedProgress = syncDailyProgressSnapshot(updatedWithProgress, evalToday, today);
assert(reUpdatedProgress.length === 2, "3/4: Same-day progress sync is idempotent (no duplicate)");

// Now add today's readiness snapshot via syncDailyReadinessSnapshot
const readinessEvalMock: any = {
  score: 72,
  tier: "tier-3-stage-ready",
  tierLabel: "Stage Ready",
  tierDescription: "Desc",
  isProvisional: false,
  hasNumericScore: true,
  dataCoverage: 100,
  dimensions: {
    skills: { score: 34, isAvailable: true },
    roadmap: { score: 15, isAvailable: true },
    preparation: { score: 12, isAvailable: true },
    interview: { score: 11, isAvailable: true },
    consistency: { score: 8, isAvailable: true },
  },
  criticalGapsCount: 0,
  interviewReady: false,
  missingDimensions: [],
};
const updatedWithBothToday = syncDailyReadinessSnapshot(reUpdatedProgress, readinessEvalMock, today);
assert(updatedWithBothToday.length === 3, "3/4: Three total snapshots: 1 old readiness, 1 today progress, 1 today readiness");

const progressOnlyFrom3 = updatedWithBothToday.filter((s: any) => s.snapshotType === "progress");
const readinessOnlyFrom3 = updatedWithBothToday.filter(
  (s: any) => !s.snapshotType || s.snapshotType === "readiness"
);
assert(progressOnlyFrom3.length === 1, "4: Progress trend contains exactly 1 progress snapshot");
assert(readinessOnlyFrom3.length === 2, "4: Readiness trend contains exactly 2 readiness snapshots");

// ===========================================================================
// SECTION 5: PROGRESS / READINESS SEMANTIC INDEPENDENCE
// ===========================================================================
console.log("\n--- 5. PROGRESS / READINESS INDEPENDENCE ---");

// Case 1: High Preparation Progress (>= 70), Low Readiness (< 50)
// High task completion (10 completed), 50% roadmap completion, 100% skill assessment coverage,
// but skills are Level 1 (competency low, critical gaps), interview tasks pending (0 completed), 0 consistency.
const allSdeNodeIds = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.flatMap((s) => s.nodes.map((n) => n.id));
const allSdeSkillsLevel1 = SOFTWARE_ENGINEER_SKILLS.map((sk) => ({
  id: sk.id,
  skillId: sk.id,
  name: sk.name,
  category: sk.category,
  currentLevel: 1 as any,
  level: 1,
  isSelfAssessed: true,
  lastAssessedAt: new Date().toISOString(),
  assessedAt: new Date().toISOString(),
}));

const highPrepLowReadState: CareerPilotState = {
  ...mockState,
  roadmap: {
    templateId: "software-engineer",
    roleId: "sde",
    completedNodeIds: allSdeNodeIds.slice(0, 21), // 50% roadmap (21/42) -> 25 / 50 pts
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  },
  tasks: [
    // 10 completed general tasks
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `t-dsa-${i}`,
      title: `DSA Task ${i}`,
      category: "DSA",
      status: "completed" as const,
      priority: "HIGH" as const,
      estimatedMinutes: 60,
      createdAt: new Date().toISOString(),
    })),
    // 2 pending interview tasks (so interview dimension is available, 0% completed)
    {
      id: "t-interview-1",
      title: "Interview Task 1",
      category: "interview",
      status: "pending" as const,
      priority: "HIGH" as const,
      estimatedMinutes: 60,
      createdAt: new Date().toISOString(),
    },
    {
      id: "t-interview-2",
      title: "Interview Task 2",
      category: "interview",
      status: "pending" as const,
      priority: "HIGH" as const,
      estimatedMinutes: 60,
      createdAt: new Date().toISOString(),
    },
  ],
  skills: allSdeSkillsLevel1, // all 30 skills assessed at level 1 (coverage 100%, but competency low)
  activityHistory: [
    {
      id: "act-old",
      type: "task_completed",
      title: "Old task",
      createdAt: new Date(Date.now() - 40 * 86400000).toISOString(),
    },
  ],
};

const progressCase1 = calculatePreparationProgress(highPrepLowReadState);
const readinessCase1 = calculatePlacementReadiness(highPrepLowReadState);

console.log(`  Case 1 -> Preparation Progress: ${progressCase1.score}, Readiness: ${readinessCase1.score}`);
assert(progressCase1.score >= 70, "5: High Preparation Progress (>= 70)");
assert(readinessCase1.score < 50, "5: Low Readiness (< 50)");
assert(progressCase1.score !== readinessCase1.score, "5: Case 1 metrics are completely independent");

// Case 2: Moderate Preparation Progress, Higher Readiness
// Few roadmap nodes, few tasks, but skills are mastered (Level 4-5) with 0 gaps
const modPrepHighReadState: CareerPilotState = {
  ...mockState,
  roadmap: {
    templateId: "software-engineer",
    roleId: "sde",
    completedNodeIds: ["se-found-prog"],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  },
  tasks: [
    { id: "t-1", title: "Task 1", category: "DSA", status: "completed", priority: "HIGH", estimatedMinutes: 60, createdAt: new Date().toISOString() },
    { id: "t-2", title: "Task 2", category: "DSA", status: "pending", priority: "HIGH", estimatedMinutes: 60, createdAt: new Date().toISOString() },
  ],
  skills: [
    { id: "se-lang-cpp", skillId: "se-lang-cpp", name: "C++", category: "Programming", level: 5, isSelfAssessed: true, assessedAt: new Date().toISOString() },
    { id: "se-dsa-arr", skillId: "se-dsa-arr", name: "Arrays", category: "DSA", level: 5, isSelfAssessed: true, assessedAt: new Date().toISOString() },
    { id: "se-cs-db", skillId: "se-cs-db", name: "DBMS", category: "Core CS", level: 4, isSelfAssessed: true, assessedAt: new Date().toISOString() },
  ],
};

const progressCase2 = calculatePreparationProgress(modPrepHighReadState);
const readinessCase2 = calculatePlacementReadiness(modPrepHighReadState);

console.log(`  Case 2 -> Preparation Progress: ${progressCase2.score}, Readiness: ${readinessCase2.score}`);
assert(progressCase2.score < 50, "5: Moderate Preparation Progress (< 50)");
assert(readinessCase2.score > progressCase2.score, "5: Readiness is higher than Preparation Progress");
assert(progressCase2.band !== readinessCase2.tier as any, "5: Progress band and Readiness tier are distinct");

// ===========================================================================
// SECTION 6: PROGRESS BAND REGRESSION & BOUNDARIES
// ===========================================================================
console.log("\n--- 6. PROGRESS BAND BOUNDARIES ---");

const boundaries = [
  { score: 0, expected: "getting-started", label: "Getting Started" },
  { score: 24, expected: "getting-started", label: "Getting Started" },
  { score: 25, expected: "building-momentum", label: "Building Momentum" },
  { score: 49, expected: "building-momentum", label: "Building Momentum" },
  { score: 50, expected: "strong-progress", label: "Strong Progress" },
  { score: 74, expected: "strong-progress", label: "Strong Progress" },
  { score: 75, expected: "high-progress", label: "High Progress" },
  { score: 100, expected: "high-progress", label: "High Progress" },
];

for (const b of boundaries) {
  const actualBand = getProgressBand(b.score);
  const actualLabel = getProgressBandLabel(actualBand);
  assert(
    actualBand === b.expected && actualLabel === b.label,
    `6: Boundary score ${b.score} maps to ${b.label} (${b.expected})`
  );
}

// ===========================================================================
// SECTION 7: TREND REGRESSION
// ===========================================================================
console.log("\n--- 7. TREND REGRESSION ---");

const dummyProgressSnaps: ProgressSnapshot[] = [
  {
    id: "p-1",
    snapshotType: "progress",
    algorithmVersion: "v1",
    date: "2026-10-01",
    timestamp: "2026-10-01T10:00:00.000Z",
    score: 40,
    components: { roadmap: 20, tasks: 15, skillAssessmentCoverage: 5 },
    dataCoverage: 100,
  },
  {
    id: "p-2",
    snapshotType: "progress",
    algorithmVersion: "v1",
    date: "2026-10-05",
    timestamp: "2026-10-05T10:00:00.000Z",
    score: 55,
    components: { roadmap: 30, tasks: 20, skillAssessmentCoverage: 5 },
    dataCoverage: 100,
  },
];

// Increasing trend
const trendInc = calculateProgressTrend(dummyProgressSnaps, 65, 7, new Date("2026-10-08T12:00:00.000Z"));
assert(trendInc.direction === "improving", "7: Trend is improving (55 -> 65)");
assert(trendInc.change > 0, "7: Change is positive (+10)");

// Stable trend
const trendStable = calculateProgressTrend(dummyProgressSnaps, 55, 7, new Date("2026-10-08T12:00:00.000Z"));
assert(trendStable.direction === "stable", "7: Trend is stable (55 -> 55)");
assert(trendStable.change === 0, "7: Change is zero");

// Declining trend
const trendDec = calculateProgressTrend(dummyProgressSnaps, 40, 7, new Date("2026-10-08T12:00:00.000Z"));
assert(trendDec.direction === "declining", "7: Trend is declining (55 -> 40)");
assert(trendDec.change < 0, "7: Change is negative (-15)");

// Single snapshot
const trendSingle = calculateProgressTrend([dummyProgressSnaps[0]], 50, "all");
assert(trendSingle.snapshots.length === 1, "7: Single snapshot handled cleanly");
assert(trendSingle.previousProgress === 40, "7: Previous progress is 40");
assert(trendSingle.change === 10, "7: Change is +10");

// Zero snapshots
const trendEmpty = calculateProgressTrend([], 50, "all");
assert(trendEmpty.snapshots.length === 0, "7: Zero snapshots handled cleanly");
assert(trendEmpty.previousProgress === null, "7: Previous progress is null");
assert(trendEmpty.change === 0, "7: Change is 0");
assert(trendEmpty.direction === "stable", "7: Direction defaults to stable");

// Mixture of readiness and progress snapshots passed: readiness ignored!
const mixedSnaps: any[] = [...dummyProgressSnaps, oldReadinessSnapshot];
const trendMixed = calculateProgressTrend(mixedSnaps, 60, "all");
assert(trendMixed.snapshots.length === 2, "7: Only progress snapshots used in trend (readiness excluded)");
assert(trendMixed.snapshots.every((s) => s.snapshotType === "progress"), "7: All trend snapshots have snapshotType === 'progress'");

// ===========================================================================
// SECTION 8: CATEGORY REGRESSION (EMPTY CATEGORY, ZERO DATA)
// ===========================================================================
console.log("\n--- 8. CATEGORY REGRESSION ---");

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
  updatedAt: new Date().toISOString(),
};

const emptyCatRes = calculateCategoryProgress(emptyState);
assert(Array.isArray(emptyCatRes.categories), "8: Empty state produces categories array");
assert(emptyCatRes.categories.length === 8, "8: Exactly 8 taxonomy categories produced");
assert(
  emptyCatRes.categories.every((c) => c.overallCategoryPercentage === 0 && !Number.isNaN(c.overallCategoryPercentage)),
  "8: All categories have 0% without NaN"
);

// SUMMARY
console.log("\n=======================================================");
console.log(`PHASE 7.1 UNIT TESTS COMPLETE: ${passed} PASSED, ${failed} FAILED`);
console.log("=======================================================\n");

if (failed > 0) {
  process.exit(1);
}
