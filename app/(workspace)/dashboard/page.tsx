"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  loadState,
  completeTask,
  reopenTask,
} from "@/lib/storage";
import { calculatePlacementReadiness } from "@/lib/readiness";
import {
  calculatePreparationProgress,
  calculateConsistencyAnalytics,
} from "@/lib/progress";
import {
  getSkillTemplate,
  deriveAllSkills,
} from "@/lib/skills";
import {
  getRoadmapTemplate,
  calculateDerivedRoadmap,
} from "@/lib/roadmap";
import {
  isTaskToday,
  isTaskOverdue,
} from "@/lib/tasks";
import type {
  ActivityRecord,
  CareerPilotState,
  DerivedRoadmapNode,
  PreparationTask,
  ReadinessRecommendation,
} from "@/types";
import {
  ActiveTasksSection,
  DashboardLoadingState,
  DashboardMetric,
  PriorityActionsSection,
  RecentActivitySection,
  RoadmapFocusSection,
  SkillFocusSection,
} from "@/components/dashboard/DashboardSections";
import type {
  ActivityItem,
  DashboardAction,
} from "@/components/dashboard/DashboardSections";

function firstText(...values: Array<string | null | undefined>): string | undefined {
  return values.find((value) => typeof value === "string" && value.trim().length > 0)?.trim();
}

function getRecommendationHref(recommendation: ReadinessRecommendation): string {
  if (!recommendation.targetId) return recommendation.actionHref;

  const id = encodeURIComponent(recommendation.targetId);

  switch (recommendation.type) {
    case "skill":
    case "interview":
      return `/skills?skill=${id}`;
    case "roadmap":
      return `/roadmap?node=${id}`;
    case "task":
      return `/tasks?taskId=${id}`;
    case "consistency":
    default:
      return recommendation.actionHref;
  }
}

function getActivityLabel(type: ActivityRecord["type"]): string {
  const normalized = type.toLowerCase();

  if (normalized.includes("roadmap") || normalized.includes("milestone")) return "ROADMAP";
  if (normalized.includes("task")) return "TASK";
  if (normalized.includes("skill")) return "SKILL";
  if (normalized.includes("achievement")) return "ACHIEVEMENT";
  if (normalized.includes("readiness")) return "READINESS";

  return "PREPARATION";
}

function getActivityHref(activity: ActivityRecord): string | undefined {
  if (activity.taskId) return `/tasks?taskId=${encodeURIComponent(activity.taskId)}`;
  if (activity.nodeId) return `/roadmap?node=${encodeURIComponent(activity.nodeId)}`;
  if (activity.skillId) return `/skills?skill=${encodeURIComponent(activity.skillId)}`;
  if (activity.achievementId) return "/achievements";
  if (activity.type.includes("achievement")) return "/achievements";

  return undefined;
}

function getReadinessLabel(level: string, isEligible: boolean): string {
  if (level === "interview-ready" && !isEligible) return "Advanced";

  return level
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function DashboardPage(): React.JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);
  const [state, setState] = useState<CareerPilotState | null>(null);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setIsLoaded(true);
  }, []);

  const handleTaskToggle = (task: PreparationTask) => {
    if (!state) return;

    const updated =
      task.status === "completed"
        ? reopenTask(task.id)
        : completeTask(task.id);

    setState(updated);
  };

  const profile = state?.profile;
  const onboardingProfile = state?.onboardingProfile;
  const targetRole = firstText(
    state?.careerGoal?.roleName,
    profile?.targetRole,
    onboardingProfile?.careerGoal?.targetRole,
    state?.roadmap?.roleName
  );
  const roleId = state?.careerGoal?.roleId || state?.roadmap?.roleId;
  const studentName = firstText(
    profile?.fullName,
    onboardingProfile?.personal?.fullName
  );
  const collegeName = firstText(
    profile?.college,
    onboardingProfile?.personal?.college
  );
  const hasCareerGoal = Boolean(targetRole);

  // The Dashboard consumes canonical evaluations. It does not recreate their formulas.
  const readiness = useMemo(() => {
    if (!state) return null;
    return calculatePlacementReadiness(state);
  }, [state]);

  const progress = useMemo(() => {
    if (!state) return null;
    return calculatePreparationProgress(state);
  }, [state]);

  const consistency = useMemo(() => {
    if (!state) return null;
    return calculateConsistencyAnalytics(state.activityHistory || []);
  }, [state]);

  // Do not resolve a default role template until the student has an actual target role.
  const skillTemplate = useMemo(
    () => (targetRole ? getSkillTemplate(roleId, targetRole) : null),
    [roleId, targetRole]
  );

  const derivedSkills = useMemo(() => {
    if (!state || !skillTemplate) return [];
    return deriveAllSkills(skillTemplate, state.skills || []);
  }, [skillTemplate, state]);

  const assessedSkillCount = useMemo(
    () => derivedSkills.filter((skill) => skill.isSelfAssessed).length,
    [derivedSkills]
  );

  // Unassessed template defaults are not shown as confirmed student skill gaps.
  const topSkillGaps = useMemo(
    () =>
      derivedSkills
        .filter((skill) => skill.isSelfAssessed && skill.gap >= 2)
        .sort((a, b) => {
          if (b.gap !== a.gap) return b.gap - a.gap;
          return a.name.localeCompare(b.name);
        })
        .slice(0, 3),
    [derivedSkills]
  );

  const roadmapTemplate = useMemo(
    () => (targetRole ? getRoadmapTemplate(roleId, targetRole) : null),
    [roleId, targetRole]
  );

  const derivedRoadmap = useMemo(() => {
    if (!state || !roadmapTemplate) return null;
    return calculateDerivedRoadmap(roadmapTemplate, state.roadmap);
  }, [roadmapTemplate, state]);

  // Prefer an in-progress node; otherwise select the first available, unlocked node.
  const nextMilestone = useMemo<DerivedRoadmapNode | null>(() => {
    if (!derivedRoadmap) return null;

    for (const stage of derivedRoadmap.stages) {
      const inProgressNode = stage.nodes.find((node) => node.isInProgress);
      if (inProgressNode) return inProgressNode;
    }

    for (const stage of derivedRoadmap.stages) {
      const availableNode = stage.nodes.find((node) => node.isAvailable && !node.isCompleted);
      if (availableNode) return availableNode;
    }

    return null;
  }, [derivedRoadmap]);

  const currentStage = useMemo(() => {
    if (!derivedRoadmap) return null;

    return (
      derivedRoadmap.stages.find((stage) => stage.nodes.some((node) => node.isInProgress)) ||
      derivedRoadmap.stages.find((stage) => stage.nodes.some((node) => node.isAvailable)) ||
      null
    );
  }, [derivedRoadmap]);

  // Reuse the readiness engine's existing top-three recommendations.
  // Suppress skill/interview recommendations that point to unassessed default levels.
  const priorityActions = useMemo<DashboardAction[]>(() => {
    const isRoadmapComplete = Boolean(
      derivedRoadmap &&
      derivedRoadmap.totalNodes > 0 &&
      derivedRoadmap.completedNodesCount >= derivedRoadmap.totalNodes
    );

    const recommendations = (readiness?.recommendations || []).filter((recommendation) => {
      // If roadmap is 100% complete, suppress any milestone recommendation directing to roadmap
      if (isRoadmapComplete && (recommendation.type === "roadmap" || recommendation.actionHref === "/roadmap")) {
        return false;
      }

      if (recommendation.type !== "skill" && recommendation.type !== "interview") {
        return true;
      }

      return Boolean(
        recommendation.targetId &&
        derivedSkills.some(
          (skill) => skill.id === recommendation.targetId && skill.isSelfAssessed
        )
      );
    });

    if (recommendations.length > 0) {
      return recommendations.slice(0, 3).map((recommendation) => ({
        id: recommendation.id,
        title: recommendation.title,
        reason: recommendation.reason,
        priorityLabel: recommendation.priorityLabel,
        actionLabel: recommendation.actionLabel,
        href: getRecommendationHref(recommendation),
      }));
    }

    // When roadmap is 100% complete, choose next meaningful action based on remaining preparation state
    if (isRoadmapComplete) {
      // 1. Incomplete preparation tasks -> direct to Tasks
      const pendingTasks = (state?.tasks || []).filter((t) => t.status !== "completed");
      if (pendingTasks.length > 0) {
        const topTask = pendingTasks.find((t) => t.priority === "high") || pendingTasks[0];
        return [{
          id: `dashboard-task-${topTask.id}`,
          title: `Focus on Task: ${topTask.title}`,
          reason: "Your roadmap is complete (42 / 42). Continue building execution momentum by finishing active tasks.",
          priorityLabel: "high",
          actionLabel: "Go to Tasks",
          href: `/tasks?taskId=${encodeURIComponent(topTask.id)}`,
        }];
      }

      // 2. Skills needing assessment or improvement -> direct to Skills
      const unassessedSkills = derivedSkills.filter((s) => !s.isSelfAssessed);
      if (unassessedSkills.length > 0) {
        return [{
          id: `dashboard-assess-${unassessedSkills[0].id}`,
          title: `Assess Skill: ${unassessedSkills[0].name}`,
          reason: `Roadmap completed! Calibrate your placement baseline by assessing ${unassessedSkills[0].name}.`,
          priorityLabel: "medium",
          actionLabel: "Assess Skill",
          href: `/skills?skill=${encodeURIComponent(unassessedSkills[0].id)}`,
        }];
      }

      const skillsWithGaps = derivedSkills.filter((s) => s.gap > 0);
      if (skillsWithGaps.length > 0) {
        return [{
          id: `dashboard-gap-${skillsWithGaps[0].id}`,
          title: `Strengthen: ${skillsWithGaps[0].name}`,
          reason: `${skillsWithGaps[0].name} has a gap of ${skillsWithGaps[0].gap} level${skillsWithGaps[0].gap === 1 ? "" : "s"}. Work to reach role benchmark.`,
          priorityLabel: "medium",
          actionLabel: "Review Skill",
          href: `/skills?skill=${encodeURIComponent(skillsWithGaps[0].id)}`,
        }];
      }

      // 3. Missing or insufficient evidence -> direct to Evidence
      const evidenceList = state?.evidence || [];
      if (evidenceList.length < 3) {
        return [{
          id: "dashboard-evidence-action",
          title: "Attach Technical Evidence",
          reason: "Reinforce your completed roadmap by linking repositories, projects, or certifications to your skills.",
          priorityLabel: "medium",
          actionLabel: "Add Evidence",
          href: "/evidence",
        }];
      }

      // 4. All complete -> maintenance/review recommendation
      return [{
        id: "dashboard-readiness-review",
        title: "Review Placement Readiness Report",
        reason: "All roadmap milestones, key tasks, and competencies are in great standing. Review your comprehensive placement readiness report.",
        priorityLabel: "low",
        actionLabel: "View Report",
        href: "/report",
      }];
    }

    // Thin presentation fallback: surface the same next available roadmap node.
    if (nextMilestone) {
      const stageTitle =
        derivedRoadmap?.stages.find((stage) => stage.id === nextMilestone.stageId)?.title;

      return [{
        id: `dashboard-next-${nextMilestone.id}`,
        title: `Continue: ${nextMilestone.title}`,
        reason: stageTitle
          ? `This is the next available milestone in ${stageTitle}. Complete it to continue through your roadmap.`
          : "Continue with this available roadmap milestone.",
        priorityLabel: "medium",
        actionLabel: nextMilestone.isInProgress ? "Continue milestone" : "Start milestone",
        href: `/roadmap?node=${encodeURIComponent(nextMilestone.id)}`,
      }];
    }

    return [];
  }, [readiness?.recommendations, derivedSkills, nextMilestone, derivedRoadmap, state?.tasks, state?.evidence]);

  const activeTasks = useMemo(() => {
    const tasks = (state?.tasks || []).filter((task) => task.status !== "completed");

    return [...tasks]
      .sort((a, b) => {
        const aOverdue = isTaskOverdue(a.dueDate, a.status);
        const bOverdue = isTaskOverdue(b.dueDate, b.status);
        if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;

        const aToday = isTaskToday(a.dueDate);
        const bToday = isTaskToday(b.dueDate);
        if (aToday !== bToday) return aToday ? -1 : 1;

        const priorityOrder: Record<string, number> = {
          high: 3,
          medium: 2,
          low: 1,
        };

        return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
      })
      .slice(0, 3);
  }, [state?.tasks]);

  const activityItems = useMemo<ActivityItem[]>(() => {
    return (state?.activityHistory || []).slice(0, 4).map((activity) => ({
      id: activity.id,
      title: activity.title,
      timestamp: activity.timestamp || activity.createdAt,
      eventLabel: getActivityLabel(activity.type),
      href: getActivityHref(activity),
    }));
  }, [state?.activityHistory]);

  if (!isLoaded || !state || !progress || !readiness || !consistency) {
    return <DashboardLoadingState />;
  }

  const progressSupportingText = !progress.hasNumericScore
    ? `Not enough input coverage for a numeric score yet · ${progress.dataCoverage}% coverage.`
    : progress.isProvisional
      ? `Provisional result · ${progress.dataCoverage}% of the required inputs are available.`
      : "Full input coverage · roadmap, task execution and skill assessments.";

  const readinessSupportingText = !hasCareerGoal
    ? "Set a career goal to calculate a role-specific readiness assessment."
    : !readiness.hasNumericScore
      ? `Not enough evaluated data for a numeric score yet · ${readiness.dataCoverage}% coverage.`
      : readiness.isProvisional
        ? `Provisional assessment · ${readiness.dataCoverage}% data coverage.`
        : "Full assessment coverage across all five readiness dimensions.";

  // A readiness score is role-specific. Do not surface fallback engine output
  // as a personalized placement assessment before the student selects a target role.
  const canDisplayReadiness = hasCareerGoal && readiness.hasNumericScore;
  const readinessLabel = !hasCareerGoal
    ? "Set a career goal"
    : readiness.hasNumericScore
      ? getReadinessLabel(readiness.level, readiness.gate.isEligible)
      : "Not yet assessed";

  const progressValue = progress.hasNumericScore
    ? String(progress.displayScore)
    : "—";
  const readinessValue = canDisplayReadiness
    ? String(readiness.displayScore)
    : "—";

  return (
    <div className="w-full space-y-6 px-4 py-7 sm:space-y-7 sm:px-6 sm:py-8">
      <header
        className="space-y-3 border-b border-border-hairline pb-6"
        data-testid="dashboard-header"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-micro text-ink-muted">CAREER OVERVIEW</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
            <Link
              href="/profile"
              className="text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
            >
              View profile
            </Link>
            <Link
              href="/report"
              className="text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
            >
              Preparation report
            </Link>
          </div>
        </div>

        <div className="space-y-1">
          <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Your career, in progress.
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {studentName
              ? `A clear view of your preparation, ${studentName.split(" ")[0]}, and what to focus on next.`
              : "A clear view of your preparation and what to focus on next."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          {targetRole ? (
            <span>
              Target role <strong className="font-semibold text-ink-secondary">{targetRole}</strong>
            </span>
          ) : (
            <span>Target career role not set</span>
          )}
          {collegeName && (
            <>
              <span aria-hidden="true">·</span>
              <span>{collegeName}</span>
            </>
          )}
          {consistency.currentStreak > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{consistency.currentStreak}-day preparation streak</span>
            </>
          )}
        </div>
      </header>

      <section
        className="grid grid-cols-1 overflow-hidden rounded-lg border border-border-hairline bg-surface sm:grid-cols-2 sm:divide-x sm:divide-border-hairline"
        aria-label="Preparation overview"
        data-testid="dashboard-metrics"
      >
        <DashboardMetric
          label="Preparation progress"
          value={progressValue}
          suffix={progress.hasNumericScore ? "%" : undefined}
          statusLabel={progress.hasNumericScore ? progress.bandLabel : "Insufficient data"}
          supportingText={progressSupportingText}
          progress={progress.hasNumericScore ? progress.displayScore : null}
          href="/progress"
          tone="sage"
          testId="dashboard-progress"
        />
        <DashboardMetric
          label="Placement readiness"
          value={readinessValue}
          suffix={canDisplayReadiness ? "/ 100" : undefined}
          statusLabel={readinessLabel}
          supportingText={readinessSupportingText}
          progress={canDisplayReadiness ? readiness.displayScore : null}
          href="/readiness"
          tone="steel"
          testId="dashboard-readiness"
        />
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.9fr)] items-stretch">
        <div className="min-w-0 flex flex-col gap-5">
          <PriorityActionsSection
            actions={priorityActions}
            setupRequired={!hasCareerGoal}
          />
          <ActiveTasksSection
            tasks={activeTasks}
            totalActiveTasks={(state.tasks || []).filter((task) => task.status !== "completed").length}
            onToggle={handleTaskToggle}
            className="flex-1 flex flex-col justify-between"
          />
        </div>

        <div className="min-w-0 flex flex-col gap-5">
          <RoadmapFocusSection
            hasCareerGoal={hasCareerGoal}
            roadmap={derivedRoadmap}
            currentStage={currentStage}
            nextMilestone={nextMilestone}
          />
          <SkillFocusSection
            hasCareerGoal={hasCareerGoal}
            assessedCount={assessedSkillCount}
            skills={topSkillGaps}
            className="flex-1 flex flex-col justify-between"
          />
        </div>
      </div>

      <RecentActivitySection activities={activityItems} />
    </div>
  );
}
