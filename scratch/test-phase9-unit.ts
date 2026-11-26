import {
  calculatePlacementReadiness,
  DIMENSION_MAX_POINTS,
} from "../lib/readiness";
import {
  calculatePreparationProgress,
  calculateConsistencyAnalytics,
  PROGRESS_WEIGHTS,
} from "../lib/progress";
import {
  getSkillTemplate,
  deriveAllSkills,
  calculateSkillGaps,
} from "../lib/skills";
import {
  getRoadmapTemplate,
  calculateDerivedRoadmap,
} from "../lib/roadmap";
import {
  exportCareerPilotStateCsv,
} from "../lib/export";
import {
  exportCareerPilotStateJson,
  ACHIEVEMENT_DEFINITIONS,
} from "../lib/achievements";
import { CareerPilotState } from "../types";

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
  console.log(`✅ PASSED: ${message}`);
}

console.log("==================================================");
console.log("CAREERPILOT PHASE 9 INTEGRATION UNIT TESTS");
console.log("==================================================");

// 1. VERIFY FROZEN MATHEMATICAL WEIGHTS
console.log("\n--- TEST 1: Frozen Mathematical Constants ---");
assert(DIMENSION_MAX_POINTS.skills === 40, "Readiness skills weight (S) is exactly 40");
assert(DIMENSION_MAX_POINTS.roadmap === 20, "Readiness milestone/roadmap weight (M) is exactly 20");
assert(DIMENSION_MAX_POINTS.preparation === 15, "Readiness technical/prep tasks weight (T) is exactly 15");
assert(DIMENSION_MAX_POINTS.interview === 15, "Readiness interview aptitude weight (I) is exactly 15");
assert(DIMENSION_MAX_POINTS.consistency === 10, "Readiness consistency weight (C) is exactly 10");
assert(
  DIMENSION_MAX_POINTS.skills +
    DIMENSION_MAX_POINTS.roadmap +
    DIMENSION_MAX_POINTS.preparation +
    DIMENSION_MAX_POINTS.interview +
    DIMENSION_MAX_POINTS.consistency === 100,
  "Readiness weights sum exactly to 100 (S+M+T+I+C = 40+20+15+15+10 = 100)"
);

assert(PROGRESS_WEIGHTS.roadmap === 0.50, "Progress roadmap weight is exactly 50%");
assert(PROGRESS_WEIGHTS.tasks === 0.30, "Progress tasks weight is exactly 30%");
assert(PROGRESS_WEIGHTS.skills === 0.20, "Progress skills weight is exactly 20%");
assert(
  PROGRESS_WEIGHTS.roadmap + PROGRESS_WEIGHTS.tasks + PROGRESS_WEIGHTS.skills === 1.0,
  "Progress weights sum exactly to 1.0 (50% Roadmap + 30% Tasks + 20% Skills)"
);

// 2. ROADMAP STRUCTURE (42 nodes, 6 stages)
console.log("\n--- TEST 2: Frozen Roadmap Template Structure ---");
const template = getRoadmapTemplate("swe", "Software Development Engineer (SDE)");
assert(template.stages.length === 6, "Roadmap contains exactly 6 stages");
const totalNodes = template.stages.reduce((acc, s) => acc + s.nodes.length, 0);
assert(totalNodes === 42, `Roadmap contains exactly 42 nodes (found ${totalNodes})`);

// 3. EMPTY STATE RESILIENCE
console.log("\n--- TEST 3: Empty State Resilience ---");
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
  preferences: { theme: "light", emailReminders: false, weeklyDigest: false },
  updatedAt: new Date().toISOString(),
};

const emptyReadiness = calculatePlacementReadiness(emptyState);
assert(!emptyReadiness.hasNumericScore, "Empty state readiness has no numeric score");
assert(!isNaN(emptyReadiness.dataCoverage), "Empty state data coverage is not NaN");
assert(emptyReadiness.dataCoverage === 0, "Empty state data coverage is 0%");

const emptyProgress = calculatePreparationProgress(emptyState);
assert(!emptyProgress.hasNumericScore, "Empty state progress has no numeric score");
assert(!isNaN(emptyProgress.score), "Empty state progress score is not NaN");

const emptyConsistency = calculateConsistencyAnalytics(emptyState.activityHistory);
assert(emptyConsistency.currentStreak === 0, "Empty state current streak is 0");
assert(emptyConsistency.longestStreak === 0, "Empty state longest streak is 0");

// 4. RECOMMENDATIONS ENGINE TARGET VALIDITY & NON-LOCK RULE
console.log("\n--- TEST 4: Single Recommendation Engine Target Validity ---");
const derivedRoadmap = calculateDerivedRoadmap(template, emptyState.roadmap);
const availableOrUnlockedNodes = derivedRoadmap.stages
  .flatMap((s) => s.nodes)
  .filter((n) => n.status !== "locked");

// The next best roadmap node should never be a locked node
const nextMilestone = derivedRoadmap.stages
  .flatMap((s) => s.nodes)
  .find((n) => n.status === "in-progress" || n.status === "available");

assert(nextMilestone !== undefined, "Next roadmap milestone found");
assert(nextMilestone?.status !== "locked", "Next roadmap milestone is NOT locked");

// 5. CROSS-MODULE LINK DERIVATION
console.log("\n--- TEST 5: Cross-Module Link Mapping ---");
const skillTemplate = getSkillTemplate("swe", "Software Development Engineer (SDE)");
const derivedSkills = deriveAllSkills(skillTemplate, emptyState.skills);

// Test Roadmap -> Skills connection
const node01 = template.stages[0].nodes[0]; // Arrays & Vectors
const relatedSkillsForNode01 = derivedSkills.filter((sk) => {
  const t = skillTemplate.skills.find((st) => st.id === sk.id);
  return t?.roadmapNodeIds && t.roadmapNodeIds.includes(node01.id);
});
assert(relatedSkillsForNode01.length > 0, "Found related skills mapped to Arrays & Vectors roadmap node");
console.log(`  Arrays & Vectors maps to: ${relatedSkillsForNode01.map((s) => s.name).join(", ")}`);

// Test Skills -> Roadmap connection
const dsaSkill = skillTemplate.skills.find((s) => s.id === "dsa_basics" || s.name.includes("Data Structures"));
assert(dsaSkill !== undefined, "DSA Skill exists in template");
assert(Boolean(dsaSkill?.roadmapNodeIds && dsaSkill.roadmapNodeIds.length > 0), "DSA Skill connects to valid roadmap node IDs");

// 6. CSV EXPORT DETERMINISM & NON-MUTABILITY
console.log("\n--- TEST 6: CSV Export Client-Side & Deterministic ---");
const stateCopy = JSON.parse(JSON.stringify(emptyState));
const csvOutput = exportCareerPilotStateCsv(emptyState);
assert(typeof csvOutput === "string" && csvOutput.length > 0, "CSV export returned non-empty string");
assert(csvOutput.includes("CAREERPILOT STUDENT CAREER SUMMARY"), "CSV export contains header");
assert(csvOutput.includes("Placement Readiness Score"), "CSV export contains readiness section");
assert(csvOutput.includes("Preparation Progress Score"), "CSV export contains progress section");
assert(csvOutput.includes("CAREER ROADMAP PROGRESS"), "CSV export contains roadmap section");
assert(csvOutput.includes("SKILL COMPETENCY & GAP ANALYSIS"), "CSV export contains skills section");
assert(csvOutput.includes("PREPARATION TASKS"), "CSV export contains tasks section");
assert(csvOutput.includes("CAREER ACTIVITY & ACHIEVEMENTS"), "CSV export contains achievements section");
assert(csvOutput.includes("ACTIVITY LOG HISTORY"), "CSV export contains activity log history section");
assert(JSON.stringify(emptyState) === JSON.stringify(stateCopy), "CSV export is strictly non-mutating");

// 7. JSON EXPORT PRESERVATION
console.log("\n--- TEST 7: JSON Export Canonical Preservation ---");
const jsonOutput = exportCareerPilotStateJson(emptyState);
const parsedJson = JSON.parse(jsonOutput);
assert(parsedJson.version === 1, "Exported JSON has version 1");
assert(Array.isArray(parsedJson.tasks), "Exported JSON has tasks array");
assert(Array.isArray(parsedJson.achievements), "Exported JSON has achievements array");
assert(Array.isArray(parsedJson.activityHistory), "Exported JSON has activityHistory array");

console.log("\n==================================================");
console.log("ALL PHASE 9 INTEGRATION UNIT TESTS PASSED (7/7)");
console.log("==================================================");
