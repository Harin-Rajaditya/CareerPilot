import {
  CareerPilotState,
  DerivedSkill,
  DerivedRoadmap,
} from "@/types";
import {
  exportCareerPilotStateJson,
  downloadCareerPilotStateJson,
  ACHIEVEMENT_DEFINITIONS,
  ACHIEVEMENT_MAP,
} from "@/lib/achievements";
import { getSkillTemplate, deriveAllSkills, SKILL_LEVEL_NAMES } from "@/lib/skills";
import { getRoadmapTemplate, calculateDerivedRoadmap } from "@/lib/roadmap";
import { calculatePlacementReadiness } from "@/lib/readiness";
import { calculatePreparationProgress, calculateConsistencyAnalytics } from "@/lib/progress";

/**
 * Escapes a cell value for standard CSV compatibility.
 */
function escapeCsv(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return '""';
  const str = String(value);
  if (str.includes('"') || str.includes(",") || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return `"${str}"`;
}

/**
 * Generates a comprehensive, human-readable CSV representation of the student's career preparation state.
 * Guaranteed:
 * - Deterministic output
 * - Client-side execution
 * - Non-mutating
 * - Fully safe for empty or partial state
 */
export function exportCareerPilotStateCsv(state: CareerPilotState): string {
  const lines: string[] = [];

  // ==========================================
  // SECTION 1: STUDENT PROFILE & READINESS
  // ==========================================
  lines.push("CAREERPILOT STUDENT CAREER SUMMARY");
  lines.push("Export Date," + escapeCsv(new Date().toISOString()));
  lines.push("Full Name," + escapeCsv(state.profile?.fullName || "Not Specified"));
  lines.push("Email," + escapeCsv(state.profile?.email || "Not Specified"));
  lines.push("College," + escapeCsv(state.profile?.college || "Not Specified"));
  lines.push("Degree / Branch," + escapeCsv(`${state.profile?.degree || state.onboardingProfile?.personal?.degree || ""} ${state.profile?.department || state.onboardingProfile?.personal?.branch || ""}`.trim() || "Not Specified"));
  const targetRole =
    state.careerGoal?.roleName?.trim() ||
    state.profile?.targetRole?.trim() ||
    state.onboardingProfile?.careerGoal?.targetRole?.trim() ||
    undefined;
  lines.push("Target Role," + escapeCsv(targetRole || "Not Selected"));
  lines.push("Placement Timeline," + escapeCsv(state.careerGoal?.targetDate || state.profile?.targetPlacementDate || state.onboardingProfile?.careerGoal?.placementTimeline || "Not Specified"));

  const readiness = calculatePlacementReadiness(state);
  const progress = calculatePreparationProgress(state);
  const consistency = calculateConsistencyAnalytics(state.activityHistory || []);

  lines.push("Placement Readiness Score," + escapeCsv(targetRole
    ? readiness.hasNumericScore ? readiness.displayScore : "Not Available (<60% Evidence Coverage)"
    : "Not Calculated (Target Role Not Selected)"));
  lines.push("Placement Readiness Level," + escapeCsv(targetRole ? readiness.level : "Not Calculated (Target Role Not Selected)"));
  lines.push("Preparation Progress Score," + escapeCsv(progress.hasNumericScore ? `${progress.displayScore}%` : "In Progress"));
  lines.push("Preparation Progress Band," + escapeCsv(progress.bandLabel));
  lines.push("Current Streak (Days)," + escapeCsv(consistency.currentStreak));
  lines.push("Longest Streak (Days)," + escapeCsv(consistency.longestStreak));
  lines.push("");

  // ==========================================
  // SECTION 2: SKILLS INVENTORY & GAPS
  // ==========================================
  lines.push("SKILL COMPETENCY & GAP ANALYSIS");
  lines.push(["Skill ID", "Skill Name", "Category", "Required Level", "Current Level", "Skill Gap", "Status"].map(escapeCsv).join(","));

  if (targetRole) {
    const skillTemplate = getSkillTemplate(state.careerGoal?.roleId, targetRole);
    const derivedSkills = deriveAllSkills(skillTemplate, state.skills || []);

    for (const skill of derivedSkills) {
      lines.push([
        skill.id,
        skill.name,
        skill.category,
        `L${skill.requiredLevel} (${SKILL_LEVEL_NAMES[skill.requiredLevel] || ""})`,
        `L${skill.currentLevel} (${SKILL_LEVEL_NAMES[skill.currentLevel] || ""})`,
        skill.gap,
        skill.status,
      ].map(escapeCsv).join(","));
    }
  } else {
    lines.push("No target role selected; role-specific skills are not included.");
  }
  lines.push("");

  // ==========================================
  // SECTION 3: ROADMAP MILESTONES
  // ==========================================
  lines.push("CAREER ROADMAP PROGRESS");
  lines.push(["Stage", "Milestone ID", "Title", "Category", "Estimated Hours", "Status"].map(escapeCsv).join(","));

  if (targetRole) {
    const roadmapTemplate = getRoadmapTemplate(state.careerGoal?.roleId, targetRole);
    const derivedRoadmap = calculateDerivedRoadmap(roadmapTemplate, state.roadmap);

    for (const stage of derivedRoadmap.stages) {
      for (const node of stage.nodes) {
        lines.push([
          `Stage 0${stage.stageNumber}: ${stage.title}`,
          node.id,
          node.title,
          node.category,
          node.estimatedHours,
          node.status,
        ].map(escapeCsv).join(","));
      }
    }
  } else {
    lines.push("No target role selected; role-specific roadmap milestones are not included.");
  }
  lines.push("");

  // ==========================================
  // SECTION 4: PREPARATION TASKS
  // ==========================================
  lines.push("PREPARATION TASKS");
  lines.push(["Task ID", "Title", "Category", "Priority", "Status", "Due Date", "Created Date"].map(escapeCsv).join(","));

  const tasks = state.tasks || [];
  for (const t of tasks) {
    lines.push([
      t.id,
      t.title,
      t.category,
      t.priority,
      t.status,
      t.dueDate || "None",
      t.createdAt || "",
    ].map(escapeCsv).join(","));
  }
  lines.push("");

  // ==========================================
  // SECTION 5: ACHIEVEMENTS
  // ==========================================
  lines.push("CAREER ACTIVITY & ACHIEVEMENTS");
  lines.push(["Achievement ID", "Title", "Category", "Status", "Earned At"].map(escapeCsv).join(","));

  const earnedMap = new Map((state.achievements || []).map((a) => [a.achievementId, a.earnedAt]));
  for (const def of ACHIEVEMENT_DEFINITIONS) {
    const isEarned = earnedMap.has(def.id);
    lines.push([
      def.id,
      def.title,
      def.category,
      isEarned ? "Earned" : "Locked",
      isEarned ? earnedMap.get(def.id) || "Earned" : "Not Earned",
    ].map(escapeCsv).join(","));
  }
  lines.push("");

  // ==========================================
  // SECTION 6: ACTIVITY LOG HISTORY
  // ==========================================
  lines.push("ACTIVITY LOG HISTORY");
  lines.push(["Record ID", "Timestamp", "Type", "Title", "Metadata"].map(escapeCsv).join(","));

  const history = state.activityHistory || [];
  for (const item of history) {
    lines.push([
      item.id,
      item.timestamp || item.createdAt || "",
      item.type,
      item.title,
      (item as any).metadata ? JSON.stringify((item as any).metadata) : (item.description || ""),
    ].map(escapeCsv).join(","));
  }

  return lines.join("\r\n");
}

/**
 * Client-side browser download trigger for CSV export.
 */
export function downloadCareerPilotStateCsv(state: CareerPilotState): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  try {
    const csvString = exportCareerPilotStateCsv(state);
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().split("T")[0];
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `careerpilot-summary-${dateStr}.csv`);
    link.setAttribute("data-testid", "download-csv-link");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error("[export/csv] Failed to export CSV:", error);
    return false;
  }
}

export { exportCareerPilotStateJson, downloadCareerPilotStateJson };
