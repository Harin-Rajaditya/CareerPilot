import { formatScoreOneDecimal, pluralize, pluralizeWithCount } from "../lib/formatters";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "../data/roadmap-templates";
import { calculatePlacementReadiness } from "../lib/readiness";
import { ACHIEVEMENT_DEFINITIONS } from "../data/achievement-definitions";
import { SOFTWARE_ENGINEER_SKILL_TEMPLATE } from "../data/skill-templates";
import { getDefaultState } from "../lib/storage";

console.log("=== FINAL POLISH REGRESSION SUITE ===");

// 1. Pluralization & Score Formatting
console.log("1. Checking formatters...");
if (formatScoreOneDecimal(78.432) !== "78.4") throw new Error("formatScoreOneDecimal failed: " + formatScoreOneDecimal(78.432));
if (formatScoreOneDecimal(80) !== "80.0") throw new Error("formatScoreOneDecimal failed: " + formatScoreOneDecimal(80));
if (pluralize(1, "gate", "gates") !== "gate") throw new Error("pluralize single failed");
if (pluralize(2, "gate", "gates") !== "gates") throw new Error("pluralize plural failed");
if (pluralize(0, "gate", "gates") !== "gates") throw new Error("pluralize zero failed");
if (pluralizeWithCount(1, "topic", "topics") !== "1 topic") throw new Error("pluralizeWithCount single failed");
if (pluralizeWithCount(3, "topic", "topics") !== "3 topics") throw new Error("pluralizeWithCount plural failed");
console.log("✓ Formatters verified.");

// 2. Achievements definitions copy & icon
console.log("2. Checking achievement definitions...");
const streakDef = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === "7-day-consistency");
if (!streakDef || !streakDef.description.includes("7-day streak")) {
  throw new Error("7-day-consistency description mismatch: " + streakDef?.description);
}
const interviewDef = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === "interview-ready");
if (!interviewDef || !interviewDef.description.includes("Interview Ready gate")) {
  throw new Error("interview-ready description mismatch: " + interviewDef?.description);
}
const skillBuilderDef = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === "skill-builder");
if (!skillBuilderDef || skillBuilderDef.icon !== "Layers") {
  throw new Error("skill-builder icon is not Layers: " + skillBuilderDef?.icon);
}
console.log("✓ Achievement definitions verified.");

// 3. Skill template typography: 'Component composition'
console.log("3. Checking skill templates typo fix...");
const reactSkill = SOFTWARE_ENGINEER_SKILL_TEMPLATE.skills.find((s) => s.id === "skill-frontend-framework");
if (!reactSkill || !reactSkill.description.includes("Component composition")) {
  throw new Error("Component composition description mismatch: " + reactSkill?.description);
}
console.log("✓ Skill template typography verified.");

// 4. Roadmap 100% completion priority actions & readiness recommendations
console.log("4. Checking priority actions with 100% roadmap completed...");
const defaultState = getDefaultState();
// Mark all roadmap nodes as completed
const allNodeIds = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.flatMap((s) => s.nodes.map((n) => n.id));
const completedRoadmapState = {
  ...defaultState,
  roadmap: {
    ...defaultState.roadmap,
    completedNodeIds: allNodeIds,
  },
};

const readinessWithCompletedRoadmap = calculatePlacementReadiness(completedRoadmapState);
const hasRoadmapRecommendation = readinessWithCompletedRoadmap.recommendations.some(
  (r) => r.type === "roadmap" || r.actionHref === "/roadmap"
);
if (hasRoadmapRecommendation) {
  throw new Error("Readiness engine recommended roadmap even when roadmap is 100% completed!");
}
console.log("✓ 100% roadmap completed recommendations verified.");

console.log("=== ALL POLISH TESTS PASSED SUCCESSFULLY ===");
