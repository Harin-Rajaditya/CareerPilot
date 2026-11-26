import {
  DerivedSkill,
  RoleSkillTemplate,
  SkillFilterTab,
  SkillGapStatus,
  SkillLevel,
  SkillProgress,
  SkillSortOption,
  SkillStatistics,
  SkillTemplate,
  StudentSkill,
  CareerPilotProfile,
} from "@/types";
import {
  ROLE_SKILL_TEMPLATES,
  SOFTWARE_ENGINEER_SKILL_TEMPLATE,
  getFallbackSkillTemplate,
} from "@/data/skill-templates";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "@/data/roadmap-templates";

export const SKILL_LEVELS: SkillLevel[] = [1, 2, 3, 4, 5];

export const SKILL_LEVEL_NAMES: Record<SkillLevel, string> = {
  1: "Beginner",
  2: "Basic",
  3: "Intermediate",
  4: "Advanced",
  5: "Interview Ready",
};

export const SKILL_LEVEL_DESCRIPTIONS: Record<SkillLevel, string> = {
  1: "Elementary familiarity; knows basic concepts but cannot yet build independently.",
  2: "Foundational working knowledge; can solve simple problems with documentation.",
  3: "Consistent competency; comfortably implements features and solves standard questions.",
  4: "Advanced fluency; produces optimized, clean solutions with deep conceptual nuance.",
  5: "Interview ready; articulates trade-offs effortlessly and excels in technical screens.",
};

export const SKILL_LEVEL_PERCENTAGES: Record<SkillLevel, number> = {
  1: 20,
  2: 40,
  3: 60,
  4: 80,
  5: 100,
};

export const SKILL_CATEGORIES = [
  "Programming",
  "DSA",
  "Core CS",
  "Development",
  "Databases",
  "Engineering",
  "Projects",
  "Placement",
] as const;

/**
 * Returns the human-readable label for a proficiency level.
 */
export function getSkillLevelName(level: SkillLevel): string {
  return SKILL_LEVEL_NAMES[level] || "Basic";
}

/**
 * Returns the visualization percentage (20% - 100%) for a proficiency level.
 * NOTE: This is for skill proficiency visualization ONLY, not Placement Readiness.
 */
export function getSkillLevelPercentage(level: SkillLevel): number {
  return SKILL_LEVEL_PERCENTAGES[level] || 40;
}

/**
 * Calculates skill gap between required and current levels.
 * Clamped to 0 minimum (negative gaps are never displayed).
 */
export function calculateSkillGap(
  requiredLevel: SkillLevel,
  currentLevel: SkillLevel
): number {
  return Math.max(0, requiredLevel - currentLevel);
}

/**
 * Derives the gap classification status based on the gap and proficiency.
 */
export function deriveSkillStatus(
  requiredLevel: SkillLevel,
  currentLevel: SkillLevel
): SkillGapStatus {
  if (currentLevel >= requiredLevel) {
    return "strong";
  }
  const gap = requiredLevel - currentLevel;
  if (gap === 1) {
    return "on_track";
  }
  if (gap === 2) {
    return "needs_improvement";
  }
  return "critical_gap";
}

import {
  classifyRole,
  APPROVED_SOFTWARE_ENGINEER_ALIASES,
} from "@/lib/role-resolution";

export { APPROVED_SOFTWARE_ENGINEER_ALIASES };

/**
 * Resolves the role-specific skill template based on a student's chosen career role.
 * Preserves the student's original role name via fallback when specialized templates don't exist.
 */
export function getSkillTemplate(
  roleId?: string,
  roleName?: string
): RoleSkillTemplate {
  const classification = classifyRole(roleId, roleName);

  if (classification.isSoftwareEngineer) {
    return SOFTWARE_ENGINEER_SKILL_TEMPLATE;
  }

  // Non-approved or specialized roles fall back to the General Placement Foundation template
  return getFallbackSkillTemplate(classification.displayRoleName);
}

/**
 * Derives a single skill combining static template metadata with student state.
 */
export function deriveSkill(
  template: SkillTemplate,
  studentSkill?: StudentSkill
): DerivedSkill {
  const currentLevel: SkillLevel = (studentSkill?.currentLevel || 2) as SkillLevel;
  const gap = calculateSkillGap(template.requiredLevel, currentLevel);
  const status = deriveSkillStatus(template.requiredLevel, currentLevel);

  return {
    id: template.id,
    name: template.name,
    category: template.category,
    description: template.description,
    requiredLevel: template.requiredLevel,
    currentLevel,
    gap,
    status,
    percentage: getSkillLevelPercentage(currentLevel),
    targetPercentage: getSkillLevelPercentage(template.requiredLevel),
    roadmapNodeIds: template.roadmapNodeIds,
    lastAssessedAt: studentSkill?.lastAssessedAt,
    isSelfAssessed: Boolean(studentSkill),
    notes: studentSkill?.notes,
  };
}

/**
 * Derives all skills in a template against the student's saved state.
 */
export function deriveAllSkills(
  template: RoleSkillTemplate,
  studentSkills?: (StudentSkill | SkillProgress)[] | null
): DerivedSkill[] {
  const studentMap = new Map<string, StudentSkill>();
  const list = Array.isArray(studentSkills) ? studentSkills : [];

  for (const s of list) {
    if (s && "currentLevel" in s) {
      studentMap.set(s.skillId, s as StudentSkill);
    } else if (s && "progress" in s) {
      // Legacy compatibility fallback if legacy SkillProgress existed
      const level = Math.min(5, Math.max(1, Math.round((s.progress / 100) * 5))) as SkillLevel;
      studentMap.set(s.id, {
        skillId: s.id,
        currentLevel: level,
      });
    }
  }

  return template.skills.map((skill) =>
    deriveSkill(skill, studentMap.get(skill.id))
  );
}

/**
 * Initializes student skill records safely for all template skills.
 * Guarantees no duplicate records and checks existing onboarding preparation ratings.
 */
export function initializeStudentSkills(
  template: RoleSkillTemplate,
  existingSkills?: (StudentSkill | SkillProgress)[] | null,
  onboardingProfile?: CareerPilotProfile | null
): StudentSkill[] {
  const studentMap = new Map<string, StudentSkill>();
  const list = Array.isArray(existingSkills) ? existingSkills : [];

  // Ingest existing student skills
  for (const s of list) {
    if (s && "skillId" in s) {
      studentMap.set(s.skillId, s as StudentSkill);
    }
  }

  const prep = onboardingProfile?.preparation;

  // Build full list for template
  const initialized: StudentSkill[] = [];
  const now = new Date().toISOString();

  for (const skill of template.skills) {
    if (studentMap.has(skill.id)) {
      initialized.push(studentMap.get(skill.id)!);
      continue;
    }

    // Determine initial level: check onboarding ratings where sensible
    let initialLevel: SkillLevel = 2; // Default to "Basic"

    const mapPrepLevel = (lvl?: string): SkillLevel => {
      switch (lvl) {
        case "Beginner":
          return 1;
        case "Developing":
          return 2;
        case "Intermediate":
          return 3;
        case "Advanced":
          return 4;
        default:
          return 2;
      }
    };

    // Deterministic 1:1 mapping: Only map onboarding ratings where the relationship
    // is explicitly defensible. Do not invent semantic equivalence, and do NOT copy
    // one category rating across all skills of that category (e.g. prep.development must
    // not make HTML, CSS, JS, React, Node, and APIs all Advanced).
    // All other competencies safely default to the approved neutral baseline: Level 2 (Basic).
    if (prep) {
      switch (skill.id) {
        case "skill-prog-fund":
          if (prep.programming) initialLevel = mapPrepLevel(prep.programming);
          break;
        case "skill-dsa-core":
          if (prep.dsa) initialLevel = mapPrepLevel(prep.dsa);
          break;
        case "skill-fullstack-project":
          if (prep.projects) initialLevel = mapPrepLevel(prep.projects);
          break;
        case "skill-aptitude":
          if (prep.aptitude) initialLevel = mapPrepLevel(prep.aptitude);
          break;
        case "skill-communication":
          if (prep.communication) initialLevel = mapPrepLevel(prep.communication);
          break;
        case "skill-resume":
          if (prep.resume) initialLevel = mapPrepLevel(prep.resume);
          break;
        case "skill-hr-interview":
          if (prep.interview) initialLevel = mapPrepLevel(prep.interview);
          break;
        default:
          // Unmapped skills remain at neutral Level 2 (Basic) until student-assessed
          initialLevel = 2;
          break;
      }
    }

    initialized.push({
      skillId: skill.id,
      currentLevel: initialLevel,
      lastAssessedAt: now,
    });
  }

  return initialized;
}

/**
 * Calculates derived summary statistics across the active skills.
 */
export function calculateSkillStatistics(
  derivedSkills: DerivedSkill[]
): SkillStatistics {
  let strong = 0;
  let onTrack = 0;
  let needsImprovement = 0;
  let criticalGaps = 0;
  let totalLevelSum = 0;
  let totalPercentageSum = 0;

  for (const skill of derivedSkills) {
    totalLevelSum += skill.currentLevel;
    totalPercentageSum += skill.percentage;

    switch (skill.status) {
      case "strong":
        strong++;
        break;
      case "on_track":
        onTrack++;
        break;
      case "needs_improvement":
        needsImprovement++;
        break;
      case "critical_gap":
        criticalGaps++;
        break;
    }
  }

  const total = derivedSkills.length;
  const averageLevel = total > 0 ? Number((totalLevelSum / total).toFixed(1)) : 0;
  const averagePercentage = total > 0 ? Math.round(totalPercentageSum / total) : 0;

  return {
    total,
    strong,
    onTrack,
    needsImprovement,
    criticalGaps,
    averageLevel,
    averagePercentage,
  };
}

/**
 * Filters derived skills according to active status tab, category, and search text.
 */
export function filterSkills(
  skills: DerivedSkill[],
  options: {
    tab: SkillFilterTab;
    category?: string;
    searchQuery?: string;
  }
): DerivedSkill[] {
  const { tab, category, searchQuery } = options;
  const query = searchQuery ? searchQuery.trim().toLowerCase() : "";

  return skills.filter((skill) => {
    // 1. Status Tab filter
    if (tab !== "all" && skill.status !== tab) {
      return false;
    }

    // 2. Category filter
    if (category && category !== "all" && skill.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }

    // 3. Search filter
    if (query) {
      const matchName = skill.name.toLowerCase().includes(query);
      const matchCat = skill.category.toLowerCase().includes(query);
      const matchDesc = skill.description.toLowerCase().includes(query);
      if (!matchName && !matchCat && !matchDesc) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Sorts derived skills based on the chosen sort option.
 * Default is 'gap-highest' so critical weaknesses surface immediately.
 */
export function sortSkills(
  skills: DerivedSkill[],
  option: SkillSortOption
): DerivedSkill[] {
  const copy = [...skills];

  switch (option) {
    case "gap-highest":
      return copy.sort((a, b) => {
        if (b.gap !== a.gap) {
          return b.gap - a.gap;
        }
        return a.currentLevel - b.currentLevel;
      });

    case "level-lowest":
      return copy.sort((a, b) => {
        if (a.currentLevel !== b.currentLevel) {
          return a.currentLevel - b.currentLevel;
        }
        return b.gap - a.gap;
      });

    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));

    case "category":
      return copy.sort((a, b) => {
        const catComp = a.category.localeCompare(b.category);
        if (catComp !== 0) return catComp;
        return a.name.localeCompare(b.name);
      });

    default:
      return copy;
  }
}

/**
 * Resolves roadmap node titles for related roadmap topics.
 */
export function getRelatedRoadmapNodes(
  nodeIds?: string[]
): { id: string; title: string; stageTitle: string; stageNumber: number }[] {
  if (!nodeIds || nodeIds.length === 0) return [];

  const results: { id: string; title: string; stageTitle: string; stageNumber: number }[] = [];
  const stages = SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages;

  for (const nodeId of nodeIds) {
    for (const stage of stages) {
      const match = stage.nodes.find((n) => n.id === nodeId);
      if (match) {
        results.push({
          id: match.id,
          title: match.title,
          stageTitle: stage.title,
          stageNumber: stage.stageNumber,
        });
        break;
      }
    }
  }

  return results;
}
