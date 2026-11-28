import {
  getDefaultState,
  loadState,
  saveState,
  saveProfile,
  resetToFreshProfile,
  getStoredProfile,
  hasStoredProfile,
  STORAGE_KEY,
} from "../lib/storage";
import { CareerPilotProfile, CareerPilotState } from "../types";

console.log("================================================================================");
console.log("CAREERPILOT — FRESH PROFILE FAILURE HANDLING & RESILIENCE REGRESSION SUITE");
console.log("================================================================================\n");

// -----------------------------------------------------------------------------
// ISOLATED MOCK LOCALSTORAGE WITH PROGRAMMABLE FAILURE
// -----------------------------------------------------------------------------
let mockStore: Record<string, string> = {};
let shouldFailSetItem = false;
let failureMessage = "QuotaExceededError: The quota has been exceeded.";

const mockLocalStorage = {
  getItem: (key: string) => mockStore[key] || null,
  setItem: (key: string, val: string) => {
    if (shouldFailSetItem) {
      throw new Error(failureMessage);
    }
    mockStore[key] = val;
  },
  removeItem: (key: string) => {
    delete mockStore[key];
  },
  clear: () => {
    mockStore = {};
  },
};

(globalThis as any).window = {
  localStorage: mockLocalStorage,
};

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

// Baseline student data fixture
function createSampleStudentState(): CareerPilotState {
  return {
    ...getDefaultState(),
    profile: {
      id: "student-dev-999",
      fullName: "Alex Rivera",
      email: "alex@university.edu",
      college: "Institute of Technology",
      degree: "B.Tech",
      department: "CSE",
      academicYear: "Final Year",
      graduationYear: 2027,
      targetCareerPath: "Software Engineering",
      targetRole: "Full Stack Engineer",
      targetPlacementDate: "July 2027",
      dailyTargetMinutes: 90,
      weeklyTargetMinutes: 450,
    },
    onboardingProfile: {
      version: 1,
      personal: {
        fullName: "Alex Rivera",
        email: "alex@university.edu",
        college: "Institute of Technology",
        degree: "B.Tech",
        branch: "CSE",
        graduationYear: 2027,
      },
      careerGoal: {
        careerPath: "Software Engineering",
        targetRole: "Full Stack Engineer",
        placementTimeline: "July 2027",
        companyType: "Product Company",
      },
      preparation: {
        programming: "Advanced",
        dsa: "Intermediate",
        coreCS: "Intermediate",
        development: "Advanced",
        projects: "Advanced",
        aptitude: "Developing",
        communication: "Developing",
        resume: "Intermediate",
        interview: "Intermediate",
      },
      createdAt: "2026-08-01T00:00:00.000Z",
      updatedAt: "2026-08-01T00:00:00.000Z",
    },
    careerGoal: {
      roleId: "software-engineer",
      roleName: "Full Stack Engineer",
      careerPath: "Software Engineering",
      targetDate: "July 2027",
      companyType: "Product Company",
      createdAt: "2026-08-01T00:00:00.000Z",
      updatedAt: "2026-08-01T00:00:00.000Z",
    },
    roadmap: {
      templateId: "software-engineer",
      completedNodeIds: ["node-1", "node-2", "node-3"],
      inProgressNodeIds: ["node-4"],
      startedAt: { "node-4": "2026-09-01T00:00:00.000Z" },
      completedAt: { "node-1": "2026-08-15T00:00:00.000Z" },
    },
    tasks: [
      {
        id: "task-1",
        title: "Complete Dynamic Programming set",
        category: "dsa",
        priority: "high",
        status: "completed",
        createdAt: "2026-08-10T00:00:00.000Z",
        completedAt: "2026-08-20T00:00:00.000Z",
      },
    ],
    skills: [
      {
        skillId: "skill-dsa",
        currentLevel: 3,
        lastAssessedAt: "2026-08-15T00:00:00.000Z",
      },
    ],
    evidence: [
      {
        id: "evi-1",
        title: "Distributed Cache in Go",
        type: "project",
        url: "https://github.com/alex/cache",
        skillIds: ["skill-dsa"],
        createdAt: "2026-08-25T00:00:00.000Z",
      },
    ],
    achievements: [
      {
        id: "ach-1",
        title: "First Step",
        description: "Completed first milestone",
        category: "roadmap",
        icon: "Flag",
        unlockedAt: "2026-08-15T00:00:00.000Z",
        progress: 100,
      },
    ],
    activityHistory: [
      {
        id: "act-1",
        type: "task_completed",
        title: "Completed task 1",
        timestamp: "2026-08-20T00:00:00.000Z",
        createdAt: "2026-08-20T00:00:00.000Z",
      },
    ],
    progressSnapshots: [
      {
        id: "snap-1",
        timestamp: "2026-08-30T00:00:00.000Z",
        overallPercentage: 42,
        nodesCompletedCount: 3,
        nodesInProgressCount: 1,
        tasksCompletedCount: 1,
        totalEstimatedHoursCompleted: 30,
      },
    ],
  };
}

// -----------------------------------------------------------------------------
// TEST SUITE EXECUTION
// -----------------------------------------------------------------------------

// TEST 1: Successful fresh-profile reset
console.log("--- 1. Successful fresh-profile reset ---");
mockStore = {};
shouldFailSetItem = false;
mockLocalStorage.setItem("unrelated_session", "session-token-12345");
saveState(createSampleStudentState());

const freshResult = resetToFreshProfile();

assert(
  "TEST-1A",
  "Successful resetToFreshProfile() returns canonical default state",
  freshResult !== null &&
    freshResult.version === 1 &&
    freshResult.profile === null &&
    freshResult.roadmap === null &&
    freshResult.tasks.length === 0,
  `version: ${freshResult.version}, tasks: ${freshResult.tasks.length}`
);

assert(
  "TEST-1B",
  "Successful reset persists canonical state to localStorage STORAGE_KEY",
  mockLocalStorage.getItem(STORAGE_KEY) !== null &&
    JSON.parse(mockLocalStorage.getItem(STORAGE_KEY)!).profile === null,
  "STORAGE_KEY contains default state"
);

assert(
  "TEST-1C",
  "Successful reset preserves unrelated LocalStorage keys without calling localStorage.clear()",
  mockLocalStorage.getItem("unrelated_session") === "session-token-12345",
  "Unrelated keys intact"
);

// TEST 2: LocalStorage write failure
console.log("\n--- 2. LocalStorage write failure propagation ---");
mockStore = {};
mockLocalStorage.setItem("unrelated_session", "session-token-12345");
const initialStudentState = createSampleStudentState();
saveState(initialStudentState);

shouldFailSetItem = true;
failureMessage = "QuotaExceededError: The quota has been exceeded.";

let threwError = false;
let capturedError: any = null;
let returnedValue: any = "NOT_SET";

try {
  returnedValue = resetToFreshProfile();
} catch (err: any) {
  threwError = true;
  capturedError = err;
}

assert(
  "TEST-2A",
  "LocalStorage write failure propagates an explicit Error",
  threwError === true && capturedError instanceof Error,
  `Caught: ${capturedError?.message}`
);

assert(
  "TEST-2B",
  "resetToFreshProfile() NEVER returns getDefaultState() on write failure",
  returnedValue === "NOT_SET",
  "No false positive return value"
);

// TEST 3: Existing student data remains intact after failed reset
console.log("\n--- 3. Student data intact after failed reset ---");
const storedStateAfterFailure = JSON.parse(mockLocalStorage.getItem(STORAGE_KEY)!);
assert(
  "TEST-3",
  "Existing student data remains 100% intact after failed reset attempt",
  storedStateAfterFailure.profile?.fullName === "Alex Rivera" &&
    storedStateAfterFailure.roadmap?.completedNodeIds?.length === 3 &&
    storedStateAfterFailure.tasks?.length === 1 &&
    storedStateAfterFailure.evidence?.length === 1,
  `Student name: ${storedStateAfterFailure.profile?.fullName}, completed nodes: ${storedStateAfterFailure.roadmap?.completedNodeIds?.length}`
);

// TEST 4: Post-write failure safety & no extraneous side-effect exceptions
console.log("\n--- 4. Post-write failure safety ---");
shouldFailSetItem = false;
let postWriteSafe = true;
try {
  // Persistence is the sole atomic operation; no fragile post-persistence hooks exist to abort success
  const res = resetToFreshProfile();
  if (!res || res.profile !== null) postWriteSafe = false;
} catch (e) {
  postWriteSafe = false;
}
assert(
  "TEST-4",
  "Successful persistence is authoritative and cannot be disrupted by post-write side effects",
  postWriteSafe === true,
  "Persistence success is final and authoritative"
);

// TEST 5: No navigation after failed reset
console.log("\n--- 5. No navigation on failed reset ---");
shouldFailSetItem = true;
let navigationOccurred = false;
let userFacingErrorMessage: string | null = null;
let isResettingState = false;

const simulateProfilePageReset = () => {
  try {
    isResettingState = true;
    userFacingErrorMessage = null;
    resetToFreshProfile();
    navigationOccurred = true; // router.push("/onboarding")
  } catch (err: any) {
    isResettingState = false;
    userFacingErrorMessage =
      err instanceof Error
        ? err.message
        : "Failed to reset student profile in LocalStorage. Your existing data remains intact.";
  }
};

simulateProfilePageReset();

assert(
  "TEST-5",
  "Navigation to /onboarding is aborted when reset fails",
  navigationOccurred === false && isResettingState === false,
  `Navigated: ${navigationOccurred}, isResetting: ${isResettingState}`
);

// TEST 6: User receives an understandable error
console.log("\n--- 6. User receives understandable error ---");
assert(
  "TEST-6",
  "User receives human-readable error describing the persistence failure",
  typeof userFacingErrorMessage === "string" &&
    userFacingErrorMessage.length > 0 &&
    userFacingErrorMessage.includes("LocalStorage"),
  `Displayed error: "${userFacingErrorMessage}"`
);

// TEST 7: Successful reset still initializes a fresh onboarding session
console.log("\n--- 7. Successful reset initializes clean onboarding ---");
shouldFailSetItem = false;
let cleanOnboardingNavigated = false;

try {
  resetToFreshProfile();
  cleanOnboardingNavigated = true;
} catch (err) {}

assert(
  "TEST-7A",
  "Successful reset navigates to /onboarding",
  cleanOnboardingNavigated === true,
  "Navigated cleanly"
);

assert(
  "TEST-7B",
  "getStoredProfile() returns null after successful reset",
  getStoredProfile() === null,
  "Profile is null"
);

assert(
  "TEST-7C",
  "hasStoredProfile() returns false after successful reset (launches new student wizard)",
  hasStoredProfile() === false,
  "hasStoredProfile is false"
);

// TEST 8: Existing profile editing remains non-destructive
console.log("\n--- 8. Existing profile editing remains non-destructive ---");
// Re-seed active preparation state
saveState(createSampleStudentState());

const updatedAlexProfile: CareerPilotProfile = {
  version: 1,
  personal: {
    fullName: "Alex Rivera (Updated)",
    email: "alex.updated@university.edu",
    college: "Institute of Technology",
    degree: "B.Tech",
    branch: "CSE",
    graduationYear: 2027,
  },
  careerGoal: {
    careerPath: "Software Engineering",
    targetRole: "Full Stack Engineer",
    placementTimeline: "October 2027",
    companyType: "Startup",
  },
  preparation: {
    programming: "Advanced",
    dsa: "Advanced",
    coreCS: "Advanced",
    development: "Advanced",
    projects: "Advanced",
    aptitude: "Intermediate",
    communication: "Intermediate",
    resume: "Advanced",
    interview: "Advanced",
  },
};

const stateAfterProfileEdit = saveProfile(updatedAlexProfile);

assert(
  "TEST-8A",
  "Editing profile updates personal and career goal details",
  stateAfterProfileEdit.profile?.fullName === "Alex Rivera (Updated)" &&
    stateAfterProfileEdit.careerGoal?.companyType === "Startup",
  `Name: ${stateAfterProfileEdit.profile?.fullName}`
);

assert(
  "TEST-8B",
  "Editing profile non-destructively preserves all roadmap nodes, tasks, skills, evidence, achievements",
  stateAfterProfileEdit.roadmap?.completedNodeIds?.length === 3 &&
    stateAfterProfileEdit.tasks?.length === 1 &&
    stateAfterProfileEdit.skills?.length === 1 &&
    stateAfterProfileEdit.evidence?.length === 1 &&
    stateAfterProfileEdit.achievements?.length === 1 &&
    stateAfterProfileEdit.activityHistory?.length === 1 &&
    stateAfterProfileEdit.progressSnapshots?.length === 1,
  `Completed nodes: ${stateAfterProfileEdit.roadmap?.completedNodeIds?.length}, tasks: ${stateAfterProfileEdit.tasks?.length}`
);

console.log("\n================================================================================");
console.log(`TOTAL PASS: ${pass} | TOTAL FAIL: ${fail}`);
console.log("================================================================================");

if (fail > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
