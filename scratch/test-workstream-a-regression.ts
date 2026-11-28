import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE, getFallbackTemplate } from "../data/roadmap-templates";
import { calculateDerivedRoadmap, deriveNodeStatus } from "../lib/roadmap";
import {
  getDefaultState,
  loadState,
  saveState,
  startRoadmapNode,
  completeRoadmapNode,
  reopenRoadmapNode,
  resolveRoadmapTemplateForState,
} from "../lib/storage";
import { CareerPilotState } from "../types";

console.log("================================================================================");
console.log("CAREERPILOT — WORKSTREAM A: ROADMAP MUTATION INTEGRITY REGRESSION SUITE");
console.log("================================================================================\n");

// Setup isolated synthetic in-memory storage mock
const mockStorageStore: Record<string, string> = {};

const mockLocalStorage = {
  getItem: (key: string) => mockStorageStore[key] || null,
  setItem: (key: string, value: string) => {
    mockStorageStore[key] = value;
  },
  removeItem: (key: string) => {
    delete mockStorageStore[key];
  },
  clear: () => {
    Object.keys(mockStorageStore).forEach((k) => delete mockStorageStore[k]);
  },
};

// Bind to global window so isStorageAvailable() returns true in Node.js
(globalThis as any).window = {
  localStorage: mockLocalStorage,
};

let passCount = 0;
let failCount = 0;

function assertTest(testNum: number, name: string, condition: boolean, detail: string = "") {
  if (condition) {
    passCount++;
    console.log(`[PASS] Test ${testNum}: ${name} ${detail ? `-> ${detail}` : ""}`);
  } else {
    failCount++;
    console.error(`[FAIL] Test ${testNum}: ${name} ${detail ? `-> ${detail}` : ""}`);
  }
}

// -----------------------------------------------------------------------------
// SETUP BASELINE STATE
// -----------------------------------------------------------------------------
function resetToBaseline(extraCompleted: string[] = []): CareerPilotState {
  mockLocalStorage.clear();
  const state: CareerPilotState = {
    ...getDefaultState(),
    roadmap: {
      templateId: "software-engineer",
      completedNodeIds: [
        "se-found-prog",
        "se-found-vars",
        "se-found-funcs",
        "se-found-debug",
        "se-dsa-complexity",
        ...extraCompleted,
      ],
      inProgressNodeIds: [],
      startedAt: {},
      completedAt: {},
    },
    activityHistory: [],
  };
  saveState(state);
  return state;
}

// -----------------------------------------------------------------------------
// TEST 1: Start available node -> Accepted
// -----------------------------------------------------------------------------
resetToBaseline();
// 'se-dsa-arrays' requires 'se-dsa-complexity' which is completed. So 'se-dsa-arrays' is available.
const state1 = startRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
assertTest(
  1,
  "Start available node -> Accepted",
  Boolean(
    state1.roadmap?.inProgressNodeIds?.includes("se-dsa-arrays") &&
      state1.roadmap?.startedAt?.["se-dsa-arrays"] &&
      state1.activityHistory.some((a) => a.nodeId === "se-dsa-arrays" && a.type === "roadmap_node_started")
  ),
  `inProgress: ${JSON.stringify(state1.roadmap?.inProgressNodeIds)}`
);

// -----------------------------------------------------------------------------
// TEST 2: Start locked node -> Rejected
// -----------------------------------------------------------------------------
// 'se-dsa-stacks-queues' requires 'se-dsa-linked-lists' which is NOT completed.
const initialActHistoryLen = state1.activityHistory.length;
const state2 = startRoadmapNode("se-dsa-stacks-queues", "Stacks & Queues");
assertTest(
  2,
  "Start locked node -> Rejected",
  Boolean(
    !state2.roadmap?.inProgressNodeIds?.includes("se-dsa-stacks-queues") &&
      state2.activityHistory.length === initialActHistoryLen &&
      !state2.roadmap?.startedAt?.["se-dsa-stacks-queues"]
  ),
  `Rejected without state change or activity record`
);

// -----------------------------------------------------------------------------
// TEST 3: Complete available node -> Existing supported behavior preserved
// -----------------------------------------------------------------------------
resetToBaseline();
// 'se-dsa-arrays' is available (not in-progress). Complete it directly.
const state3 = completeRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
assertTest(
  3,
  "Complete available node -> Existing supported behavior preserved (Accepted)",
  Boolean(
    state3.roadmap?.completedNodeIds?.includes("se-dsa-arrays") &&
      !state3.roadmap?.inProgressNodeIds?.includes("se-dsa-arrays") &&
      state3.roadmap?.completedAt?.["se-dsa-arrays"] &&
      state3.activityHistory.some((a) => a.nodeId === "se-dsa-arrays" && a.type === "roadmap_node_completed")
  ),
  `Completed directly from available status`
);

// -----------------------------------------------------------------------------
// TEST 4: Complete in-progress node -> Accepted
// -----------------------------------------------------------------------------
resetToBaseline();
startRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
const state4 = completeRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
assertTest(
  4,
  "Complete in-progress node -> Accepted",
  Boolean(
    state4.roadmap?.completedNodeIds?.includes("se-dsa-arrays") &&
      !state4.roadmap?.inProgressNodeIds?.includes("se-dsa-arrays") &&
      state4.roadmap?.completedAt?.["se-dsa-arrays"]
  ),
  `Removed from in-progress, added to completed`
);

// -----------------------------------------------------------------------------
// TEST 5: Complete locked node -> Rejected
// -----------------------------------------------------------------------------
resetToBaseline();
const beforeLockedCompleteState = loadState();
const state5 = completeRoadmapNode("se-dsa-stacks-queues", "Stacks & Queues");
assertTest(
  5,
  "Complete locked node -> Rejected",
  Boolean(
    !state5.roadmap?.completedNodeIds?.includes("se-dsa-stacks-queues") &&
      state5.activityHistory.length === beforeLockedCompleteState.activityHistory.length
  ),
  `Rejected; completedNodeIds untouched`
);

// -----------------------------------------------------------------------------
// TEST 6: Start nonexistent node -> Rejected
// -----------------------------------------------------------------------------
resetToBaseline();
const beforeNonexistentStart = loadState();
const state6 = startRoadmapNode("fake-bogus-node-1234", "Fake Node");
assertTest(
  6,
  "Start nonexistent node -> Rejected",
  Boolean(
    !state6.roadmap?.inProgressNodeIds?.includes("fake-bogus-node-1234") &&
      state6.activityHistory.length === beforeNonexistentStart.activityHistory.length
  ),
  `Rejected; unknown ID rejected`
);

// -----------------------------------------------------------------------------
// TEST 7: Complete nonexistent node -> Rejected
// -----------------------------------------------------------------------------
resetToBaseline();
const beforeNonexistentComplete = loadState();
const state7 = completeRoadmapNode("fake-bogus-node-9999", "Fake Node");
assertTest(
  7,
  "Complete nonexistent node -> Rejected",
  Boolean(
    !state7.roadmap?.completedNodeIds?.includes("fake-bogus-node-9999") &&
      state7.activityHistory.length === beforeNonexistentComplete.activityHistory.length
  ),
  `Rejected; unknown ID rejected`
);

// -----------------------------------------------------------------------------
// TEST 8: Complete node with multiple unmet prerequisites -> Rejected
// -----------------------------------------------------------------------------
resetToBaseline();
// Let's test a deep node like 'se-dsa-trees' which requires 'se-dsa-stacks-queues'
// which in turn requires 'se-dsa-linked-lists' which in turn requires 'se-dsa-arrays'.
const state8 = completeRoadmapNode("se-dsa-trees", "Binary Trees & BSTs");
assertTest(
  8,
  "Complete node with multiple unmet prerequisites -> Rejected",
  Boolean(!state8.roadmap?.completedNodeIds?.includes("se-dsa-trees")),
  `Multiple upstream prerequisites missing; rejected`
);

// -----------------------------------------------------------------------------
// TEST 9: Complete after satisfying all prerequisites -> Accepted
// -----------------------------------------------------------------------------
resetToBaseline();
// Chain: arrays -> linked-lists -> stacks-queues
completeRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
completeRoadmapNode("se-dsa-linked-lists", "Linked Lists");
const state9 = completeRoadmapNode("se-dsa-stacks-queues", "Stacks & Queues");
assertTest(
  9,
  "Complete after satisfying all prerequisites -> Accepted",
  Boolean(
    state9.roadmap?.completedNodeIds?.includes("se-dsa-arrays") &&
      state9.roadmap?.completedNodeIds?.includes("se-dsa-linked-lists") &&
      state9.roadmap?.completedNodeIds?.includes("se-dsa-stacks-queues")
  ),
  `All prerequisites met in chain; successfully accepted`
);

// -----------------------------------------------------------------------------
// TEST 10: Repeat completion call -> No duplicate IDs or inconsistent timestamps
// -----------------------------------------------------------------------------
const timestampBefore = state9.roadmap?.completedAt?.["se-dsa-stacks-queues"];
const completedCountBefore = state9.roadmap?.completedNodeIds?.length;
const actHistoryLenBefore = state9.activityHistory.length;

// Repeat complete call
const state10 = completeRoadmapNode("se-dsa-stacks-queues", "Stacks & Queues");
const completedCountAfter = state10.roadmap?.completedNodeIds?.length;
const timestampAfter = state10.roadmap?.completedAt?.["se-dsa-stacks-queues"];
const actHistoryLenAfter = state10.activityHistory.length;

assertTest(
  10,
  "Repeat completion call -> Idempotent, no duplicate IDs or overwritten timestamps",
  Boolean(
    completedCountBefore === completedCountAfter &&
      timestampBefore === timestampAfter &&
      actHistoryLenBefore === actHistoryLenAfter &&
      state10.roadmap?.completedNodeIds?.filter((id) => id === "se-dsa-stacks-queues").length === 1
  ),
  `Count: ${completedCountAfter}, Timestamp preserved, No duplicate activity`
);

// -----------------------------------------------------------------------------
// TEST 11: Rejected mutation -> No unintended activity log or persistence changes
// -----------------------------------------------------------------------------
resetToBaseline();
const snapshotJson = JSON.stringify(loadState());
// Attempt invalid operations
startRoadmapNode("se-dsa-trees", "Trees"); // locked
completeRoadmapNode("se-dsa-trees", "Trees"); // locked
startRoadmapNode("nonexistent-node", "None"); // non-existent
completeRoadmapNode("nonexistent-node", "None"); // non-existent
const postRejectionsJson = JSON.stringify(loadState());

assertTest(
  11,
  "Rejected mutation -> Zero persistence or activity history changes",
  snapshotJson === postRejectionsJson,
  `Stored state is byte-for-byte identical`
);

// -----------------------------------------------------------------------------
// TEST 12: Valid completion and reload -> Completion persists
// -----------------------------------------------------------------------------
resetToBaseline();
completeRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
const reloadedState12 = loadState();
assertTest(
  12,
  "Valid completion and reload -> Completion persists",
  Boolean(
    reloadedState12.roadmap?.completedNodeIds?.includes("se-dsa-arrays") &&
      typeof reloadedState12.roadmap?.completedAt?.["se-dsa-arrays"] === "string"
  ),
  `Timestamp: ${reloadedState12.roadmap?.completedAt?.["se-dsa-arrays"]}`
);

// -----------------------------------------------------------------------------
// TEST 13: Reopen prerequisite -> Existing dependent-status behavior preserved
// -----------------------------------------------------------------------------
resetToBaseline();
// Complete arrays, sorting (dependent), and linked-lists (dependent)
completeRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
completeRoadmapNode("se-dsa-sorting", "Sorting Algorithms");
// Note: linked-lists is left uncompleted

// Now reopen prerequisite: arrays
reopenRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
const reloadedState13 = loadState();
const template = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE;
const derived13 = calculateDerivedRoadmap(template, reloadedState13.roadmap);

const arraysNode = derived13.stages[2].nodes.find((n) => n.id === "se-dsa-arrays");
const sortingNode = derived13.stages[2].nodes.find((n) => n.id === "se-dsa-sorting");
const linkedListsNode = derived13.stages[2].nodes.find((n) => n.id === "se-dsa-linked-lists");

assertTest(
  13,
  "Reopen prerequisite -> Existing dependent-status behavior preserved",
  Boolean(
    // Prerequisite itself is reopened (in-progress)
    arraysNode?.status === "in-progress" &&
      // Already completed downstream milestone (sorting) remains completed
      sortingNode?.status === "completed" &&
      // Uncompleted downstream milestone (linked-lists) transitions back to locked
      linkedListsNode?.status === "locked" &&
      linkedListsNode?.unmetPrerequisites.includes("se-dsa-arrays")
  ),
  `Arrays: ${arraysNode?.status}, Sorting: ${sortingNode?.status}, Linked Lists: ${linkedListsNode?.status}`
);

// -----------------------------------------------------------------------------
// BONUS TESTS: Template Resolution Precedence & Downstream Reopening
// -----------------------------------------------------------------------------
console.log("\n--- Precedence & Downstream Reopening Regression Tests ---");

// Test 14: Role-based template resolution for non-SE role
const nonSeState: CareerPilotState = {
  ...getDefaultState(),
  careerGoal: {
    targetRole: "Data Analyst",
    roleId: "data-analyst",
    targetTimeline: "Dec 2027",
    weeklyHours: 15,
  },
};
const resolvedTemplate = resolveRoadmapTemplateForState(nonSeState);
assertTest(
  14,
  "resolveRoadmapTemplateForState resolves Fallback template for non-SE role",
  resolvedTemplate.id === "general-placement-foundation",
  `Template ID: ${resolvedTemplate.id}`
);

// Test 15: SDE career goal + explicit Fallback template ID -> Explicit template ID takes precedence
const sdeStateWithExplicitFallback: CareerPilotState = {
  ...getDefaultState(),
  careerGoal: {
    roleId: "software-engineer",
    roleName: "Software Engineer",
    careerPath: "Software Development",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
};
const resExplicitFallback = resolveRoadmapTemplateForState(sdeStateWithExplicitFallback, "general-placement-foundation");
assertTest(
  15,
  "SDE career goal + explicit Fallback template ID -> Explicit template ID takes top precedence",
  resExplicitFallback.id === "general-placement-foundation",
  `Template ID: ${resExplicitFallback.id}`
);

// Test 16: No career goal + explicit Fallback ID -> Resolves Fallback template
const noGoalWithExplicitFallback: CareerPilotState = {
  ...getDefaultState(),
  careerGoal: null,
};
const resNoGoalFallback = resolveRoadmapTemplateForState(noGoalWithExplicitFallback, "general-placement-foundation");
assertTest(
  16,
  "No career goal + explicit Fallback ID -> Resolves Fallback template",
  resNoGoalFallback.id === "general-placement-foundation",
  `Template ID: ${resNoGoalFallback.id}`
);

// Test 17: SDE career goal + conflicting persisted template ID + no explicit ID -> Authoritative career goal wins
const sdeWithConflictingPersisted: CareerPilotState = {
  ...getDefaultState(),
  careerGoal: {
    roleId: "software-engineer",
    roleName: "Software Engineer",
    careerPath: "Software Development",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  roadmap: {
    templateId: "general-placement-foundation", // stale persisted template
    completedNodeIds: [],
    inProgressNodeIds: [],
    startedAt: {},
    completedAt: {},
  },
};
const resGoalVsPersisted = resolveRoadmapTemplateForState(sdeWithConflictingPersisted, undefined);
assertTest(
  17,
  "SDE career goal + conflicting persisted template ID -> Authoritative career goal wins",
  resGoalVsPersisted.id === "software-engineer",
  `Template ID: ${resGoalVsPersisted.id}`
);

// Test 18: Downstream completed node remains completed when prerequisite is reopened (non-cascading policy)
resetToBaseline();
completeRoadmapNode("se-dsa-arrays", "Arrays & Vectors");
completeRoadmapNode("se-dsa-linked-lists", "Linked Lists");
completeRoadmapNode("se-dsa-stacks-queues", "Stacks & Queues");

// Reopen prerequisite: linked-lists
reopenRoadmapNode("se-dsa-linked-lists", "Linked Lists");
const stateAfterPrereqReopened = loadState();
const derivedAfterPrereqReopened = calculateDerivedRoadmap(SOFTWARE_ENGINEER_ROADMAP_TEMPLATE, stateAfterPrereqReopened.roadmap);
const stacksQueuesNode18 = derivedAfterPrereqReopened.stages[2].nodes.find((n) => n.id === "se-dsa-stacks-queues");

assertTest(
  18,
  "Downstream node (se-dsa-stacks-queues) REMAINS completed when prerequisite (se-dsa-linked-lists) is reopened",
  Boolean(
    stateAfterPrereqReopened.roadmap?.completedNodeIds?.includes("se-dsa-stacks-queues") &&
      stacksQueuesNode18?.status === "completed"
  ),
  `Status: ${stacksQueuesNode18?.status}`
);

// Test 19: Explicitly reopening downstream milestone succeeds without requiring prerequisites to be complete
reopenRoadmapNode("se-dsa-stacks-queues", "Stacks & Queues");
const stateAfterDownstreamReopened = loadState();

assertTest(
  19,
  "Explicitly reopening downstream milestone (se-dsa-stacks-queues) succeeds without requiring prerequisites to be complete",
  Boolean(
    !stateAfterDownstreamReopened.roadmap?.completedNodeIds?.includes("se-dsa-stacks-queues") &&
      stateAfterDownstreamReopened.roadmap?.inProgressNodeIds?.includes("se-dsa-stacks-queues")
  ),
  `Completed: ${JSON.stringify(stateAfterDownstreamReopened.roadmap?.completedNodeIds)}`
);

// Test 20: Once explicitly reopened, downstream milestone's derived status reflects unmet prerequisite (locked)
const derivedAfterDownstreamReopened = calculateDerivedRoadmap(SOFTWARE_ENGINEER_ROADMAP_TEMPLATE, stateAfterDownstreamReopened.roadmap);
const stacksQueuesNode20 = derivedAfterDownstreamReopened.stages[2].nodes.find((n) => n.id === "se-dsa-stacks-queues");

assertTest(
  20,
  "Once explicitly reopened, downstream milestone derived status evaluates to locked with unmet prerequisite",
  Boolean(
    stacksQueuesNode20?.status === "locked" &&
      stacksQueuesNode20?.unmetPrerequisites?.includes("se-dsa-linked-lists")
  ),
  `Status: ${stacksQueuesNode20?.status}, Unmet: ${JSON.stringify(stacksQueuesNode20?.unmetPrerequisites)}`
);

// -----------------------------------------------------------------------------
// SUMMARY
// -----------------------------------------------------------------------------
console.log("\n================================================================================");
console.log(`REGRESSION SUITE SUMMARY: ${passCount} Passed, ${failCount} Failed`);
console.log("================================================================================");

if (failCount > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
