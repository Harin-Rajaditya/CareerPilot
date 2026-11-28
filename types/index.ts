export type SkillCategory =
  | "Technical Fundamentals"
  | "DSA & Problem Solving"
  | "Aptitude"
  | "Projects & Portfolio"
  | "Communication"
  | "Resume"
  | "Interview Preparation";

export type StudentProfile = {
  id: string;
  fullName: string;
  email: string;
  college: string;
  degree: string;
  department: string;
  academicYear: string;
  graduationYear: number;
  cgpa?: number;
  targetCareerPath: string;
  targetRole: string;
  targetPlacementDate?: string;
  dailyTargetMinutes: number;
  weeklyTargetMinutes: number;
};

export type PreparationLevel = "Beginner" | "Developing" | "Intermediate" | "Advanced";

export type PreparationSelfAssessment = {
  programming: PreparationLevel;
  dsa: PreparationLevel;
  coreCS: PreparationLevel;
  development: PreparationLevel;
  projects: PreparationLevel;
  aptitude: PreparationLevel;
  communication: PreparationLevel;
  resume: PreparationLevel;
  interview: PreparationLevel;
};

export type TargetCompanyType = "Product Company" | "Service Company" | "Startup" | "Any";

export type CareerPilotProfile = {
  version: 1;
  personal: {
    fullName: string;
    email: string;
    college: string;
    degree: string;
    branch: string;
    graduationYear: number;
  };
  careerGoal: {
    careerPath: string;
    targetRole: string;
    placementTimeline: string;
    companyType?: TargetCompanyType;
  };
  preparation: PreparationSelfAssessment;
  createdAt: string;
  updatedAt: string;
};

export type CareerGoal = {
  roleId: string;
  roleName: string;
  careerPath: string;
  targetDate?: string;
  companyType?: TargetCompanyType;
  createdAt: string;
  updatedAt: string;
};

export type NodeStatus = "locked" | "available" | "in-progress" | "completed";

export type RoadmapResourceType = "external" | "documentation" | "practice";

export type RoadmapResource = {
  id: string;
  title: string;
  type: RoadmapResourceType;
  url: string;
  description?: string;
};

export type RoadmapNodeTemplate = {
  id: string;
  title: string;
  description: string;
  stageId: string;
  category: SkillCategory;
  estimatedHours: number;
  prerequisites: string[];
  resources: RoadmapResource[];
  keyTopics: string[];
};

export type RoadmapStageTemplate = {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  estimatedHours: number;
  nodes: RoadmapNodeTemplate[];
};

export type RoadmapTemplate = {
  id: string;
  roleName: string;
  careerPath: string;
  description: string;
  totalEstimatedHours: number;
  stages: RoadmapStageTemplate[];
  isFallback?: boolean;
};

export type StudentRoadmapState = {
  templateId: string;
  roleId?: string;
  roleName?: string;
  completedNodeIds: string[];
  inProgressNodeIds: string[];
  startedAt: Record<string, string>;
  completedAt: Record<string, string>;
};

export type DerivedRoadmapNode = RoadmapNodeTemplate & {
  status: NodeStatus;
  isAvailable: boolean;
  isCompleted: boolean;
  isInProgress: boolean;
  isLocked: boolean;
  unmetPrerequisites: string[];
  startedAt?: string;
  completedAt?: string;
};

export type DerivedRoadmapStage = {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  estimatedHours: number;
  nodes: DerivedRoadmapNode[];
  progress: number;
  completedCount: number;
  totalCount: number;
};

export type DerivedRoadmap = {
  template: RoadmapTemplate;
  stages: DerivedRoadmapStage[];
  overallProgress: number;
  totalNodes: number;
  completedNodesCount: number;
  inProgressNodesCount: number;
  availableNodesCount: number;
  lockedNodesCount: number;
  totalEstimatedHours: number;
  completedHours: number;
};

export type RoadmapNode = {
  id: string;
  stageId: string;
  title: string;
  description: string;
  category: SkillCategory;
  order: number;
  estimatedMinutes: number;
  status: NodeStatus;
  prerequisiteIds: string[];
  resourceUrl?: string;
  resourceLabel?: string;
};

export type RoadmapStage = {
  id: string;
  title: string;
  description: string;
  order: number;
  nodes: RoadmapNode[];
};

export type RoadmapState = StudentRoadmapState;

export type TaskCategory =
  | "Programming"
  | "DSA"
  | "Core CS"
  | "Development"
  | "Projects"
  | "Aptitude"
  | "Communication"
  | "Resume"
  | "Interview"
  | "Other"
  | SkillCategory;

export type TaskPriority = "low" | "medium" | "high";

export type TaskStatus = "pending" | "in-progress" | "completed";

export type PreparationTask = {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  roadmapNodeId?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  estimatedMinutes?: number;
  createdAt: string;
  completedAt?: string;
};

export type TaskFilterTab = "all" | "today" | "upcoming" | "overdue" | "completed";

export type TaskSortOption = "priority-due" | "due-date" | "recent" | "effort";

export type TaskStatistics = {
  total: number;
  completed: number;
  remaining: number;
  inProgress: number;
  highPriority: number;
  overdue: number;
  todayTotal: number;
  todayCompleted: number;
  todayPercentage: number;
  totalEstimatedMinutes: number;
  completedMinutes: number;
};

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export type SkillGapStatus = "strong" | "on_track" | "needs_improvement" | "critical_gap";

export type SkillTemplate = {
  id: string;
  name: string;
  category: string;
  description: string;
  requiredLevel: SkillLevel;
  roadmapNodeIds?: string[];
};

export type RoleSkillTemplate = {
  id: string;
  roleId: string;
  roleName: string;
  description: string;
  skills: SkillTemplate[];
  isFallback?: boolean;
};

export type StudentSkill = {
  skillId: string;
  currentLevel: SkillLevel;
  lastAssessedAt?: string;
  notes?: string;
};

export type DerivedSkill = {
  id: string;
  name: string;
  category: string;
  description: string;
  requiredLevel: SkillLevel;
  currentLevel: SkillLevel;
  gap: number;
  status: SkillGapStatus;
  percentage: number;
  targetPercentage: number;
  roadmapNodeIds?: string[];
  lastAssessedAt?: string;
  isSelfAssessed?: boolean;
  notes?: string;
};

export type SkillStatistics = {
  total: number;
  strong: number;
  onTrack: number;
  needsImprovement: number;
  criticalGaps: number;
  averageLevel: number;
  averagePercentage: number;
};

export type SkillFilterTab = "all" | "strong" | "on_track" | "needs_improvement" | "critical_gap";

export type SkillSortOption = "gap-highest" | "level-lowest" | "name" | "category";

export type SkillProgress = {
  id: string;
  name: string;
  category: SkillCategory;
  progress: number;
  target: number;
  status: "not-started" | "learning" | "practice" | "strong";
  roadmapNodeIds: string[];
};

export type ActivityRecord = {
  id: string;
  type:
    | "task-created"
    | "task-completed"
    | "task-edited"
    | "task_created"
    | "task_started"
    | "task_completed"
    | "task_reopened"
    | "task_deleted"
    | "milestone-completed"
    | "skill-updated"
    | "skill_assessed"
    | "achievement-unlocked"
    | "achievement_earned"
    | "readiness-updated"
    | "roadmap_node_started"
    | "roadmap_node_completed";
  title: string;
  description?: string;
  taskId?: string;
  taskTitle?: string;
  nodeId?: string;
  nodeTitle?: string;
  skillId?: string;
  skillName?: string;
  achievementId?: string;
  achievementName?: string;
  previousLevel?: number;
  newLevel?: number;
  timestamp?: string;
  createdAt: string;
};

export type ProgressBand =
  | "getting-started"
  | "building-momentum"
  | "strong-progress"
  | "high-progress";

export type ProgressDimensionKey = "roadmap" | "tasks" | "skills";

export type ProgressDimensionScore = {
  key: ProgressDimensionKey;
  label: string;
  percentage: number; // 0 - 100
  score: number; // 0 - 50 / 30 / 20
  maxPoints: number; // 50 / 30 / 20
  weight: number; // 0.50 / 0.30 / 0.20
  isAvailable: boolean;
  completedCount: number;
  totalCount: number;
  details: string;
};

export type PreparationProgressEvaluation = {
  score: number; // 0 - 100
  displayScore: number;
  band: ProgressBand;
  bandLabel: string;
  isProvisional: boolean;
  hasNumericScore: boolean;
  dataCoverage: number; // 0 - 100
  dimensions: {
    roadmap: ProgressDimensionScore;
    tasks: ProgressDimensionScore;
    skills: ProgressDimensionScore;
  };
  calculatedAt: string;
};

export type ProgressSnapshot = {
  id: string;
  snapshotType: "progress";
  algorithmVersion: "v1";
  date: string;
  timestamp: string;
  score: number;
  band: ProgressBand;
  isProvisional: boolean;
  dataCoverage: number;
  components: {
    roadmap: number;
    tasks: number;
    skillAssessmentCoverage: number;
  };
  componentScores: {
    roadmap: number;
    tasks: number;
    skillAssessmentCoverage: number;
  };
  overallProgress?: number;
  readinessScore?: number;
  completedTasks?: number;
  streak?: number;
};

export type ProgressTrendDirection = "improving" | "stable" | "declining";

export type ProgressTrend = {
  currentProgress: number;
  previousProgress: number | null;
  change: number;
  direction: ProgressTrendDirection;
  snapshots: ProgressSnapshot[];
};

export type CategoryProgressStatus = "strongest" | "developing" | "weakest";

export type CategoryProgressItem = {
  category: string;
  roadmapNodesCompleted: number;
  roadmapNodesTotal: number;
  roadmapPercentage: number;
  tasksCompleted: number;
  tasksTotal: number;
  taskPercentage: number;
  skillsAssessed: number;
  skillsTotal: number;
  skillAssessmentPercentage: number;
  overallCategoryPercentage: number;
  status: CategoryProgressStatus;
};

export type ConsistencyAnalytics = {
  currentStreak: number;
  longestStreak: number;
  activeDays7: number;
  activeDays28: number;
  totalActiveDays: number;
  recentActivityDates: string[];
};

export type ProgressInsightType =
  | "improving"
  | "declining"
  | "consistent"
  | "stagnating"
  | "roadmap_gap"
  | "task_gap"
  | "skill_assessment_gap";

export type ProgressInsight = {
  id: string;
  type: ProgressInsightType;
  title: string;
  description: string;
  impact: "positive" | "neutral" | "warning";
};

export type FocusArea = {
  id: string;
  title: string;
  category: string;
  reason: string;
  metricLabel: string;
  metricValue: string;
  suggestedAction: string;
  actionHref: string;
};

export type ReadinessLevel = "beginner" | "intermediate" | "advanced" | "interview-ready";

export type ReadinessDimensionKey =
  | "skills"
  | "roadmap"
  | "preparation"
  | "interview"
  | "consistency";

export type ReadinessDimensionScore = {
  key: ReadinessDimensionKey;
  label: string;
  score: number;
  maxPoints: number;
  percentage: number;
  weight: number;
  isAvailable: boolean;
  details: string;
};

export type ReadinessGateCondition = {
  id: string;
  label: string;
  passed: boolean;
  currentValue: string;
  requiredValue: string;
  reason?: string;
};

export type ReadinessGateResult = {
  isEligible: boolean;
  conditions: ReadinessGateCondition[];
  blockers: string[];
};

export type ReadinessRecommendationType =
  | "skill"
  | "roadmap"
  | "task"
  | "interview"
  | "consistency";

export type ReadinessRecommendation = {
  id: string;
  type: ReadinessRecommendationType;
  title: string;
  reason: string;
  priority: number;
  priorityLabel: "high" | "medium" | "low";
  targetId?: string;
  actionLabel: string;
  actionHref: string;
};

export type ReadinessSnapshot = {
  id: string;
  snapshotType?: "readiness";
  algorithmVersion: "v1";
  timestamp: string;
  date: string;
  score: number;
  level: ReadinessLevel;
  isProvisional: boolean;
  dataCoverage: number;
  dimensions: {
    skills: number;
    roadmap: number;
    preparation: number;
    interview: number;
    consistency: number;
  };
  criticalGapCount: number;
  overallProgress?: number;
  readinessScore?: number;
  completedTasks?: number;
  streak?: number;
};

export type PlacementReadinessEvaluation = {
  score: number;
  displayScore: number;
  level: ReadinessLevel;
  isProvisional: boolean;
  hasNumericScore: boolean;
  dataCoverage: number;
  assessmentCoverage: number;
  skillAssessmentCoverage: number;
  criticalGapCount: number;
  dimensions: {
    skills: ReadinessDimensionScore;
    roadmap: ReadinessDimensionScore;
    preparation: ReadinessDimensionScore;
    interview: ReadinessDimensionScore;
    consistency: ReadinessDimensionScore;
  };
  gate: ReadinessGateResult;
  strengths: string[];
  blockers: string[];
  recommendations: ReadinessRecommendation[];
  calculatedAt: string;
  targetRole: string;
};

export type ReadinessBreakdown = {
  category: SkillCategory;
  weight: number;
  progress: number;
  weightedScore: number;
  status: "strong" | "developing" | "gap" | "critical";
};

export type SkillGap = {
  id: string;
  category: SkillCategory;
  skillName: string;
  currentProgress: number;
  priorityScore: number;
  reason: string;
  recommendedAction: string;
};

export type Recommendation = {
  id: string;
  title: string;
  reason: string;
  category: SkillCategory;
  priority: "high" | "medium" | "low";
  actionLabel: string;
  actionUrl?: string;
};

export type ReadinessResult = {
  score: number;
  level: "beginner" | "developing" | "advanced" | "interview-ready";
  breakdown: ReadinessBreakdown[];
  criticalGaps: SkillGap[];
  recommendations: Recommendation[];
};

export type AchievementRecord = {
  achievementId: string;
  earnedAt: string;
};

export type AchievementCategory =
  | "roadmap"
  | "tasks"
  | "skills"
  | "consistency"
  | "readiness"
  | "progress";

export type AchievementDefinition = {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  icon: string;
};

export type AchievementState = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
};

export type EvidenceType =
  | "github_repo"
  | "project"
  | "certificate"
  | "document"
  | "assessment"
  | "other";

export type EvidenceReviewStatus =
  | "self_assessed"
  | "reviewed_by_student";

export type EvidenceRecord = {
  id: string;
  title: string;
  type: EvidenceType;
  description: string;
  url?: string;
  date?: string;
  skillIds: string[];
  reviewStatus: EvidenceReviewStatus;
  createdAt: string;
  updatedAt: string;
};

export type EvidenceStatistics = {
  totalCount: number;
  skillsWithEvidenceCount: number;
  skillsWithoutEvidenceCount: number;
  byType: Record<EvidenceType, number>;
};

export type UserPreferences = {
  theme: "light";
  emailReminders: boolean;
  weeklyDigest: boolean;
};

export type CareerPilotState = {
  version: 1;
  profile: StudentProfile | null;
  careerGoal: CareerGoal | null;
  onboardingProfile?: CareerPilotProfile | null;
  roadmap: RoadmapState | null;
  tasks: PreparationTask[];
  skills: (StudentSkill | SkillProgress)[];
  activityHistory: ActivityRecord[];
  progressSnapshots: (ReadinessSnapshot | ProgressSnapshot)[];
  achievements: AchievementRecord[];
  preferences: UserPreferences;
  evidence?: EvidenceRecord[];
  updatedAt: string;
};
