"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Award,
  TrendingUp,
  CheckSquare,
  Target,
  ArrowRight,
  Flame,
  Calendar,
  AlertTriangle,
  Sparkles,
  Clock,
  BookOpen,
  Check,
  Plus,
  Printer,
  ChevronRight,
  User,
  ShieldAlert,
} from "lucide-react";
import {
  loadState,
  completeTask,
  reopenTask,
  startRoadmapNode,
} from "@/lib/storage";
import { calculatePlacementReadiness } from "@/lib/readiness";
import {
  calculatePreparationProgress,
  calculateConsistencyAnalytics,
} from "@/lib/progress";
import {
  getSkillTemplate,
  deriveAllSkills,
  SKILL_LEVEL_NAMES,
} from "@/lib/skills";
import {
  getRoadmapTemplate,
  calculateDerivedRoadmap,
} from "@/lib/roadmap";
import {
  isTaskToday,
  isTaskOverdue,
  formatDueDate,
} from "@/lib/tasks";
import {
  CareerPilotState,
  PreparationTask,
  DerivedSkill,
  DerivedRoadmapNode,
} from "@/types";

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
    if (task.status === "completed") {
      const updated = reopenTask(task.id);
      setState(updated);
    } else {
      const updated = completeTask(task.id);
      setState(updated);
    }
  };

  const profile = state?.profile;
  const careerGoal = state?.careerGoal;
  const targetRole =
    careerGoal?.roleName ||
    profile?.targetRole ||
    "Software Development Engineer (SDE)";

  // Pure engine evaluations using existing canonical engines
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

  const skillTemplate = useMemo(() => {
    return getSkillTemplate(careerGoal?.roleId, targetRole);
  }, [careerGoal?.roleId, targetRole]);

  const derivedSkills = useMemo(() => {
    if (!state) return [];
    return deriveAllSkills(skillTemplate, state.skills || []);
  }, [skillTemplate, state]);

  // Top skill gaps (prioritizing critical gap >= 3, then needs improvement gap === 2)
  const topSkillGaps = useMemo(() => {
    return derivedSkills
      .filter((s) => s.gap >= 2)
      .sort((a, b) => b.gap - a.gap)
      .slice(0, 3);
  }, [derivedSkills]);

  // Roadmap & Next Milestone
  const roadmapTemplate = useMemo(() => {
    return getRoadmapTemplate(careerGoal?.roleId, targetRole);
  }, [careerGoal?.roleId, targetRole]);

  const derivedRoadmap = useMemo(() => {
    if (!state) return null;
    return calculateDerivedRoadmap(roadmapTemplate, state.roadmap);
  }, [roadmapTemplate, state]);

  // Next actionable roadmap milestone: NEVER recommend a locked node!
  const nextMilestone = useMemo<DerivedRoadmapNode | null>(() => {
    if (!derivedRoadmap) return null;
    // 1. Look for active in-progress node
    for (const stage of derivedRoadmap.stages) {
      for (const node of stage.nodes) {
        if (node.isInProgress) return node;
      }
    }
    // 2. Look for first unlocked/available node
    for (const stage of derivedRoadmap.stages) {
      for (const node of stage.nodes) {
        if (node.isAvailable && !node.isCompleted) return node;
      }
    }
    return null;
  }, [derivedRoadmap]);

  // Next Best Action: Primary recommendation from existing recommendation engine
  const primaryRecommendation = useMemo(() => {
    if (readiness && readiness.recommendations && readiness.recommendations.length > 0) {
      return readiness.recommendations[0];
    }
    // Thin presentation adapter fallback to next actionable roadmap node
    if (nextMilestone) {
      return {
        id: `rec-next-milestone-${nextMilestone.id}`,
        type: "roadmap" as const,
        title: `Continue Curriculum: ${nextMilestone.title}`,
        reason: `Your next actionable milestone in Stage 0${derivedRoadmap?.stages.find((s) => s.id === nextMilestone.stageId)?.stageNumber ?? 1}. Complete this node to unlock dependent curriculum topics.`,
        priority: 1,
        priorityLabel: "high" as const,
        targetId: nextMilestone.id,
        actionLabel: "Continue Roadmap",
        actionHref: `/roadmap?node=${nextMilestone.id}`,
      };
    }
    return null;
  }, [readiness, nextMilestone]);

  // Today's preparation tasks: Overdue, Due Today, then High Priority Pending
  const actionableTasks = useMemo(() => {
    const tasks = state?.tasks || [];
    const pendingTasks = tasks.filter((t) => t.status !== "completed");

    return pendingTasks
      .sort((a, b) => {
        const aOverdue = isTaskOverdue(a.dueDate);
        const bOverdue = isTaskOverdue(b.dueDate);
        if (aOverdue && !bOverdue) return -1;
        if (!aOverdue && bOverdue) return 1;

        const aToday = isTaskToday(a.dueDate);
        const bToday = isTaskToday(b.dueDate);
        if (aToday && !bToday) return -1;
        if (!aToday && bToday) return 1;

        const priorityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
      })
      .slice(0, 4);
  }, [state?.tasks]);

  // Recent activity (Last 5 events)
  const recentActivities = useMemo(() => {
    return (state?.activityHistory || []).slice(0, 5);
  }, [state?.activityHistory]);

  if (!isLoaded || !state) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* ========================================================================= */}
      {/* A. STUDENT & CAREER HEADER */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
              <Compass className="h-3.5 w-3.5" />
              <span>Command Center</span>
            </span>
            <span className="inline-flex items-center rounded-full bg-surface-secondary border border-border px-2.5 py-0.5 text-xs font-medium text-text-secondary">
              {targetRole}
            </span>
            {profile?.college && (
              <span className="text-xs text-text-muted hidden sm:inline">
                • {profile.college}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-darkest">
            {profile?.fullName ? `Welcome back, ${profile.fullName}` : "Student Career Command Center"}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-text-secondary">
            Your single unified preparation workspace. Track your trajectory, skill gaps, and next best steps to placement readiness.
          </p>
        </div>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/report"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-darkest shadow-xs hover:border-accent hover:text-accent transition-colors"
          >
            <Printer className="h-3.5 w-3.5 text-accent" />
            <span>Preparation Report</span>
          </Link>
          <Link
            href="/readiness"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-accent-hover transition-colors"
          >
            <span>Readiness Audit</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* B & C & D. TOP HERO METRICS (Progress, Readiness, Consistency, Roadmap) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* B. PREPARATION PROGRESS (50/30/20) */}
        <Link
          href="/progress"
          className="group rounded-2xl border border-border bg-surface p-5 shadow-xs hover:border-accent hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-text-muted mb-2">
            <span>Preparation Progress</span>
            <TrendingUp className="h-4 w-4 text-accent group-hover:scale-110 transition-transform" />
          </div>

          {progress && progress.hasNumericScore ? (
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-text-darkest">
                  {progress.displayScore}%
                </span>
              </div>
              <div className="text-[11px] font-semibold text-accent mt-1">
                {progress.bandLabel}
              </div>

              {/* Formula contributions mini breakdown */}
              <div className="mt-3 pt-2.5 border-t border-border/60 grid grid-cols-3 gap-1 text-[10px] text-text-muted">
                <div>
                  <span className="block text-[9px]">Roadmap (50%)</span>
                  <strong className="text-text-primary">{progress.dimensions.roadmap.score.toFixed(0)}/50</strong>
                </div>
                <div>
                  <span className="block text-[9px]">Tasks (30%)</span>
                  <strong className="text-text-primary">{progress.dimensions.tasks.score.toFixed(0)}/30</strong>
                </div>
                <div>
                  <span className="block text-[9px]">Skills (20%)</span>
                  <strong className="text-text-primary">{progress.dimensions.skills.score.toFixed(0)}/20</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-text-secondary mt-2">
              Assessing preparation inputs...
            </div>
          )}
        </Link>

        {/* C. PLACEMENT READINESS */}
        <Link
          href="/readiness"
          className="group rounded-2xl border border-border bg-surface p-5 shadow-xs hover:border-accent hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-text-muted mb-2">
            <span>Placement Readiness</span>
            <Award className="h-4 w-4 text-accent group-hover:scale-110 transition-transform" />
          </div>

          {readiness ? (
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-text-darkest">
                  {readiness.hasNumericScore ? readiness.displayScore : "—"}
                </span>
                <span className="text-xs font-bold text-text-muted">/ 100</span>
              </div>
              <div className="text-[11px] font-semibold text-accent capitalize mt-1">
                {readiness.level.replace("-", " ")}
              </div>

              <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px]">
                <span className="text-text-muted">
                  {readiness.isProvisional ? "Provisional Score" : "Full Score"}
                </span>
                {readiness.criticalGapCount > 0 ? (
                  <span className="text-danger font-semibold">
                    {readiness.criticalGapCount} Critical Gap{readiness.criticalGapCount > 1 ? "s" : ""}
                  </span>
                ) : (
                  <span className="text-success font-semibold">0 Critical Gaps</span>
                )}
              </div>
            </div>
          ) : (
            <div className="text-xs text-text-secondary mt-2">
              Setup profile to evaluate
            </div>
          )}
        </Link>

        {/* D. CONSISTENCY & STREAK */}
        <Link
          href="/progress"
          className="group rounded-2xl border border-border bg-surface p-5 shadow-xs hover:border-accent hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-text-muted mb-2">
            <span>Current Streak</span>
            <Flame className="h-4 w-4 text-warning group-hover:scale-110 transition-transform" />
          </div>

          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-text-darkest">
                {consistency?.currentStreak || 0}
              </span>
              <span className="text-xs font-bold text-text-muted">Day Streak</span>
            </div>
            <div className="text-[11px] font-semibold text-text-secondary mt-1">
              Longest Streak: {consistency?.longestStreak || 0} days
            </div>

            <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] text-text-muted">
              <span>28-Day Cadence</span>
              <span className="font-semibold text-text-primary">
                {consistency?.activeDays28 || 0} Active Days
              </span>
            </div>
          </div>
        </Link>

        {/* ROADMAP CURRICULUM OVERVIEW */}
        <Link
          href="/roadmap"
          className="group rounded-2xl border border-border bg-surface p-5 shadow-xs hover:border-accent hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-text-muted mb-2">
            <span>Roadmap Milestones</span>
            <Compass className="h-4 w-4 text-accent group-hover:scale-110 transition-transform" />
          </div>

          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-text-darkest">
                {derivedRoadmap?.completedNodesCount || 0}
              </span>
              <span className="text-xs font-bold text-text-muted">
                / {derivedRoadmap?.totalNodes || 42} Nodes
              </span>
            </div>
            <div className="text-[11px] font-semibold text-text-secondary mt-1">
              {derivedRoadmap?.overallProgress || 0}% Completed
            </div>

            <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] text-text-muted">
              <span>Active Curriculum</span>
              <span className="font-semibold text-text-primary">6 Stages</span>
            </div>
          </div>
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* H. NEXT BEST ACTION (High impact recommendation) */}
      {/* ========================================================================= */}
      {primaryRecommendation && (
        <div className="rounded-2xl border border-accent/30 bg-accent-muted/10 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-2xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                  Next Best Action • Priority {primaryRecommendation.priorityLabel}
                </span>
              </div>
              <h2 className="text-base font-bold text-text-darkest mt-0.5">
                {primaryRecommendation.title}
              </h2>
              <p className="text-xs text-text-secondary mt-0.5 leading-relaxed max-w-2xl">
                {primaryRecommendation.reason}
              </p>
            </div>
          </div>

          <Link
            href={primaryRecommendation.actionHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-accent-hover transition-colors"
          >
            <span>{primaryRecommendation.actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TWO COLUMN GRID: Today's Prep (Tasks) + Next Milestone + Skill Gaps */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN (2 Cols): Tasks & Roadmap Milestone */}
        <div className="lg:col-span-2 space-y-6">
          {/* E. TODAY'S PREPARATION TASKS */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckSquare className="h-4 w-4 text-accent" />
                <h2 className="text-base font-bold text-text-darkest">
                  Active Preparation Tasks
                </h2>
              </div>
              <Link
                href="/tasks"
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>All tasks ({state.tasks?.length || 0})</span>
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            {actionableTasks.length > 0 ? (
              <div className="space-y-2.5">
                {actionableTasks.map((task) => {
                  const dueDateInfo = formatDueDate(task.dueDate);

                  return (
                    <div
                      key={task.id}
                      className="flex items-center justify-between rounded-xl border border-border bg-surface p-3.5 hover:border-border-dark transition-all text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Direct toggle button */}
                        <button
                          type="button"
                          onClick={() => handleTaskToggle(task)}
                          aria-label={`Mark ${task.title} as completed`}
                          className="h-5 w-5 shrink-0 rounded-md border border-border-dark flex items-center justify-center hover:border-accent cursor-pointer transition-colors"
                        >
                          {task.status === "completed" && (
                            <Check className="h-3.5 w-3.5 text-success stroke-[3]" />
                          )}
                        </button>

                        <div className="min-w-0">
                          <Link
                            href={`/tasks?taskId=${task.id}`}
                            className="font-semibold text-text-darkest hover:text-accent truncate block"
                          >
                            {task.title}
                          </Link>
                          <div className="flex items-center gap-2 text-[11px] text-text-muted mt-0.5">
                            <span>{task.category}</span>
                            {task.roadmapNodeId && (
                              <>
                                <span>•</span>
                                <Link
                                  href={`/roadmap?node=${task.roadmapNodeId}`}
                                  className="text-info hover:underline"
                                >
                                  Roadmap milestone
                                </Link>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {task.dueDate && (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                              dueDateInfo.isOverdue
                                ? "bg-danger-lightest text-danger"
                                : dueDateInfo.isToday
                                ? "bg-accent-muted text-accent"
                                : "text-text-muted"
                            }`}
                          >
                            {dueDateInfo.label}
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            task.priority === "high"
                              ? "bg-danger-lightest text-danger border border-danger/30"
                              : task.priority === "medium"
                              ? "bg-warning-lightest text-warning-foreground border border-warning/30"
                              : "bg-surface-secondary text-text-secondary"
                          }`}
                        >
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-6 text-center">
                <p className="text-xs text-text-muted mb-2">
                  All active preparation tasks completed! Great consistency.
                </p>
                <Link
                  href="/tasks"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create new study task</span>
                </Link>
              </div>
            )}
          </div>

          {/* G. NEXT ROADMAP MILESTONE (Prerequisite resolved, never locked) */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-accent" />
                <h2 className="text-base font-bold text-text-darkest">
                  Next Roadmap Milestone
                </h2>
              </div>
              <Link
                href="/roadmap"
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>Curriculum view</span>
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            {nextMilestone ? (
              <div className="rounded-xl border border-border bg-surface-secondary/40 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-text-muted">
                    {nextMilestone.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      nextMilestone.isInProgress
                        ? "bg-accent text-white"
                        : "bg-info-lightest text-info border border-info/30"
                    }`}
                  >
                    {nextMilestone.isInProgress ? "In Progress" : "Ready to Start"}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-text-darkest">
                    {nextMilestone.title}
                  </h3>
                  <p className="text-xs text-text-secondary mt-1 leading-relaxed line-clamp-2">
                    {nextMilestone.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs">
                  <span className="text-[11px] text-text-muted flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>~{nextMilestone.estimatedHours} hours estimated effort</span>
                  </span>

                  <Link
                    href={`/roadmap?node=${nextMilestone.id}`}
                    className="inline-flex items-center gap-1 font-bold text-accent hover:underline text-xs"
                  >
                    <span>Open Milestone Drawer</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-text-muted">
                Roadmap 100% completed! All 42 milestones achieved.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (1 Col): Skill Gaps + Recent Activity */}
        <div className="space-y-6">
          {/* F. PRIORITY SKILL GAPS */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-accent" />
                <h2 className="text-base font-bold text-text-darkest">
                  Priority Skill Gaps
                </h2>
              </div>
              <Link
                href="/skills"
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>All skills</span>
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            {topSkillGaps.length > 0 ? (
              <div className="space-y-3">
                {topSkillGaps.map((skill) => (
                  <div
                    key={skill.id}
                    className="rounded-xl border border-border bg-surface p-3 text-xs space-y-2 hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/skills?skill=${skill.id}`}
                        className="font-bold text-text-darkest hover:text-accent truncate block max-w-[180px]"
                      >
                        {skill.name}
                      </Link>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                          skill.gap >= 3
                            ? "bg-danger-lightest text-danger border border-danger/30"
                            : "bg-warning-lightest text-warning-foreground border border-warning/30"
                        }`}
                      >
                        {skill.gap >= 3 ? "Critical Gap" : "Needs Improvement"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-text-muted bg-surface-secondary/70 p-2 rounded-lg">
                      <span>
                        Current: <strong>L{skill.currentLevel}</strong>
                      </span>
                      <span>
                        Target: <strong>L{skill.requiredLevel}</strong>
                      </span>
                      <span className="text-warning font-bold">
                        Gap: {skill.gap} Levels
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px]">
                      {skill.roadmapNodeIds && skill.roadmapNodeIds.length > 0 ? (
                        <Link
                          href={`/roadmap?node=${skill.roadmapNodeIds[0]}`}
                          className="text-info hover:underline flex items-center gap-1"
                        >
                          <BookOpen className="h-3 w-3" />
                          <span>Roadmap topic</span>
                        </Link>
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}

                      <Link
                        href={`/skills?skill=${skill.id}`}
                        className="font-semibold text-accent hover:underline flex items-center gap-1"
                      >
                        <span>Assess</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-text-muted">
                No active critical skill gaps! All skills meet target benchmarks.
              </div>
            )}
          </div>

          {/* I. RECENT ACTIVITY HISTORY */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-text-darkest">
                Recent Activity
              </h2>
              <Link
                href="/progress"
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>Full history</span>
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            {recentActivities.length > 0 ? (
              <div className="space-y-3">
                {recentActivities.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-start gap-3 border-b border-border/40 pb-2.5 last:border-0 last:pb-0 text-xs"
                  >
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-text-secondary">
                      {act.type.includes("roadmap") ? (
                        <Compass className="h-3.5 w-3.5 text-accent" />
                      ) : act.type.includes("task") ? (
                        <CheckSquare className="h-3.5 w-3.5 text-success" />
                      ) : act.type.includes("skill") ? (
                        <Target className="h-3.5 w-3.5 text-warning" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-accent" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-text-darkest truncate">
                        {act.title}
                      </p>
                      <span className="text-[10px] text-text-muted">
                        {new Date(act.timestamp || act.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-text-muted text-center py-4">
                No activity recorded yet. Start a roadmap node or complete a task!
              </div>
            )}
          </div>

          {/* J. QUICK NAVIGATION LINKS */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
              Quick Workspace Navigation
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                href="/roadmap"
                className="flex items-center gap-2 p-2 rounded-xl bg-surface-secondary/70 hover:bg-surface-secondary text-text-darkest font-semibold transition-colors"
              >
                <Compass className="h-3.5 w-3.5 text-accent" />
                <span>Roadmap</span>
              </Link>
              <Link
                href="/tasks"
                className="flex items-center gap-2 p-2 rounded-xl bg-surface-secondary/70 hover:bg-surface-secondary text-text-darkest font-semibold transition-colors"
              >
                <CheckSquare className="h-3.5 w-3.5 text-success" />
                <span>Tasks</span>
              </Link>
              <Link
                href="/skills"
                className="flex items-center gap-2 p-2 rounded-xl bg-surface-secondary/70 hover:bg-surface-secondary text-text-darkest font-semibold transition-colors"
              >
                <Target className="h-3.5 w-3.5 text-warning" />
                <span>Skills</span>
              </Link>
              <Link
                href="/readiness"
                className="flex items-center gap-2 p-2 rounded-xl bg-surface-secondary/70 hover:bg-surface-secondary text-text-darkest font-semibold transition-colors"
              >
                <Award className="h-3.5 w-3.5 text-accent" />
                <span>Readiness</span>
              </Link>
              <Link
                href="/progress"
                className="flex items-center gap-2 p-2 rounded-xl bg-surface-secondary/70 hover:bg-surface-secondary text-text-darkest font-semibold transition-colors"
              >
                <TrendingUp className="h-3.5 w-3.5 text-accent" />
                <span>Progress</span>
              </Link>
              <Link
                href="/achievements"
                className="flex items-center gap-2 p-2 rounded-xl bg-surface-secondary/70 hover:bg-surface-secondary text-text-darkest font-semibold transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>Badges</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
