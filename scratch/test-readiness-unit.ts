import {
  calculateSkillCompetency,
  calculateRoadmapCoverage,
  calculatePreparationExecution,
  calculateInterviewReadiness,
  calculateConsistency,
  calculateReadinessCoverage,
  evaluateInterviewReadyGate,
  getReadinessLevel,
  calculatePlacementReadiness,
  generateReadinessRecommendations,
  synchronizeDailyReadinessSnapshot,
  TECHNICAL_CATEGORY_WEIGHTS,
  ROADMAP_STAGE_WEIGHTS,
  ALGORITHM_VERSION,
} from "../lib/readiness";
import {
  CareerPilotState,
  DerivedSkill,
  PreparationTask,
  ActivityRecord,
  StudentRoadmapState,
  StudentSkill,
  ReadinessSnapshot,
} from "../types";
import { SOFTWARE_ENGINEER_SKILL_TEMPLATE } from "../data/skill-templates";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "../data/roadmap-templates";
import { deriveAllSkills } from "../lib/skills";

console.log("==================================================");
console.log("CAREERPILOT PHASE 6 — AUTOMATED TEST MATRIX (A to Z)");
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

// Helper to create synthetic derived skill
function makeSkill(
  id: string,
  category: string,
  currentLevel: number,
  requiredLevel: number,
  assessed = true
): DerivedSkill {
  const gap = Math.max(requiredLevel - currentLevel, 0);
  return {
    id,
    name: id,
    category,
    currentLevel: currentLevel as any,
    requiredLevel: requiredLevel as any,
    targetRoleLevel: requiredLevel as any,
    gap,
    status:
      gap === 0
        ? "benchmark-met"
        : gap >= 3
        ? "critical-gap"
        : gap === 2
        ? "needs-improvement"
        : "gap",
    importance: "core",
    isAssessed: assessed,
    isPlacementSkill: category === "Placement",
    attainmentPercentage: Math.min(100, Math.round((currentLevel / requiredLevel) * 100)),
  };
}

// -------------------------------------------------------------
// Test A: Empty / New State
// -------------------------------------------------------------
const emptyState: CareerPilotState = {
  version: 1,
  profile: null,
  skills: [],
  roadmap: null,
  tasks: [],
  activityHistory: [],
  progressSnapshots: [],
};
const evalA = calculatePlacementReadiness(emptyState);
assert(
  evalA.dataCoverage === 0 && evalA.displayScore === 0 && !evalA.isProvisional,
  "Test A: Empty/new state has 0% coverage and safe values"
);

// -------------------------------------------------------------
// Test B: Fully Developed State (All Maxed)
// -------------------------------------------------------------
// Build skills with all requirements satisfied
const allSkillsMax: DerivedSkill[] = [];
for (const tmpl of SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills) {
  allSkillsMax.push(makeSkill(tmpl.id, tmpl.category, tmpl.requiredLevel, tmpl.requiredLevel, true));
}
// 100% roadmap completed
const allNodes = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.flatMap((s) => s.nodes.map((n) => n.id));
const fullRoadmapState: StudentRoadmapState = {
  templateId: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.id,
  completedNodeIds: allNodes,
  inProgressNodeIds: [],
};
// 100% tasks completed on time within 30 days
const nowIso = new Date().toISOString();
const fullTasks: PreparationTask[] = [
  {
    id: "task-1",
    title: "Solve LeetCode",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso,
  },
  {
    id: "task-2",
    title: "Build Feature",
    category: "Development",
    priority: "medium",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso,
  },
  {
    id: "task-p1",
    title: "Mock Interview",
    category: "Interview",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso,
  },
];
// 14 distinct active days in last 28 days + 7-day streak
const fullActivities: ActivityRecord[] = [];
for (let i = 0; i < 14; i++) {
  const d = new Date(Date.now() - i * 86400000).toISOString();
  fullActivities.push({
    id: `act-${i}`,
    type: "task_completed",
    timestamp: d,
    metadata: { taskId: `task-${i}` },
  });
}
const fullState: CareerPilotState = {
  version: 1,
  profile: {
    fullName: "Master Student",
    email: "master@test.com",
    college: "Apex",
    degree: "B.Tech",
    branch: "CSE",
    graduationYear: 2026,
    targetRole: "Software Engineer",
    careerPath: "tech",
    placementTimeline: "2026-06",
    dailyTargetHours: 3,
    weeklyTargetHours: 20,
    preparationStage: "Placement Ready",
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  skills: allSkillsMax.map((s) => ({
    skillId: s.id,
    currentLevel: s.currentLevel,
    isSelfAssessed: true,
    lastAssessedAt: nowIso,
  })),
  roadmap: fullRoadmapState,
  tasks: fullTasks,
  activityHistory: fullActivities,
  progressSnapshots: [],
};
const evalB = calculatePlacementReadiness(fullState);
assert(
  evalB.score === 100 &&
    evalB.level === "interview-ready" &&
    evalB.gate.isEligible === true &&
    evalB.dataCoverage === 100,
  "Test B: Fully developed state achieves 100 points, Interview Ready, all gates passed",
  `Got score=${evalB.score}, level=${evalB.level}, isEligible=${evalB.gate.isEligible}`
);

// -------------------------------------------------------------
// Test C: Strong Skills + Weak Roadmap (Gate 4 Block)
// -------------------------------------------------------------
const emptyRoadmapState: StudentRoadmapState = {
  templateId: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.id,
  completedNodeIds: [],
  inProgressNodeIds: [],
};
const evalC = calculatePlacementReadiness({
  ...fullState,
  roadmap: emptyRoadmapState,
});
assert(
  evalC.score >= 80 &&
    evalC.level === "advanced" &&
    evalC.gate.isEligible === false &&
    evalC.gate.conditions.find((c) => c.id === "placement-roadmap")?.passed === false,
  "Test C: Strong skills + 0% roadmap clamps score >= 80 to 'advanced' due to placement roadmap gate",
  `Score: ${evalC.score}, Level: ${evalC.level}`
);

// -------------------------------------------------------------
// Test D: Strong Roadmap + Weak Skills
// -------------------------------------------------------------
const weakSkillsState: StudentSkill[] = allSkillsMax.map((s) => ({
  skillId: s.id,
  currentLevel: 1 as any, // Novice across the board
  isSelfAssessed: true,
  lastAssessedAt: nowIso,
}));
const evalD = calculatePlacementReadiness({
  ...fullState,
  skills: weakSkillsState,
});
assert(
  evalD.dimensions.skills.score < 20 && evalD.score < 70,
  "Test D: Strong roadmap + weak skills yields low skill competency score (< 20/40)",
  `Skills score: ${evalD.dimensions.skills.score}`
);

// -------------------------------------------------------------
// Test E: Strong Tech Skills + Weak Interview Prep (Gate 3 Block)
// -------------------------------------------------------------
const techOnlyTasks: PreparationTask[] = [
  {
    id: "t1",
    title: "Code",
    category: "Programming",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso,
  },
];
// Make placement skills level 1
const weakPlacementSkills = allSkillsMax.map((s) => {
  if (s.category === "Placement") {
    return { skillId: s.id, currentLevel: 1 as any, isSelfAssessed: true, lastAssessedAt: nowIso };
  }
  return { skillId: s.id, currentLevel: s.requiredLevel, isSelfAssessed: true, lastAssessedAt: nowIso };
});
const evalE = calculatePlacementReadiness({
  ...fullState,
  skills: weakPlacementSkills,
  tasks: techOnlyTasks, // No placement tasks completed
});
assert(
  evalE.dimensions.interview.score < 10.5 &&
    evalE.gate.conditions.find((c) => c.id === "interview-readiness")?.passed === false,
  "Test E: Strong technical skills + weak interview prep fails Gate 3 (< 10.5/15)",
  `Interview score: ${evalE.dimensions.interview.score}`
);

// -------------------------------------------------------------
// Test F: Critical Skill Gap Blocks Interview Ready (Gate 2 Block)
// -------------------------------------------------------------
// Introduce gap >= 3 on a core skill (skill-prog-fund: required 4, current 1 -> gap = 3)
const criticalSkills = allSkillsMax.map((s) => {
  if (s.id === "skill-prog-fund") {
    return { skillId: s.id, currentLevel: 1 as any, isSelfAssessed: true, lastAssessedAt: nowIso };
  }
  return { skillId: s.id, currentLevel: s.requiredLevel, isSelfAssessed: true, lastAssessedAt: nowIso };
});
const evalF = calculatePlacementReadiness({
  ...fullState,
  skills: criticalSkills,
});
assert(
  evalF.criticalGapCount > 0 &&
    evalF.gate.conditions.find((c) => c.id === "critical-gaps")?.passed === false &&
    evalF.level === "advanced",
  "Test F: Critical skill gap blocks Interview Ready (held at Advanced)",
  `Critical gaps: ${evalF.criticalGapCount}, Level: ${evalF.level}`
);

// -------------------------------------------------------------
// Test G: Score >= 80 but Interview Score < 10.5
// -------------------------------------------------------------
assert(
  evalE.gate.conditions.find((c) => c.id === "interview-readiness")?.passed === false &&
    !evalE.gate.isEligible,
  "Test G: Gate condition interview-readiness (< 10.5) blocks eligibility"
);

// -------------------------------------------------------------
// Test H: Score >= 80 but Placement Roadmap < 50%
// -------------------------------------------------------------
assert(
  evalC.gate.conditions.find((c) => c.id === "placement-roadmap")?.passed === false &&
    !evalC.gate.isEligible,
  "Test H: Gate condition placement-roadmap (< 50%) blocks eligibility"
);

// -------------------------------------------------------------
// Test I: Score >= 80 but Data Coverage < 100%
// -------------------------------------------------------------
// Remove tasks to drop coverage from 100% to 85%
const evalI = calculatePlacementReadiness({
  ...fullState,
  tasks: [],
});
assert(
  evalI.dataCoverage === 85 &&
    evalI.isProvisional === true &&
    evalI.level === "advanced" &&
    evalI.gate.conditions.find((c) => c.id === "data-coverage")?.passed === false,
  "Test I: Score >= 80 but data coverage < 100% is provisional and held at advanced",
  `Coverage: ${evalI.dataCoverage}, Level: ${evalI.level}`
);

// -------------------------------------------------------------
// Test J: No Task Data (Safe Handling)
// -------------------------------------------------------------
const taskResultEmpty = calculatePreparationExecution([]);
assert(
  taskResultEmpty.isAvailable === false &&
    taskResultEmpty.score === 0 &&
    !Number.isNaN(taskResultEmpty.score),
  "Test J: No task data marks dimension unavailable without NaN"
);

// -------------------------------------------------------------
// Test K: No Interview Data
// -------------------------------------------------------------
const interviewResultEmpty = calculateInterviewReadiness([], []);
assert(
  interviewResultEmpty.isAvailable === false &&
    interviewResultEmpty.score === 0 &&
    !Number.isNaN(interviewResultEmpty.score),
  "Test K: No interview data marks dimension unavailable safely"
);

// -------------------------------------------------------------
// Test L: Insufficient Consistency Data
// -------------------------------------------------------------
const consistencyEmpty = calculateConsistency([]);
assert(
  consistencyEmpty.isAvailable === false &&
    consistencyEmpty.score === 0 &&
    consistencyEmpty.activeDays === 0,
  "Test L: Empty activity history marks consistency dimension unavailable"
);

// -------------------------------------------------------------
// Test M: Current Level > Required Level (Attainment Capped at 1.0)
// -------------------------------------------------------------
// Test skill with current Level 5 when required is Level 3
const overAttainmentSkills = [
  makeSkill("skill-test", "Programming", 5, 3), // current > required
];
const overCompResult = calculateSkillCompetency(overAttainmentSkills);
// Programming weight is 10%, attainment capped at 1.0 -> 40 * 0.10 * 1.0 = 4.0
assert(
  overCompResult.categoryScores["Programming"] === 1.0 &&
    overCompResult.score === 4.0,
  "Test M: Current level > required level caps category attainment at 1.0 (no > 100% bonus)",
  `Attainment: ${overCompResult.categoryScores["Programming"]}, Score: ${overCompResult.score}`
);

// -------------------------------------------------------------
// Test N: Critical Gap Calculation (gap >= 3 penalty = 0.75)
// -------------------------------------------------------------
// Required 4, current 1 -> gap = 3, raw attainment = 1/4 = 0.25.
// Critical gap penalty: 0.25 * 0.75 = 0.1875.
const critSkills = [makeSkill("skill-crit", "Programming", 1, 4)];
const critCompResult = calculateSkillCompetency(critSkills);
assert(
  Math.abs(critCompResult.categoryScores["Programming"] - 0.1875) < 0.0001,
  "Test N: Critical gap (gap >= 3) applies 0.75 multiplier penalty to attainment",
  `Attainment: ${critCompResult.categoryScores["Programming"]}`
);

// -------------------------------------------------------------
// Test O: Roadmap Stage Weighting
// -------------------------------------------------------------
// Complete only stage 1 (weight 10% = 0.10 * 20 = 2.0 pts)
const stage1Nodes = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages[0].nodes.map((n) => n.id);
const stage1Roadmap = calculateRoadmapCoverage(
  {
    templateId: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.id,
    completedNodeIds: stage1Nodes,
    inProgressNodeIds: [],
  },
  SOFTWARE_ENGINEER_ROADMAP_TEMPLATE
);
assert(
  Math.abs(stage1Roadmap.score - 2.0) < 0.01,
  "Test O: Roadmap stage 1 completion contributes exactly 10% of 20 = 2.0 points",
  `Roadmap score: ${stage1Roadmap.score}`
);

// -------------------------------------------------------------
// Test P: Task Completion Ratio (75% weight)
// -------------------------------------------------------------
// 2 eligible tasks, 1 completed (no due dates) -> Under Phase 6.1: executionRatio = completionRatio = 0.5
// Score = 15 * 0.5 = 7.5 (no timeliness penalty when zero completed tasks have due dates)
const tasksRatioTestNoDue: PreparationTask[] = [
  {
    id: "t1",
    title: "Task 1",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
  },
  {
    id: "t2",
    title: "Task 2",
    category: "DSA",
    priority: "high",
    status: "pending",
    createdAt: nowIso,
  },
];
const prepRatioResultNoDue = calculatePreparationExecution(tasksRatioTestNoDue);
assert(
  prepRatioResultNoDue.completionRatio === 0.5 && prepRatioResultNoDue.score === 7.5,
  "Test P: Task completion without due dates yields completionRatio directly (7.5 pts)",
  `Completion: ${prepRatioResultNoDue.completionRatio}, Score: ${prepRatioResultNoDue.score}`
);

// When due date is present and on-time: 75/25 weighting applies: 0.75 * 0.5 + 0.25 * 1.0 = 0.625 -> 9.38
const tasksRatioTestWithDue: PreparationTask[] = [
  {
    id: "t1",
    title: "Task 1",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso,
  },
  {
    id: "t2",
    title: "Task 2",
    category: "DSA",
    priority: "high",
    status: "pending",
    createdAt: nowIso,
  },
];
const prepRatioResultWithDue = calculatePreparationExecution(tasksRatioTestWithDue);
assert(
  prepRatioResultWithDue.completionRatio === 0.5 && Math.abs(prepRatioResultWithDue.score - 9.38) < 0.05,
  "Test P2: Task completion with on-time due date applies 75/25 weighting (9.38 pts)",
  `Completion: ${prepRatioResultWithDue.completionRatio}, Score: ${prepRatioResultWithDue.score}`
);

// -------------------------------------------------------------
// Test Q: On-Time Ratio (25% weight)
// -------------------------------------------------------------
// 2 completed tasks: 1 on-time, 1 overdue
const pastDue = new Date(Date.now() - 86400000).toISOString();
const tasksOnTimeTest: PreparationTask[] = [
  {
    id: "t1",
    title: "Task 1",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: nowIso,
    dueDate: nowIso,
    completedAt: nowIso, // on time
  },
  {
    id: "t2",
    title: "Task 2",
    category: "DSA",
    priority: "high",
    status: "completed",
    createdAt: pastDue,
    dueDate: pastDue,
    completedAt: nowIso, // overdue
  },
];
const onTimeResult = calculatePreparationExecution(tasksOnTimeTest);
assert(
  onTimeResult.onTimeRatio === 0.5,
  "Test Q: On-time ratio calculates 1/2 = 50% correctly",
  `On-time ratio: ${onTimeResult.onTimeRatio}`
);

// -------------------------------------------------------------
// Test R: 28-Day Consistency Window (max 14 days)
// -------------------------------------------------------------
// Activity from 35 days ago should NOT be counted in rolling 28 days
const oldActivity: ActivityRecord = {
  id: "act-old",
  type: "task_completed",
  timestamp: new Date(Date.now() - 35 * 86400000).toISOString(),
};
const recentActivity: ActivityRecord = {
  id: "act-new",
  type: "task_completed",
  timestamp: new Date().toISOString(),
};
const consistencyRolling = calculateConsistency([oldActivity, recentActivity]);
assert(
  consistencyRolling.activeDays === 1,
  "Test R: 28-day consistency window excludes activity older than 28 days",
  `Active days: ${consistencyRolling.activeDays}`
);

// -------------------------------------------------------------
// Test S: 7-Day Streak Cap
// -------------------------------------------------------------
// Simulate 10-day streak in activities -> streakRatio must be capped at 1.0 (7 / 7)
const activities10Days: ActivityRecord[] = [];
for (let i = 0; i < 10; i++) {
  activities10Days.push({
    id: `act-s-${i}`,
    type: "skill_assessed",
    timestamp: new Date(Date.now() - i * 86400000).toISOString(),
  });
}
const consistencyStreak = calculateConsistency(activities10Days);
assert(
  consistencyStreak.currentStreak >= 7 &&
    consistencyStreak.streakRatio === 1.0,
  "Test S: Streak component caps streakRatio at 1.0 (7-day max)",
  `Streak: ${consistencyStreak.currentStreak}, streakRatio: ${consistencyStreak.streakRatio}`
);

// -------------------------------------------------------------
// Test T: Recommendation Priority Ordering (Max 3)
// -------------------------------------------------------------
// Pass state with critical gap, needs improvement, low tasks
const mixedSkills = [
  makeSkill("skill-crit", "DSA", 1, 4), // Critical gap (gap = 3)
  makeSkill("skill-imp", "Programming", 2, 4), // Needs imp (gap = 2)
  makeSkill("skill-ok", "Development", 3, 3), // Met
];
const recs = generateReadinessRecommendations({
  derivedSkills: mixedSkills,
  roadmapState: null,
  tasks: [],
  consistencyResult: consistencyRolling,
  template: SOFTWARE_ENGINEER_ROADMAP_TEMPLATE,
});
assert(
  recs.length <= 3 &&
    recs[0].priority === 1 &&
    recs[0].type === "skill" &&
    recs[0].title.includes("Critical Gap"),
  "Test T: Recommendation priority ordering places Critical Skill Gap first and caps at 3",
  `Top recommendation: ${recs[0]?.title}, count: ${recs.length}`
);

// -------------------------------------------------------------
// Test U: No Duplicate Readiness Snapshots on Reload
// -------------------------------------------------------------
const todayDateObj = new Date();
const todayIso = todayDateObj.toISOString();
const todayStr = `${todayDateObj.getFullYear()}-${String(todayDateObj.getMonth() + 1).padStart(2, "0")}-${String(todayDateObj.getDate()).padStart(2, "0")}`;

const sampleSnapshot: ReadinessSnapshot = {
  id: `snap-${todayStr}`,
  algorithmVersion: "v1",
  timestamp: todayIso,
  date: todayStr,
  score: 75,
  displayScore: 75,
  level: "advanced",
  dataCoverage: 100,
  isProvisional: false,
  dimensions: {
    skills: 30,
    roadmap: 15,
    preparation: 12,
    interview: 10,
    consistency: 8,
  },
  criticalGapCount: 0,
};
const initialList = [sampleSnapshot];
// Synchronize again with updated score
const updatedList = synchronizeDailyReadinessSnapshot(initialList, {
  ...sampleSnapshot,
  score: 78,
  displayScore: 78,
});
assert(
  updatedList.length === 1 && updatedList[0].score === 78,
  "Test U: Synchronizing today's snapshot updates in-place without adding duplicates",
  `Length: ${updatedList.length}, score: ${updatedList[0]?.score}`
);

// -------------------------------------------------------------
// Test V: One Snapshot Per Local Day
// -------------------------------------------------------------
const yesterdayDateObj = new Date(Date.now() - 86400000);
const yesterdayIso = yesterdayDateObj.toISOString();
const yesterdayStr = `${yesterdayDateObj.getFullYear()}-${String(yesterdayDateObj.getMonth() + 1).padStart(2, "0")}-${String(yesterdayDateObj.getDate()).padStart(2, "0")}`;

const yesterdaySnap: ReadinessSnapshot = {
  ...sampleSnapshot,
  id: `snap-${yesterdayStr}`,
  date: yesterdayStr,
  timestamp: yesterdayIso,
  score: 70,
};
const twoDaysList = synchronizeDailyReadinessSnapshot([yesterdaySnap], sampleSnapshot);
assert(
  twoDaysList.length === 2 &&
    twoDaysList[0].id === `snap-${yesterdayStr}` &&
    twoDaysList[1].id === `snap-${todayStr}`,
  "Test V: Exactly one snapshot per calendar day maintained across multiple days",
  `Snapshots count: ${twoDaysList.length}`
);

// -------------------------------------------------------------
// Test W: algorithmVersion = "v1"
// -------------------------------------------------------------
assert(
  twoDaysList.every((s) => s.algorithmVersion === "v1" && ALGORITHM_VERSION === "v1"),
  "Test W: All readiness snapshots contain algorithmVersion = 'v1'"
);

// -------------------------------------------------------------
// Test X: Historical Snapshot Remains Stable After Later Changes
// -------------------------------------------------------------
const mutatedToday = synchronizeDailyReadinessSnapshot(twoDaysList, {
  ...sampleSnapshot,
  score: 95,
});
assert(
  mutatedToday[0].score === 70 && mutatedToday[1].score === 95,
  "Test X: Yesterday's historical snapshot remained completely unchanged when today's score was updated",
  `Yesterday: ${mutatedToday[0].score}, Today: ${mutatedToday[1].score}`
);

// -------------------------------------------------------------
// Test Y: Readiness Score Clamped 0 <= R <= 100
// -------------------------------------------------------------
const clampedLevelLow = getReadinessLevel(-5);
const clampedLevelHigh = getReadinessLevel(105);
assert(
  evalA.score >= 0 &&
    evalB.score <= 100 &&
    clampedLevelLow === "beginner" &&
    clampedLevelHigh === "interview-ready",
  "Test Y: Readiness scores and level derivations are strictly bounded within 0–100"
);

// -------------------------------------------------------------
// Test Z: No Profile / CareerGoal Mutation
// -------------------------------------------------------------
const originalProfileJson = JSON.stringify(fullState.profile);
calculatePlacementReadiness(fullState);
const afterProfileJson = JSON.stringify(fullState.profile);
assert(
  originalProfileJson === afterProfileJson,
  "Test Z: Pure evaluation functions do not mutate profile or careerGoal state"
);

console.log("==================================================");
console.log(`TEST RESULTS: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log("==================================================");

if (totalFailed > 0) {
  process.exit(1);
} else {
  console.log("ALL 26 UNIT TESTS (A to Z) PASSED PERFECTLY!");
  process.exit(0);
}
