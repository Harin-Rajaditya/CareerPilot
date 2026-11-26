import { AchievementDefinition } from "@/types";

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  // ---------------------------------------------------------------------------
  // ROADMAP ACHIEVEMENTS (5)
  // ---------------------------------------------------------------------------
  {
    id: "first-step",
    title: "First Step",
    description: "Complete first roadmap node.",
    category: "roadmap",
    icon: "Compass",
  },
  {
    id: "roadmap-builder",
    title: "Roadmap Builder",
    description: "Complete 10 roadmap nodes.",
    category: "roadmap",
    icon: "Layers",
  },
  {
    id: "roadmap-explorer",
    title: "Roadmap Explorer",
    description: "Complete 25 roadmap nodes.",
    category: "roadmap",
    icon: "Map",
  },
  {
    id: "roadmap-milestone",
    title: "Roadmap Milestone",
    description: "Complete an entire roadmap stage.",
    category: "roadmap",
    icon: "Flag",
  },
  {
    id: "roadmap-finisher",
    title: "Roadmap Finisher",
    description: "Complete the complete roadmap.",
    category: "roadmap",
    icon: "Trophy",
  },

  // ---------------------------------------------------------------------------
  // TASK ACHIEVEMENTS (4)
  // ---------------------------------------------------------------------------
  {
    id: "first-task",
    title: "First Task",
    description: "Complete first task.",
    category: "tasks",
    icon: "CheckSquare",
  },
  {
    id: "task-momentum",
    title: "Task Momentum",
    description: "Complete 10 tasks.",
    category: "tasks",
    icon: "Zap",
  },
  {
    id: "task-master",
    title: "Task Master",
    description: "Complete 25 tasks.",
    category: "tasks",
    icon: "ListChecks",
  },
  {
    id: "task-finisher",
    title: "Task Finisher",
    description: "Complete 50 tasks.",
    category: "tasks",
    icon: "Target",
  },

  // ---------------------------------------------------------------------------
  // SKILL ACHIEVEMENTS (4)
  // ---------------------------------------------------------------------------
  {
    id: "first-skill-assessment",
    title: "First Skill Assessment",
    description: "Assess first skill.",
    category: "skills",
    icon: "Award",
  },
  {
    id: "skill-builder",
    title: "Skill Builder",
    description: "Assess 10 skills.",
    category: "skills",
    icon: "Sparkles",
  },
  {
    id: "skill-coverage",
    title: "Skill Coverage",
    description: "Assess all required skills.",
    category: "skills",
    icon: "ShieldCheck",
  },
  {
    id: "skill-growth",
    title: "Skill Growth",
    description: "Improve at least one skill level.",
    category: "skills",
    icon: "TrendingUp",
  },

  // ---------------------------------------------------------------------------
  // CONSISTENCY ACHIEVEMENTS (4)
  // ---------------------------------------------------------------------------
  {
    id: "3-day-momentum",
    title: "3-Day Momentum",
    description: "Reach 3-day streak.",
    category: "consistency",
    icon: "Flame",
  },
  {
    id: "7-day-consistency",
    title: "7-Day Consistency",
    description: "Reach 7-day streak.",
    category: "consistency",
    icon: "Calendar",
  },
  {
    id: "14-day-consistency",
    title: "14-Day Consistency",
    description: "Reach 14-day streak.",
    category: "consistency",
    icon: "Clock",
  },
  {
    id: "30-day-consistency",
    title: "30-Day Consistency",
    description: "Reach 30-day streak.",
    category: "consistency",
    icon: "Crown",
  },

  // ---------------------------------------------------------------------------
  // READINESS ACHIEVEMENTS (3)
  // ---------------------------------------------------------------------------
  {
    id: "foundation-built",
    title: "Foundation Built",
    description: "Reach Intermediate readiness.",
    category: "readiness",
    icon: "Building",
  },
  {
    id: "advanced-preparation",
    title: "Advanced Preparation",
    description: "Reach Advanced readiness.",
    category: "readiness",
    icon: "Rocket",
  },
  {
    id: "interview-ready",
    title: "Interview Ready",
    description: "Satisfy the EXISTING Interview Ready gate.",
    category: "readiness",
    icon: "Briefcase",
  },

  // ---------------------------------------------------------------------------
  // PROGRESS ACHIEVEMENTS (3)
  // ---------------------------------------------------------------------------
  {
    id: "progress-milestone-25",
    title: "Progress Milestone 25",
    description: "Reach Preparation Progress >=25.",
    category: "progress",
    icon: "PieChart",
  },
  {
    id: "progress-milestone-50",
    title: "Progress Milestone 50",
    description: "Reach Preparation Progress >=50.",
    category: "progress",
    icon: "Gauge",
  },
  {
    id: "progress-milestone-75",
    title: "Progress Milestone 75",
    description: "Reach Preparation Progress >=75.",
    category: "progress",
    icon: "Star",
  },
];

export const ACHIEVEMENT_MAP = new Map<string, AchievementDefinition>(
  ACHIEVEMENT_DEFINITIONS.map((def) => [def.id, def])
);

export function getAchievementDefinition(id: string): AchievementDefinition | undefined {
  return ACHIEVEMENT_MAP.get(id);
}
