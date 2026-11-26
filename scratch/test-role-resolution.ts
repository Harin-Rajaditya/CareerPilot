import { getRoadmapTemplate } from "../lib/roadmap";
import { getSkillTemplate } from "../lib/skills";
import { classifyRole, normalizeRoleString } from "../lib/role-resolution";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE, getFallbackTemplate } from "../data/roadmap-templates";
import { SOFTWARE_ENGINEER_SKILL_TEMPLATE, getFallbackSkillTemplate } from "../data/skill-templates";
import { calculatePreparationProgress } from "../lib/progress";
import { calculatePlacementReadiness } from "../lib/readiness";
import { calculateDerivedRoadmap } from "../lib/roadmap";
import { saveProfile } from "../lib/storage";
import { CareerPilotState } from "../types";

console.log("==================================================");
console.log("CAREERPILOT ROLE RESOLUTION & CONSISTENCY MATRIX");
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

// -------------------------------------------------------------
// 1. BENCHMARK 11 ROLES MATRIX
// -------------------------------------------------------------
console.log("\n--- 1. Testing 11 Benchmark Roles ---");

const benchmarkRoles = [
  { roleId: "software-engineer", roleName: "Software Engineer", isSde: true },
  { roleId: "software-development-engineer", roleName: "Software Development Engineer", isSde: true },
  { roleId: "software-development-engineer-sde", roleName: "Software Development Engineer (SDE)", isSde: true },
  { roleId: "sde", roleName: "SDE", isSde: true },
  { roleId: "cloud-engineer", roleName: "Cloud Engineer", isSde: false },
  { roleId: "ml-engineer", roleName: "ML Engineer", isSde: false },
  { roleId: "data-scientist", roleName: "Data Scientist", isSde: false },
  { roleId: "frontend-developer", roleName: "Frontend Developer", isSde: false },
  { roleId: "backend-developer", roleName: "Backend Developer", isSde: false },
  { roleId: "full-stack-developer", roleName: "Full Stack Developer", isSde: false },
  { roleId: "devops-engineer", roleName: "DevOps Engineer", isSde: false },
];

for (const role of benchmarkRoles) {
  const roadmap = getRoadmapTemplate(role.roleId, role.roleName);
  const skills = getSkillTemplate(role.roleId, role.roleName);

  if (role.isSde) {
    assert(
      roadmap.id === "software-engineer" &&
        roadmap.isFallback === false &&
        skills.id === "software-engineer" &&
        skills.isFallback === false,
      `Role "${role.roleName}" resolves to Software Engineer on both Roadmap & Skills (Fallback: No)`
    );
  } else {
    assert(
      roadmap.id === "general-placement-foundation" &&
        roadmap.isFallback === true &&
        roadmap.roleName === role.roleName &&
        skills.id === "general-placement-foundation" &&
        skills.isFallback === true &&
        skills.roleName === role.roleName,
      `Role "${role.roleName}" resolves to General Placement Foundation on both Roadmap & Skills (Fallback: Yes, Name Preserved)`
    );
  }
}

// -------------------------------------------------------------
// 2. INPUT COMBINATIONS (Single vs Both, Matching vs Conflict)
// -------------------------------------------------------------
console.log("\n--- 2. Input Combinations & Conflict Resolution ---");

// Test 1: roleId supplied without roleName
const sdeOnlyId = getRoadmapTemplate("software-engineer", undefined);
assert(
  sdeOnlyId.id === "software-engineer" && !sdeOnlyId.isFallback,
  "1. SDE roleId without roleName resolves to Software Engineer"
);
const cloudOnlyId = getRoadmapTemplate("cloud-engineer", undefined);
assert(
  cloudOnlyId.id === "general-placement-foundation" && cloudOnlyId.isFallback === true && cloudOnlyId.roleName === "cloud-engineer",
  "1. Specialized roleId without roleName resolves to fallback with preserved roleId"
);

// Test 2: roleName supplied without roleId
const sdeOnlyName = getRoadmapTemplate(undefined, "Software Development Engineer (SDE)");
assert(
  sdeOnlyName.id === "software-engineer" && !sdeOnlyName.isFallback,
  "2. SDE roleName without roleId resolves to Software Engineer"
);
const devopsOnlyName = getRoadmapTemplate(undefined, "DevOps Engineer");
assert(
  devopsOnlyName.id === "general-placement-foundation" && devopsOnlyName.isFallback === true && devopsOnlyName.roleName === "DevOps Engineer",
  "2. Specialized roleName without roleId resolves to fallback with preserved roleName"
);

// Test 3: Matching roleId and roleName
const matchingSde = getRoadmapTemplate("software-engineer", "Software Engineer");
assert(
  matchingSde.id === "software-engineer" && !matchingSde.isFallback,
  "3. Matching SDE roleId and roleName resolves to Software Engineer"
);

// Test 4: Conflicting roleId and roleName — must safely resolve to fallback
const conflict1 = getRoadmapTemplate("software-engineer", "Cloud Engineer");
const conflictSkills1 = getSkillTemplate("software-engineer", "Cloud Engineer");
assert(
  conflict1.id === "general-placement-foundation" &&
    conflict1.isFallback === true &&
    conflict1.roleName === "Cloud Engineer" &&
    conflictSkills1.id === "general-placement-foundation" &&
    conflictSkills1.isFallback === true &&
    conflictSkills1.roleName === "Cloud Engineer",
  "4. Conflicting pair (SDE roleId + Specialized roleName) safely resolves to fallback preferring roleName"
);

const conflict2 = getRoadmapTemplate("cloud-engineer", "Software Engineer");
const conflictSkills2 = getSkillTemplate("cloud-engineer", "Software Engineer");
assert(
  conflict2.id === "general-placement-foundation" &&
    conflict2.isFallback === true &&
    conflict2.roleName === "Software Engineer" &&
    conflictSkills2.id === "general-placement-foundation" &&
    conflictSkills2.isFallback === true &&
    conflictSkills2.roleName === "Software Engineer",
  "4. Conflicting pair (Specialized roleId + SDE roleName) safely resolves to fallback"
);

// Test 5: Normalization of case, spaces, punctuation and hyphens
const messy1 = getRoadmapTemplate("  SOFTWARE-ENGINEER  ", "  Software Development Engineer (SDE)!! ");
assert(
  messy1.id === "software-engineer" && !messy1.isFallback,
  "5. Normalization correctly handles leading/trailing spaces, uppercase, and punctuation for SDE"
);

const messy2 = normalizeRoleString("  DevOps / Infrastructure --- Engineer  ");
assert(
  messy2 === "devops-infrastructure-engineer",
  "5. normalizeRoleString cleans internal punctuation, slashes, multiple hyphens and whitespace"
);

// Test 6: Fallback display name preservation
const customRole = getRoadmapTemplate("ai-safety-researcher", "AI Safety Researcher");
assert(
  customRole.roleName === "AI Safety Researcher" && customRole.isFallback === true,
  "6. Fallback display name strictly preserves custom role 'AI Safety Researcher'"
);

// -------------------------------------------------------------
// 3. ROADMAP TEMPLATE INTEGRITY & PROGRESS PRESERVATION
// -------------------------------------------------------------
console.log("\n--- 3. Roadmap Template Integrity & Progress Preservation ---");

const sdeTemplate = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE;
const fallbackTemplate = getFallbackTemplate("Cloud Engineer");

// Test 7: Exactly 42 roadmap nodes in both templates
const sdeNodeCount = sdeTemplate.stages.reduce((acc, s) => acc + s.nodes.length, 0);
const fallbackNodeCount = fallbackTemplate.stages.reduce((acc, s) => acc + s.nodes.length, 0);
assert(
  sdeNodeCount === 42 && fallbackNodeCount === 42,
  `7. Exactly 42 roadmap nodes in both SDE (${sdeNodeCount}) and Fallback (${fallbackNodeCount})`
);
assert(
  sdeTemplate.stages.length === 6 && fallbackTemplate.stages.length === 6,
  `7. Exactly 6 roadmap stages in both templates`
);

// Test 8: All 42 node IDs remain identical between SDE and fallback templates
const sdeNodeIds = sdeTemplate.stages.flatMap((s) => s.nodes.map((n) => n.id));
const fallbackNodeIds = fallbackTemplate.stages.flatMap((s) => s.nodes.map((n) => n.id));
const allIdsMatch = sdeNodeIds.every((id, idx) => id === fallbackNodeIds[idx]);
assert(
  allIdsMatch && sdeNodeIds.length === 42,
  "8. All 42 node IDs are 100% identical and in identical stage sequence"
);

// Test 9: Existing completed node IDs remain preserved after career goal update
const completedTestIds = ["se-found-prog", "se-found-vars", "se-found-git"];
const derivedBefore = calculateDerivedRoadmap(sdeTemplate, {
  templateId: "software-engineer",
  completedNodeIds: completedTestIds,
  inProgressNodeIds: ["se-found-funcs"],
  startedAt: {},
  completedAt: {},
});

const derivedAfterRoleChange = calculateDerivedRoadmap(fallbackTemplate, {
  templateId: "general-placement-foundation",
  completedNodeIds: completedTestIds,
  inProgressNodeIds: ["se-found-funcs"],
  startedAt: {},
  completedAt: {},
});

assert(
  derivedBefore.completedNodesCount === 3 &&
    derivedAfterRoleChange.completedNodesCount === 3 &&
    derivedBefore.overallProgress === derivedAfterRoleChange.overallProgress,
  "9. Existing completed roadmap nodes and progress percentages remain 100% preserved across role switch"
);

// Test 10: Unsupported roles do not break Dashboard, Readiness, or Recommendation calculations
console.log("\n--- 4. Engine Non-Breaking Safety ---");

const mockStateUnsupported: CareerPilotState = {
  version: 1,
  profile: {
    fullName: "Rohan Varma",
    email: "rohan@test.edu",
    college: "IIT",
    degree: "B.Tech",
    department: "ECE",
    academicYear: "Final Year",
    graduationYear: 2026,
    targetRole: "Quantum Computing Engineer",
    targetCareerPath: "Research",
    dailyTargetMinutes: 90,
    weeklyTargetMinutes: 450,
  },
  careerGoal: {
    roleId: "quantum-computing-engineer",
    roleName: "Quantum Computing Engineer",
    careerPath: "Research",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  onboardingProfile: null,
  roadmap: {
    templateId: "general-placement-foundation",
    completedNodeIds: ["se-found-prog"],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  },
  tasks: [
    {
      id: "task-1",
      title: "Review Quantum Circuit Math",
      category: "Technical Fundamentals",
      priority: "high",
      status: "completed",
      createdAt: new Date().toISOString(),
    },
  ],
  skills: [
    {
      skillId: "skill-prog-fund",
      currentLevel: 3,
      isSelfAssessed: true,
      lastAssessedAt: new Date().toISOString(),
    },
  ],
  activityHistory: [],
  progressSnapshots: [],
  achievements: [],
  preferences: { theme: "light", emailReminders: false, weeklyDigest: false },
  updatedAt: new Date().toISOString(),
};

let progressNoThrow = false;
let readinessNoThrow = false;
try {
  const prog = calculatePreparationProgress(mockStateUnsupported);
  progressNoThrow = prog && prog.score >= 0 && !Number.isNaN(prog.score);
} catch (e) {
  console.error("Progress calculation threw:", e);
}

try {
  const read = calculatePlacementReadiness(mockStateUnsupported);
  readinessNoThrow = read && read.score >= 0 && !Number.isNaN(read.score) && Array.isArray(read.recommendations);
} catch (e) {
  console.error("Readiness calculation threw:", e);
}

assert(
  progressNoThrow === true,
  "10. Preparation progress calculates safely without throwing or NaN for unsupported role"
);
assert(
  readinessNoThrow === true,
  "10. Placement readiness & recommendations calculate safely without throwing for unsupported role"
);

console.log("\n==================================================");
console.log(`ROLE RESOLUTION TEST RESULTS: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log("==================================================");

if (totalFailed > 0) {
  process.exit(1);
}
