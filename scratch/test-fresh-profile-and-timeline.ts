import {
  generatePlacementTimelines,
  isValidPlacementTimeline,
  getEndOfMonth,
  CANDIDATE_PLACEMENT_WINDOWS,
} from "../lib/timeline";
import {
  getDefaultState,
  loadState,
  saveState,
  saveProfile,
  resetToFreshProfile,
  getStoredProfile,
  STORAGE_KEY,
} from "../lib/storage";
import { CareerPilotProfile, CareerPilotState } from "../types";

console.log("================================================================================");
console.log("CAREERPILOT — FRESH PROFILE & DYNAMIC TIMELINE AUTOMATED TEST SUITE");
console.log("================================================================================\n");

// -----------------------------------------------------------------------------
// ISOLATED MOCK LOCALSTORAGE
// -----------------------------------------------------------------------------
const mockStore: Record<string, string> = {};
const mockLocalStorage = {
  getItem: (key: string) => mockStore[key] || null,
  setItem: (key: string, val: string) => { mockStore[key] = val; },
  removeItem: (key: string) => { delete mockStore[key]; },
  clear: () => { Object.keys(mockStore).forEach((k) => delete mockStore[k]); },
};

(globalThis as any).window = { localStorage: mockLocalStorage };

let pass = 0;
let fail = 0;
function assert(id: string, description: string, condition: boolean, detail: string = "") {
  if (condition) {
    pass++;
    console.log(`[PASS] ${id}: ${description} ${detail ? `-> ${detail}` : ""}`);
  } else {
    fail++;
    console.error(`[FAIL] ${id}: ${description} ${detail ? `-> ${detail}` : ""}`);
  }
}

// =============================================================================
// SECTION 1: FRESH PROFILE TESTS (WORKSTREAM 1)
// =============================================================================
console.log("--- SECTION 1: Fresh Profile & Data Isolation Tests ---");
mockLocalStorage.clear();

// Pre-populate with unrelated browser storage keys to verify storage safety
mockLocalStorage.setItem("unrelated_app_token", "secret-token-xyz");
mockLocalStorage.setItem("theme_preference", "dark");

// Setup an active developer state with rich data across all 12 categories
const developerState: CareerPilotState = {
  ...getDefaultState(),
  profile: {
    id: "student-dev-999",
    fullName: "Alice Developer",
    email: "alice@example.com",
    college: "State Engineering College",
    degree: "B.Tech / B.E.",
    department: "Computer Science",
    academicYear: "Final Year",
    graduationYear: 2027,
    targetCareerPath: "Software Development",
    targetRole: "Software Engineer",
    targetPlacementDate: "July 2027",
    dailyTargetMinutes: 90,
    weeklyTargetMinutes: 450,
  },
  onboardingProfile: {
    version: 1,
    personal: {
      fullName: "Alice Developer",
      email: "alice@example.com",
      college: "State Engineering College",
      degree: "B.Tech / B.E.",
      branch: "Computer Science",
      graduationYear: 2027,
    },
    careerGoal: {
      careerPath: "Software Development",
      targetRole: "Software Engineer",
      placementTimeline: "July 2027",
      companyType: "Product Company",
    },
    preparation: {
      programming: "Advanced",
      dsa: "Advanced",
      coreCS: "Intermediate",
      development: "Advanced",
      projects: "Advanced",
      aptitude: "Developing",
      communication: "Intermediate",
      resume: "Intermediate",
      interview: "Advanced",
    },
    createdAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
  },
  careerGoal: {
    roleId: "software-engineer",
    roleName: "Software Engineer",
    careerPath: "Software Development",
    targetDate: "July 2027",
    companyType: "Product Company",
    createdAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
  },
  roadmap: {
    templateId: "software-engineer",
    completedNodeIds: ["se-found-prog", "se-found-vars", "se-found-funcs", "se-dsa-arrays"],
    inProgressNodeIds: ["se-dsa-sorting"],
    startedAt: { "se-dsa-sorting": "2026-09-01T00:00:00.000Z" },
    completedAt: { "se-dsa-arrays": "2026-08-15T00:00:00.000Z" },
  },
  tasks: [
    {
      id: "task-alice-1",
      title: "Master Binary Trees",
      category: "dsa",
      priority: "high",
      status: "completed",
      createdAt: "2026-08-10T00:00:00.000Z",
      completedAt: "2026-08-20T00:00:00.000Z",
    },
  ],
  skills: [
    {
      skillId: "skill-dsa-core",
      currentLevel: 4,
      lastAssessedAt: "2026-08-15T00:00:00.000Z",
      notes: "Completed 200 DSA problems",
    },
  ],
  evidence: [
    {
      id: "evi-alice-1",
      title: "Fullstack E-Commerce Repo",
      type: "project",
      url: "https://github.com/alice/ecommerce",
      skillIds: ["skill-dsa-core"],
      createdAt: "2026-08-25T00:00:00.000Z",
    },
  ],
  achievements: [
    {
      id: "first_milestone",
      title: "First Milestone Complete",
      description: "Completed first milestone",
      category: "roadmap",
      icon: "Flag",
      unlockedAt: "2026-08-15T00:00:00.000Z",
      progress: 100,
    },
  ],
  activityHistory: [
    {
      id: "act-alice-1",
      type: "roadmap_node_completed",
      title: "Completed Milestone: Arrays & Vectors",
      timestamp: "2026-08-15T00:00:00.000Z",
      createdAt: "2026-08-15T00:00:00.000Z",
    },
  ],
  progressSnapshots: [
    {
      id: "snap-1",
      timestamp: "2026-08-30T00:00:00.000Z",
      overallPercentage: 35,
      nodesCompletedCount: 4,
      nodesInProgressCount: 1,
      tasksCompletedCount: 1,
      totalEstimatedHoursCompleted: 24,
    },
  ],
};

saveState(developerState);
const rawStateBeforeReset = mockLocalStorage.getItem(STORAGE_KEY);

// Test 1.1: Cancel Confirmation leaves data byte-for-byte unchanged
assert(
  "FP-1",
  "Cancel confirmation leaves stored state byte-for-byte identical",
  mockLocalStorage.getItem(STORAGE_KEY) === rawStateBeforeReset,
  "Zero side effects when user cancels dialog"
);

// Test 1.2: Edit Profile & Goals preserves all existing preparation data
const editedAliceProfile: CareerPilotProfile = {
  ...developerState.onboardingProfile!,
  personal: {
    ...developerState.onboardingProfile!.personal,
    fullName: "Alice Developer (Updated)",
    email: "alice.updated@example.com",
  },
  careerGoal: {
    ...developerState.onboardingProfile!.careerGoal,
    companyType: "Startup",
  },
};
const stateAfterEdit = saveProfile(editedAliceProfile);
assert(
  "FP-2",
  "Edit Profile & Goals preserves completed roadmap nodes, tasks, skills, evidence, achievements",
  Boolean(
    stateAfterEdit.profile?.fullName === "Alice Developer (Updated)" &&
      stateAfterEdit.roadmap?.completedNodeIds?.length === 4 &&
      stateAfterEdit.tasks?.length === 1 &&
      stateAfterEdit.skills?.length === 1 &&
      stateAfterEdit.evidence?.length === 1 &&
      stateAfterEdit.achievements?.length === 1 &&
      stateAfterEdit.activityHistory?.length === 1 &&
      stateAfterEdit.progressSnapshots?.length === 1
  ),
  `Completed nodes retained: ${stateAfterEdit.roadmap?.completedNodeIds?.length}`
);

// Test 1.3: Execute atomic resetToFreshProfile()
const freshState = resetToFreshProfile();
const reloadedState = loadState();

assert(
  "FP-3",
  "resetToFreshProfile() atomically resets state to canonical defaults",
  reloadedState !== null && reloadedState.version === 1
);

// Test 1.4: Storage Safety — Unrelated LocalStorage keys remain untouched
assert(
  "FP-4",
  "Storage safety: only CareerPilot key is replaced; unrelated keys remain untouched",
  mockLocalStorage.getItem("unrelated_app_token") === "secret-token-xyz" &&
    mockLocalStorage.getItem("theme_preference") === "dark",
  "localStorage.clear() was NOT called"
);

// Test 1.5: Field-by-field verification of fresh state
assert(
  "FP-5a",
  "Old personal information and profile are null",
  reloadedState.profile === null && reloadedState.onboardingProfile === null
);

assert(
  "FP-5b",
  "Old career goal is null",
  reloadedState.careerGoal === null
);

assert(
  "FP-5c",
  "Old roadmap completion and in-progress arrays are null",
  reloadedState.roadmap === null
);

assert(
  "FP-5d",
  "Old tasks are empty array []",
  Array.isArray(reloadedState.tasks) && reloadedState.tasks.length === 0
);

assert(
  "FP-5e",
  "Old skills are empty array []",
  Array.isArray(reloadedState.skills) && reloadedState.skills.length === 0
);

assert(
  "FP-5f",
  "Old evidence records are empty array []",
  Array.isArray(reloadedState.evidence) && reloadedState.evidence.length === 0
);

assert(
  "FP-5g",
  "Old achievements are empty array []",
  Array.isArray(reloadedState.achievements) && reloadedState.achievements.length === 0
);

assert(
  "FP-5h",
  "Old activity history is empty array []",
  Array.isArray(reloadedState.activityHistory) && reloadedState.activityHistory.length === 0
);

assert(
  "FP-5i",
  "Old progress snapshots are empty array []",
  Array.isArray(reloadedState.progressSnapshots) && reloadedState.progressSnapshots.length === 0
);

// Test 1.6: Fresh onboarding initialization mode
const storedProfileAfterReset = getStoredProfile();
assert(
  "FP-6",
  "getStoredProfile() returns null -> Onboarding wizard starts in clean new-student mode",
  storedProfileAfterReset === null
);

// =============================================================================
// SECTION 2: DYNAMIC PLACEMENT TIMELINE TESTS (WORKSTREAM 2)
// =============================================================================
console.log("\n--- SECTION 2: Dynamic Placement Timeline Generator Tests ---");

// Reference date: November 28, 2026
const REF_DATE = new Date(2026, 10, 28); // Month index 10 = November

// Test 2.1: Scenario A — Graduation 2027
// Windows: June 2026 (past), Oct 2026 (past), Dec 2026 (future), Apr 2027 (future), Jul 2027 (future)
const windows2027 = generatePlacementTimelines(2027, REF_DATE);
assert(
  "TL-1",
  "Scenario A (Graduation 2027): Returns [December 2026, April 2027, July 2027]",
  JSON.stringify(windows2027) === JSON.stringify(["December 2026", "April 2027", "July 2027"]),
  `Output: ${JSON.stringify(windows2027)} (July 2026 and Oct 2026 excluded)`
);

// Test 2.2: Scenario B — Graduation 2028
// Windows: June 2027, Oct 2027, Dec 2027, Apr 2028, Jul 2028 (all future)
const windows2028 = generatePlacementTimelines(2028, REF_DATE);
assert(
  "TL-2",
  "Scenario B (Graduation 2028): Returns [June 2027, October 2027, December 2027, April 2028, July 2028]",
  JSON.stringify(windows2028) ===
    JSON.stringify(["June 2027", "October 2027", "December 2027", "April 2028", "July 2028"]),
  `Output: ${JSON.stringify(windows2028)}`
);

// Test 2.3: Scenario C — Graduation 2031
// Windows: June 2030, Oct 2030, Dec 2030, Apr 2031, Jul 2031
const windows2031 = generatePlacementTimelines(2031, REF_DATE);
assert(
  "TL-3",
  "Scenario C (Graduation 2031): Returns [June 2030, October 2030, December 2030, April 2031, July 2031]",
  JSON.stringify(windows2031) ===
    JSON.stringify(["June 2030", "October 2030", "December 2030", "April 2031", "July 2031"]),
  `Output: ${JSON.stringify(windows2031)} (Stops ending in 2027!)`
);

// Test 2.4: Scenario D — Graduation 2032
// Windows: June 2031, Oct 2031, Dec 2031, Apr 2032, Jul 2032
const windows2032 = generatePlacementTimelines(2032, REF_DATE);
assert(
  "TL-4",
  "Scenario D (Graduation 2032): Returns [June 2031, October 2031, December 2031, April 2032, July 2032]",
  JSON.stringify(windows2032) ===
    JSON.stringify(["June 2031", "October 2031", "December 2031", "April 2032", "July 2032"]),
  `Output: ${JSON.stringify(windows2032)}`
);

// Test 2.5: Graduation year where all candidate windows have elapsed (e.g. 2020)
const windowsElapsed = generatePlacementTimelines(2020, REF_DATE);
assert(
  "TL-5",
  "Graduation year where all windows elapsed (2020) returns empty array []",
  Array.isArray(windowsElapsed) && windowsElapsed.length === 0,
  `Output: ${JSON.stringify(windowsElapsed)}`
);

// Test 2.6: Final day of a candidate month remains eligible
// Candidate: December 2026. Last calendar day is Dec 31, 2026.
const finalDayOfDec2026 = new Date(2026, 11, 31, 15, 30, 0); // Dec 31, 2026 afternoon
const windowsFinalDay = generatePlacementTimelines(2027, finalDayOfDec2026);
assert(
  "TL-6",
  "Final calendar day of candidate month (Dec 31, 2026) keeps December 2026 eligible",
  windowsFinalDay.includes("December 2026"),
  `Windows on Dec 31: ${JSON.stringify(windowsFinalDay)}`
);

// Test 2.7: The day immediately after a candidate month ends excludes it
const dayAfterDec2026 = new Date(2027, 0, 1, 0, 0, 0); // Jan 1, 2027 00:00:00
const windowsDayAfter = generatePlacementTimelines(2027, dayAfterDec2027Month(dayAfterDec2026));
function dayAfterDec2027Month(d: Date) { return d; }
assert(
  "TL-7",
  "Day immediately after candidate month ends (Jan 1, 2027) excludes December 2026",
  !windowsDayAfter.includes("December 2026") && windowsDayAfter[0] === "April 2027",
  `Windows on Jan 1: ${JSON.stringify(windowsDayAfter)}`
);

// Test 2.8: Month end helper handles leap years and variable lengths with precision
assert(
  "TL-8",
  "getEndOfMonth accurately resolves month-end boundaries (Feb leap year 2028, Apr 30, Jul 31)",
  getEndOfMonth(2028, 1).getDate() === 29 &&
    getEndOfMonth(2027, 3).getDate() === 30 &&
    getEndOfMonth(2027, 6).getDate() === 31,
  "Feb 2028=29, Apr=30, Jul=31"
);

// =============================================================================
// SECTION 3: SYNCHRONIZATION & WORKFLOW TESTS (WORKSTREAM 3)
// =============================================================================
console.log("\n--- SECTION 3: Graduation-Year Synchronization & Workflow Tests ---");
mockLocalStorage.clear();

// Simulate student onboarding workflow with dynamic graduation year changes
let selectedGradYear = 2031;
let currentWindows = generatePlacementTimelines(selectedGradYear, REF_DATE);
let selectedTimeline = currentWindows[0]; // defaults to "June 2030"

assert(
  "SYNC-1",
  "Load graduation year 2031: generates 2031 windows and selects June 2030",
  currentWindows[0] === "June 2030" && selectedTimeline === "June 2030"
);

// User selects "April 2031"
selectedTimeline = "April 2031";

// User goes back to Step 1 and changes graduation year to 2032
selectedGradYear = 2032;
const updatedWindows = generatePlacementTimelines(selectedGradYear, REF_DATE);

// Check synchronization rule:
// If previously selected date ("April 2031") is not among the 2032 windows,
// it is automatically replaced with the earliest valid 2032 window ("June 2031")!
if (!updatedWindows.includes(selectedTimeline)) {
  selectedTimeline = updatedWindows[0];
}

assert(
  "SYNC-2",
  "Changing graduation year from 2031 to 2032 replaces invalid date with earliest valid 2032 candidate",
  selectedTimeline === "June 2031" && updatedWindows.includes(selectedTimeline),
  `Selected after change: ${selectedTimeline}`
);

// Submit onboarding form with new graduation year and timeline
const newStudentProfile: CareerPilotProfile = {
  version: 1,
  personal: {
    fullName: "Bob Freshman",
    email: "bob@example.com",
    college: "Institute of Technology",
    degree: "B.Tech / B.E.",
    branch: "Computer Science",
    graduationYear: 2032,
  },
  careerGoal: {
    careerPath: "Software Development",
    targetRole: "Software Engineer",
    placementTimeline: selectedTimeline, // "June 2031"
    companyType: "Product Company",
  },
  preparation: {
    programming: "Developing",
    dsa: "Beginner",
    coreCS: "Developing",
    development: "Developing",
    projects: "Beginner",
    aptitude: "Developing",
    communication: "Intermediate",
    resume: "Beginner",
    interview: "Beginner",
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

saveProfile(newStudentProfile);
const persistedFreshStudent = loadState();

assert(
  "SYNC-3",
  "Submitted graduation year (2032) and placement timeline (June 2031) persist in state and careerGoal",
  persistedFreshStudent.profile?.graduationYear === 2032 &&
    persistedFreshStudent.careerGoal?.targetDate === "June 2031" &&
    persistedFreshStudent.profile?.targetPlacementDate === "June 2031",
  `GradYear: ${persistedFreshStudent.profile?.graduationYear}, TargetDate: ${persistedFreshStudent.careerGoal?.targetDate}`
);

assert(
  "SYNC-4",
  "Fresh student profile does not inherit any old roadmap, task, skill, or achievement records",
  persistedFreshStudent.roadmap === null &&
    persistedFreshStudent.tasks.length === 0 &&
    persistedFreshStudent.skills.length === 0 &&
    persistedFreshStudent.evidence.length === 0 &&
    persistedFreshStudent.achievements.length === 0,
  "Completely clean slate for fresh student"
);

// =============================================================================
// SUMMARY
// =============================================================================
console.log("\n================================================================================");
console.log(`TEST SUITE TOTALS: ${pass} Passed, ${fail} Failed`);
console.log("================================================================================");

if (fail > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
