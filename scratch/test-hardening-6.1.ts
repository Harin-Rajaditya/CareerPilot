import {
  calculatePreparationExecution,
  calculateInterviewApplication,
  calculatePlacementReadiness,
  generateReadinessRecommendations,
  resolveRecommendedRoadmapNode,
  validateRecommendationTargets,
  syncDailyReadinessSnapshot,
  calculateSkillCompetency,
  calculateProvisionalScore,
  evaluateInterviewReadyGate,
} from "../lib/readiness";
import { getSkillTemplate } from "../lib/skills";
import {
  CareerPilotState,
  PreparationTask,
  StudentRoadmapState,
  RoadmapTemplate,
  ReadinessSnapshot,
} from "../types";
import {
  SOFTWARE_ENGINEER_ROADMAP_TEMPLATE,
} from "../data/roadmap-templates";
import {
  SOFTWARE_ENGINEER_SKILL_TEMPLATE,
} from "../data/skill-templates";

console.log("==================================================");
console.log("CAREERPILOT PHASE 6.1 — MATHEMATICAL HARDENING SUITE");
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

const nowIso = new Date().toISOString();

// ===========================================================================
// SECTION 1: MISSING-DIMENSION SCORE MATHEMATICS
// ===========================================================================
console.log("\n--- 1. Testing Missing-Dimension Provisional Mathematics ---");

// Helper to create fully equipped state for testing
function createBaseStudentState(): CareerPilotState {
  const allNodes = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.flatMap((s) => s.nodes.map((n) => n.id));
  return {
    version: 1,
    profile: {
      fullName: "Hardened Candidate",
      email: "candidate@test.com",
      college: "Apex",
      degree: "B.Tech",
      branch: "CSE",
      graduationYear: 2026,
      targetRole: "Software Development Engineer (SDE)",
      careerPath: "tech",
      placementTimeline: "2026-06",
      dailyTargetHours: 3,
      weeklyTargetHours: 20,
      preparationStage: "Active",
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    skills: SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s) => ({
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
        title: "DSA Task",
        category: "DSA",
        priority: "high",
        status: "completed",
        createdAt: nowIso,
        dueDate: nowIso,
        completedAt: nowIso,
      },
      {
        id: "t-p1",
        title: "Interview Prep",
        category: "Interview",
        priority: "high",
        status: "completed",
        createdAt: nowIso,
        dueDate: nowIso,
        completedAt: nowIso,
      },
    ],
    activityHistory: [
      { id: "a-1", type: "task_completed", timestamp: nowIso, title: "Done", createdAt: nowIso },
    ],
    progressSnapshots: [],
    achievements: [],
    preferences: { theme: "light", emailReminders: false, weeklyDigest: true },
    updatedAt: nowIso,
  };
}

// 1.1 Exactly one missing dimension (Tasks unavailable -> coverage 85%)
const stateNoTasks: CareerPilotState = {
  ...createBaseStudentState(),
  tasks: [], // Preparation tasks unavailable
};
const evalNoTasks = calculatePlacementReadiness(stateNoTasks);
// With all skills (40), roadmap (20), interview (15), consistency (7-day default ~8.5)
// Available dimensions = 40 + 20 + 15 + 10 = 85.
// Score must NOT penalize tasks as 0: score = earned / 85 * 100
assert(
  evalNoTasks.dataCoverage === 85 &&
    evalNoTasks.isProvisional === true &&
    evalNoTasks.score > 80 &&
    evalNoTasks.level === "advanced", // Held at advanced because coverage < 100%
  "1.1 Exactly one missing dimension calculates normalized score (not penalized as 0)"
);

// 1.2 Multiple missing dimensions (Tasks unavailable + Consistency unavailable -> coverage 75%)
const stateMultipleMissing: CareerPilotState = {
  ...createBaseStudentState(),
  tasks: [],
  activityHistory: [],
};
const evalMultiMissing = calculatePlacementReadiness(stateMultipleMissing);
assert(
  evalMultiMissing.dataCoverage === 75 &&
    evalMultiMissing.isProvisional === true &&
    evalMultiMissing.hasNumericScore === true &&
    evalMultiMissing.score > 0 &&
    evalMultiMissing.score <= 100 &&
    evalMultiMissing.dimensions.preparation.isAvailable === false &&
    evalMultiMissing.dimensions.consistency.isAvailable === false,
  "1.2 Multiple missing dimensions calculate normalized score over available maximum (75 pts)"
);

// 1.3 Verification of prompt's exact formula example:
// Skills 34/40, Roadmap 17/20, Interview 11/15, Consistency 8/10, Tasks unavailable
// availableMax = 40 + 20 + 15 + 10 = 85
// availableEarned = 34 + 17 + 11 + 8 = 70
// provisionalScore = 70 / 85 * 100 = 82.3529...
const expectedProvisional = (70 / 85) * 100; // ~82.35
const calculatedFromHelper = calculateProvisionalScore(70, 85);
assert(
  Math.abs(expectedProvisional - 82.35) < 0.01 &&
    Math.abs(calculatedFromHelper - 82.35) < 0.01,
  "1.3 Formula check: 70/85 * 100 = 82.3529... exactly matches prompt example and helper"
);

// 1.4 Coverage 59% (Synthetic/Rule check: Coverage < 60% withholds numeric score)
const gate59 = evaluateInterviewReadyGate({
  overallScore: 90,
  criticalSkillGapCount: 0,
  interviewScore: 12,
  stage6Completion: 0.8,
  dataCoverage: 59,
});
assert(
  gate59.isEligible === false &&
    gate59.conditions.find((c) => c.id === "data-coverage")?.passed === false,
  "1.4 Coverage 59% fails interview ready gate (cannot become Interview Ready)"
);
// Also state with only skills (coverage 40% < 60%)
const stateOnlySkills: CareerPilotState = {
  ...createBaseStudentState(),
  skills: SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills
    .filter((s) => s.category !== "Placement")
    .map((s) => ({
      skillId: s.id,
      currentLevel: s.requiredLevel,
      isSelfAssessed: true,
      lastAssessedAt: nowIso,
    })),
  roadmap: null,
  tasks: [],
  activityHistory: [],
};
const evalUnder60 = calculatePlacementReadiness(stateOnlySkills);
assert(
  evalUnder60.dataCoverage === 40 &&
    evalUnder60.hasNumericScore === false &&
    evalUnder60.displayScore === 0,
  "1.4b Coverage < 60% withholds numeric readiness score (displayScore = 0)"
);

// 1.5 Coverage exactly 60% boundary (Skills 40 + Roadmap 20 = 60%)
const state60Coverage: CareerPilotState = {
  ...createBaseStudentState(),
  skills: SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills
    .filter((s) => s.category !== "Placement")
    .map((s) => ({
      skillId: s.id,
      currentLevel: s.requiredLevel,
      isSelfAssessed: true,
      lastAssessedAt: nowIso,
    })),
  tasks: [],
  activityHistory: [],
};
const eval60 = calculatePlacementReadiness(state60Coverage);
assert(
  eval60.dataCoverage === 60 &&
    eval60.hasNumericScore === true &&
    eval60.isProvisional === true &&
    eval60.score > 0 &&
    eval60.score <= 100 &&
    eval60.level !== "interview-ready", // Cannot become Interview Ready
  "1.5 Coverage exactly 60% allows provisional numeric score but blocks Interview Ready"
);

// 1.6 Coverage 80% (Provisional numeric allowed, cannot become Interview Ready)
const gate80 = evaluateInterviewReadyGate({
  overallScore: 92,
  criticalSkillGapCount: 0,
  interviewScore: 14,
  stage6Completion: 1.0,
  dataCoverage: 80,
});
assert(
  gate80.isEligible === false &&
    gate80.conditions.find((c) => c.id === "data-coverage")?.passed === false,
  "1.6 Coverage 80% allows numeric provisional score but blocks Interview Ready gate"
);

// 1.7 Coverage 99% (Provisional numeric allowed, cannot become Interview Ready)
const gate99 = evaluateInterviewReadyGate({
  overallScore: 98,
  criticalSkillGapCount: 0,
  interviewScore: 15,
  stage6Completion: 1.0,
  dataCoverage: 99,
});
assert(
  gate99.isEligible === false &&
    gate99.conditions.find((c) => c.id === "data-coverage")?.passed === false,
  "1.7 Coverage 99% strictly blocks Interview Ready gate (requires non-provisional 100%)"
);

// 1.8 Coverage 100%: Canonical full assessment
const stateFull = createBaseStudentState();
const evalFull = calculatePlacementReadiness(stateFull);
assert(
  evalFull.dataCoverage === 100 &&
    evalFull.isProvisional === false &&
    evalFull.hasNumericScore === true &&
    evalFull.score > 0 &&
    evalFull.score <= 100,
  "1.8 Coverage 100% enables full assessment without provisional label"
);

// 1.9 Verify score bounds [0, 100] across edge values
const scoreLow = calculateProvisionalScore(0, 85);
const scoreHigh = calculateProvisionalScore(85, 85);
const scoreOverflow = calculateProvisionalScore(120, 85);
assert(
  scoreLow === 0 && scoreHigh === 100 && scoreOverflow === 100,
  "1.9 Provisional score strictly clamped to [0, 100] interval"
);

// ===========================================================================
// SECTION 2: ON-TIME RATIO EDGE CASES
// ===========================================================================
console.log("\n--- 2. Testing Preparation Execution On-Time Ratio Edge Cases ---");

// 2.1 10/10 tasks completed, ZERO completed tasks have due dates
// executionRatio = completionRatio = 1.0 -> Score = 15
const tenTasksNoDue: PreparationTask[] = Array.from({ length: 10 }, (_, i) => ({
  id: `task-nodue-${i}`,
  title: `Task without due date ${i}`,
  category: "DSA",
  priority: "medium",
  status: "completed",
  createdAt: nowIso,
  completedAt: nowIso,
}));
const prepTenNoDue = calculatePreparationExecution(tenTasksNoDue);
assert(
  prepTenNoDue.completionRatio === 1.0 &&
    prepTenNoDue.score === 15.0 &&
    !Number.isNaN(prepTenNoDue.score),
  "2.1 All tasks completed without due dates yields full 15 points (executionRatio = completionRatio)"
);

// 2.2 Mixed tasks: 2 due-dated (1 on time, 1 overdue), 2 without due dates
const mixedDueTasks: PreparationTask[] = [
  {
    id: "m-1",
    title: "On-time due",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso, // on time
  },
  {
    id: "m-2",
    title: "Late due",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    dueDate: new Date(Date.now() - 86400000).toISOString(),
    completedAt: nowIso, // overdue
  },
  {
    id: "m-3",
    title: "No due date 1",
    category: "DSA",
    priority: "low",
    status: "completed",
    createdAt: nowIso,
  },
  {
    id: "m-4",
    title: "No due date 2",
    category: "DSA",
    priority: "low",
    status: "completed",
    createdAt: nowIso,
  },
];
const prepMixed = calculatePreparationExecution(mixedDueTasks);
// completionRatio = 4/4 = 1.0. On-time ratio for due-dated completed = 1/2 = 0.5.
// executionRatio = 0.75 * 1.0 + 0.25 * 0.5 = 0.875. Score = 15 * 0.875 = 13.125 -> 13.13
assert(
  prepMixed.completionRatio === 1.0 &&
    prepMixed.onTimeRatio === 0.5 &&
    Math.abs(prepMixed.score - 13.13) < 0.05,
  "2.2 Mixed due/no-due tasks calculates onTimeRatio strictly on due-dated tasks (13.13 pts)"
);

// 2.3 Overdue tasks: 2 tasks with due dates, all overdue
const overdueTasks: PreparationTask[] = [
  {
    id: "od-1",
    title: "Overdue 1",
    category: "Programming",
    priority: "high",
    status: "completed",
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    dueDate: new Date(Date.now() - 2 * 86400000).toISOString(),
    completedAt: nowIso,
  },
  {
    id: "od-2",
    title: "Overdue 2",
    category: "Programming",
    priority: "high",
    status: "completed",
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    dueDate: new Date(Date.now() - 2 * 86400000).toISOString(),
    completedAt: nowIso,
  },
];
const prepOverdue = calculatePreparationExecution(overdueTasks);
// completionRatio = 1.0, onTimeRatio = 0.0 -> executionRatio = 0.75 * 1 + 0.25 * 0 = 0.75 -> score = 11.25
assert(
  prepOverdue.onTimeRatio === 0.0 && Math.abs(prepOverdue.score - 11.25) < 0.05,
  "2.3 100% completed but all overdue yields 11.25 points (0.75 completion weight)"
);

// 2.4 Zero tasks: handles safely without NaN or divide-by-zero
const prepZero = calculatePreparationExecution([]);
assert(
  prepZero.isAvailable === false &&
    prepZero.score === 0 &&
    !Number.isNaN(prepZero.score) &&
    Number.isFinite(prepZero.score),
  "2.4 Zero tasks returns safe unavailable result with 0 NaN / Infinity"
);

// ===========================================================================
// SECTION 3: FALLBACK / UNSUPPORTED ROLE READINESS
// ===========================================================================
console.log("\n--- 3. Testing Fallback / Unsupported Role Readiness ---");

const fallbackRoles = [
  { roleId: "ml-engineer", roleName: "Machine Learning Engineer" },
  { roleId: "cloud-engineer", roleName: "Cloud Engineer" },
  { roleId: "data-scientist", roleName: "Data Scientist" },
  { roleId: "frontend-developer", roleName: "Frontend Developer" },
  { roleId: "backend-developer", roleName: "Backend Developer" },
  { roleId: "full-stack-developer", roleName: "Full Stack Developer" },
];

for (const fb of fallbackRoles) {
  const fbState: CareerPilotState = {
    ...createBaseStudentState(),
    profile: {
      ...createBaseStudentState().profile!,
      targetRole: fb.roleName,
    },
    careerGoal: {
      roleId: fb.roleId,
      roleName: fb.roleName,
      careerPath: "tech",
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  };

  const initialProfileJson = JSON.stringify(fbState.profile);
  const initialCareerGoalJson = JSON.stringify(fbState.careerGoal);

  const template = getSkillTemplate(fb.roleId, fb.roleName);
  const evalFb = calculatePlacementReadiness(fbState);

  assert(
    Boolean(template.isFallback) === true && template.roleName === fb.roleName,
    `3.1 [${fb.roleName}] resolves to Fallback template with isFallback: true`
  );

  assert(
    !Number.isNaN(evalFb.score) &&
      Number.isFinite(evalFb.score) &&
      evalFb.score >= 0 &&
      evalFb.score <= 100,
    `3.2 [${fb.roleName}] evaluates valid numeric score within [0, 100] (${evalFb.score})`
  );

  assert(
    initialProfileJson === JSON.stringify(fbState.profile) &&
      initialCareerGoalJson === JSON.stringify(fbState.careerGoal),
    `3.3 [${fb.roleName}] pure evaluation does NOT mutate student profile or careerGoal`
  );
}

// ===========================================================================
// SECTION 4: ROADMAP RECOMMENDATION AVAILABILITY (NO LOCKED NODES)
// ===========================================================================
console.log("\n--- 4. Testing Roadmap Recommendation Availability & Prerequisites ---");

// Construct synthetic roadmap chain:
// node-1 (COMPLETED)
// node-2 (LOCKED, depends on node-3)
// node-3 (LOCKED, depends on node-4)
// node-4 (AVAILABLE, no prerequisites)
const syntheticStages = [
  {
    id: "stage-test",
    stageNumber: 1,
    title: "Foundations",
    description: "Test stage",
    estimatedHours: 20,
    nodes: [
      {
        id: "node-1",
        title: "Node 1 Completed",
        description: "",
        stageId: "stage-test",
        category: "Programming" as any,
        estimatedHours: 5,
        prerequisites: [],
        resources: [],
        keyTopics: [],
      },
      {
        id: "node-2",
        title: "Node 2 Locked",
        description: "",
        stageId: "stage-test",
        category: "Programming" as any,
        estimatedHours: 5,
        prerequisites: ["node-3"], // depends on locked node-3
        resources: [],
        keyTopics: [],
      },
      {
        id: "node-3",
        title: "Node 3 Locked",
        description: "",
        stageId: "stage-test",
        category: "Programming" as any,
        estimatedHours: 5,
        prerequisites: ["node-4"], // depends on available node-4
        resources: [],
        keyTopics: [],
      },
      {
        id: "node-4",
        title: "Node 4 Available Root",
        description: "",
        stageId: "stage-test",
        category: "Programming" as any,
        estimatedHours: 5,
        prerequisites: [], // AVAILABLE!
        resources: [],
        keyTopics: [],
      },
    ],
  },
];

const syntheticTemplate: RoadmapTemplate = {
  id: "template-test",
  roleName: "Test Role",
  careerPath: "tech",
  description: "Test",
  totalEstimatedHours: 20,
  stages: syntheticStages,
};

const completedChain = new Set(["node-1"]);
const resolvedRec = resolveRecommendedRoadmapNode(syntheticTemplate, completedChain);

assert(
  resolvedRec !== null && resolvedRec.id === "node-4",
  "4.1 COMPLETED -> LOCKED -> LOCKED -> AVAILABLE chain recommends available prerequisite (node-4), NEVER a locked node",
  `Recommended: ${resolvedRec?.id} ("${resolvedRec?.title}")`
);

// ===========================================================================
// SECTION 5: RECOMMENDATION TARGET VALIDATION
// ===========================================================================
console.log("\n--- 5. Testing Recommendation Target Validation ---");

const testStateWithEverything = createBaseStudentState();
const testEval = calculatePlacementReadiness(testStateWithEverything);

const targetValidationResult = validateRecommendationTargets(testEval.recommendations, {
  skills: testEval.dimensions.skills.isAvailable
    ? SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.map((s) => ({
        id: s.id,
        name: s.name,
        category: s.category,
        description: s.description,
        requiredLevel: s.requiredLevel,
        currentLevel: s.requiredLevel,
        gap: 0,
        status: "strong",
        percentage: 100,
        targetPercentage: 100,
      }))
    : [],
  template: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE,
  tasks: testStateWithEverything.tasks,
});

assert(
  targetValidationResult.isValid === true && targetValidationResult.errors.length === 0,
  "5.1 All generated recommendations with targetId resolve to verified real entities"
);

// ===========================================================================
// SECTION 6: HISTORICAL IMMUTABILITY OF PROVISIONAL SNAPSHOTS
// ===========================================================================
console.log("\n--- 6. Testing Historical Immutability of Provisional Snapshots ---");

const yesterdayDateObj = new Date(Date.now() - 86400000);
const yesterdayStr = `${yesterdayDateObj.getFullYear()}-${String(yesterdayDateObj.getMonth() + 1).padStart(2, "0")}-${String(yesterdayDateObj.getDate()).padStart(2, "0")}`;
const yesterdayIso = yesterdayDateObj.toISOString();

// Create yesterday's provisional snapshot
const yesterdayProvisionalSnapshot: ReadinessSnapshot = {
  id: `snap-${yesterdayStr}`,
  algorithmVersion: "v1",
  timestamp: yesterdayIso,
  date: yesterdayStr,
  score: 82.4,
  level: "advanced",
  dataCoverage: 85,
  isProvisional: true,
  dimensions: {
    skills: 34,
    roadmap: 17,
    preparation: 0,
    interview: 11,
    consistency: 8,
  },
  criticalGapCount: 0,
};

const snapshotHistory = [yesterdayProvisionalSnapshot];

// Today candidate completes tasks to reach 100% coverage and score 95
const todayEval = calculatePlacementReadiness(createBaseStudentState());
const updatedSnapshotHistory = syncDailyReadinessSnapshot(snapshotHistory, todayEval);

assert(
  updatedSnapshotHistory.length === 2 &&
    updatedSnapshotHistory[0].date === yesterdayStr &&
    updatedSnapshotHistory[0].score === 82.4 &&
    updatedSnapshotHistory[0].dataCoverage === 85 &&
    updatedSnapshotHistory[0].isProvisional === true,
  "6.1 Yesterday's provisional snapshot remains completely immutable when today achieves 100% full coverage"
);

// ===========================================================================
// SUMMARY
// ===========================================================================
console.log("\n==================================================");
console.log(`PHASE 6.1 TEST RESULTS: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log("==================================================");

if (totalFailed > 0) {
  process.exit(1);
} else {
  console.log("ALL PHASE 6.1 MATHEMATICAL HARDENING CHECKS PASSED PERFECTLY!\n");
  process.exit(0);
}
