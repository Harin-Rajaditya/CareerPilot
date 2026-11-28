"use client";

import type React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { formatDueDate } from "@/lib/tasks";
import type {
  DerivedRoadmap,
  DerivedRoadmapNode,
  DerivedRoadmapStage,
  DerivedSkill,
  PreparationTask,
} from "@/types";

type DashboardAction = {
  id: string;
  title: string;
  reason: string;
  priorityLabel: "high" | "medium" | "low";
  actionLabel: string;
  href: string;
};

type ActivityItem = {
  id: string;
  title: string;
  timestamp: string;
  eventLabel: string;
  href?: string;
};

type MetricProps = {
  label: string;
  value: string;
  suffix?: string;
  statusLabel: string;
  supportingText: string;
  progress: number | null;
  href: string;
  tone: "sage" | "steel";
  testId: string;
};

function LinearProgress({
  value,
  tone = "steel",
  label,
}: {
  value: number;
  tone?: "sage" | "steel";
  label: string;
}): React.JSX.Element {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
    >
      <div
        className={`h-full rounded-full ${tone === "sage" ? "bg-accent-sage" : "bg-accent-steel"}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function DashboardMetric({
  label,
  value,
  suffix,
  statusLabel,
  supportingText,
  progress,
  href,
  tone,
  testId,
}: MetricProps): React.JSX.Element {
  return (
    <Link
      href={href}
      data-testid={testId}
      className="group block min-w-0 p-5 transition-colors hover:bg-surface-subtle/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink-primary sm:p-6"
      aria-label={`${label}: ${value}${suffix ?? ""}. ${supportingText}. View details`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-micro text-ink-muted">{label}</span>
        <span className="text-xs font-medium text-ink-secondary transition-colors group-hover:text-ink-primary">
          View details <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-display tabular-nums text-4xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-[42px]">
          {value}
        </span>
        {suffix && (
          <span className="text-sm font-medium text-ink-muted">{suffix}</span>
        )}
      </div>

      <p className="mt-1 text-sm font-semibold text-ink-secondary">
        {statusLabel}
      </p>

      {progress !== null ? (
        <div className="mt-4">
          <LinearProgress value={progress} tone={tone} label={label} />
        </div>
      ) : (
        <div className="mt-4 h-1.5 w-full rounded-full bg-surface-subtle" />
      )}

      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
        {supportingText}
      </p>
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}): React.JSX.Element {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="font-micro text-ink-muted">{eyebrow}</p>
        <h2 className="mt-1 font-display text-lg font-semibold tracking-[-0.025em] text-ink-primary">
          {title}
        </h2>
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-ink-secondary underline-offset-4 transition-colors hover:text-ink-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
        >
          {linkLabel}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

const priorityClass: Record<DashboardAction["priorityLabel"], string> = {
  high: "text-accent-terracotta",
  medium: "text-accent-steel",
  low: "text-ink-muted",
};

export function PriorityActionsSection({
  actions,
  setupRequired,
}: {
  actions: DashboardAction[];
  setupRequired: boolean;
}): React.JSX.Element {
  return (
    <section
      className="rounded-lg border border-border-hairline bg-surface p-5 sm:p-6"
      data-testid="dashboard-priority-actions"
    >
      <SectionHeading eyebrow="WHAT TO FOCUS ON" title="Priority actions" />
      {setupRequired ? (
        <div className="mt-5 border-t border-border-hairline pt-4">
          <p className="text-sm text-ink-secondary">
            Set your career goal to receive recommendations connected to your target role.
          </p>
          <Link
            href="/onboarding"
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
          >
            Set up career goal
          </Link>
        </div>
      ) : actions.length > 0 ? (
        <div className="mt-4 divide-y divide-border-hairline">
          {actions.slice(0, 3).map((action, index) => (
            <div
              key={action.id}
              className="grid grid-cols-[30px_minmax(0,1fr)] gap-3 py-4 first:pt-2 last:pb-0"
            >
              <span className="pt-0.5 font-display text-lg font-semibold tabular-nums text-ink-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3 className="text-sm font-semibold leading-snug text-ink-primary">
                    {action.title}
                  </h3>
                  <span className={`font-micro ${priorityClass[action.priorityLabel]}`}>
                    {action.priorityLabel} priority
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-ink-secondary">
                  {action.reason}
                </p>
                {index === 0 ? (
                  <Link
                    href={action.href}
                    className="mt-3 inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-accent-terracotta px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
                  >
                    {action.actionLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href={action.href}
                    className="mt-3 inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-accent-steel underline-offset-4 hover:text-ink-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
                  >
                    {action.actionLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 border-t border-border-hairline pt-4 text-sm leading-relaxed text-ink-secondary">
          No immediate recommendation is available. Continue your roadmap or review your preparation data to generate the next set of actions.
        </p>
      )}
    </section>
  );
}

export function ActiveTasksSection({
  tasks,
  totalActiveTasks,
  onToggle,
  className,
}: {
  tasks: PreparationTask[];
  totalActiveTasks: number;
  onToggle: (task: PreparationTask) => void;
  className?: string;
}): React.JSX.Element {
  return (
    <section
      className={`rounded-lg border border-border-hairline bg-surface p-5 sm:p-6 ${className || ""}`}
      data-testid="dashboard-active-tasks"
    >
      <SectionHeading
        eyebrow="PREPARATION EXECUTION"
        title="Active tasks"
        href="/tasks"
        linkLabel={`All tasks · ${totalActiveTasks}`}
      />

      {tasks.length > 0 ? (
        <div className="mt-4 divide-y divide-border-hairline">
          {tasks.map((task) => {
            const due = formatDueDate(task.dueDate);
            const isUrgent = due.isOverdue || task.priority === "high";

            return (
              <div
                key={task.id}
                className="flex items-start gap-3 py-3.5 first:pt-2 last:pb-0"
              >
                <button
                  type="button"
                  onClick={() => onToggle(task)}
                  aria-label={`Mark ${task.title} complete`}
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-ink-muted bg-surface transition-colors hover:border-accent-sage hover:bg-accent-sage-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
                >
                  {task.status === "completed" && (
                    <Check className="h-3.5 w-3.5 text-accent-sage" aria-hidden="true" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/tasks?taskId=${encodeURIComponent(task.id)}`}
                    className="block text-sm font-medium leading-snug text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
                  >
                    {task.title}
                  </Link>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ink-muted">
                    <span>{task.category}</span>
                    {task.roadmapNodeId && (
                      <>
                        <span aria-hidden="true">·</span>
                        <Link
                          href={`/roadmap?node=${encodeURIComponent(task.roadmapNodeId)}`}
                          className="text-accent-steel underline-offset-2 hover:underline"
                        >
                          Roadmap topic
                        </Link>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
                  {task.dueDate && (
                    <span
                      className={`text-[11px] font-medium ${due.isOverdue ? "text-accent-terracotta" : due.isToday ? "text-accent-steel" : "text-ink-muted"}`}
                    >
                      {due.label}
                    </span>
                  )}
                  <span
                    className={`font-micro ${isUrgent ? "text-accent-terracotta" : task.priority === "medium" ? "text-ink-secondary" : "text-ink-muted"}`}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 border-t border-border-hairline pt-4">
          <p className="text-sm text-ink-secondary">
            No active preparation tasks. Add a focused task to make your next study session concrete.
          </p>
          <Link
            href="/tasks"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-steel underline-offset-4 hover:text-ink-primary hover:underline"
          >
            Create a preparation task
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}

export function RoadmapFocusSection({
  hasCareerGoal,
  roadmap,
  currentStage,
  nextMilestone,
}: {
  hasCareerGoal: boolean;
  roadmap: DerivedRoadmap | null;
  currentStage: DerivedRoadmapStage | null;
  nextMilestone: DerivedRoadmapNode | null;
}): React.JSX.Element {
  return (
    <section
      className="rounded-lg border border-border-hairline bg-surface p-5 sm:p-6"
      data-testid="dashboard-roadmap-focus"
    >
      <SectionHeading
        eyebrow="LEARNING JOURNEY"
        title="Roadmap focus"
        href="/roadmap"
        linkLabel="Open roadmap"
      />

      {!hasCareerGoal || !roadmap ? (
        <p className="mt-4 border-t border-border-hairline pt-4 text-sm leading-relaxed text-ink-secondary">
          Your learning roadmap will appear here after you set a target career role.
        </p>
      ) : (
        <>
          <div className="mt-4 border-t border-border-hairline pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-ink-muted">Curriculum completed</span>
              <span className="font-display text-lg font-semibold tabular-nums text-ink-primary">
                {roadmap.completedNodesCount}
                <span className="ml-1 text-xs font-medium text-ink-muted">
                  / {roadmap.totalNodes}
                </span>
              </span>
            </div>
            <div className="mt-2">
              <LinearProgress
                value={roadmap.overallProgress}
                tone="sage"
                label="Overall roadmap completion"
              />
            </div>
            <p className="mt-2 text-xs text-ink-muted">
              {roadmap.overallProgress}% of your defined curriculum
            </p>
          </div>

          {currentStage && (
            <div className="mt-5">
              <p className="font-micro text-ink-muted">
                STAGE {String(currentStage.stageNumber).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-ink-primary">
                {currentStage.title}
              </h3>
              <div className="mt-2 flex items-center justify-between gap-3 text-xs text-ink-secondary">
                <span>{currentStage.completedCount} of {currentStage.totalCount} milestones</span>
                <span className="tabular-nums">{currentStage.progress}%</span>
              </div>
              <div className="mt-1.5">
                <LinearProgress
                  value={currentStage.progress}
                  tone="steel"
                  label={`${currentStage.title} stage completion`}
                />
              </div>
            </div>
          )}

          {nextMilestone ? (
            <div className="mt-5 border-t border-border-hairline pt-4">
              <p className="font-micro text-ink-muted">
                {nextMilestone.isInProgress ? "CONTINUE WITH" : "NEXT AVAILABLE MILESTONE"}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-ink-primary">
                {nextMilestone.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                {nextMilestone.description}
              </p>
              <Link
                href={`/roadmap?node=${encodeURIComponent(nextMilestone.id)}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-steel underline-offset-4 hover:text-ink-primary hover:underline"
              >
                {nextMilestone.isInProgress ? "Continue milestone" : "Start available milestone"}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : roadmap.totalNodes > 0 && roadmap.completedNodesCount === roadmap.totalNodes ? (
            <p className="mt-5 border-t border-border-hairline pt-4 text-sm text-accent-sage">
              All roadmap milestones are complete.
            </p>
          ) : (
            <p className="mt-5 border-t border-border-hairline pt-4 text-sm text-ink-secondary">
              There is no available milestone to start right now. Review prerequisite progress in your roadmap.
            </p>
          )}
        </>
      )}
    </section>
  );
}

export function SkillFocusSection({
  hasCareerGoal,
  assessedCount,
  skills,
  className,
}: {
  hasCareerGoal: boolean;
  assessedCount: number;
  skills: DerivedSkill[];
  className?: string;
}): React.JSX.Element {
  return (
    <section
      className={`rounded-lg border border-border-hairline bg-surface p-5 sm:p-6 ${className || ""}`}
      data-testid="dashboard-skill-focus"
    >
      <SectionHeading
        eyebrow="COMPETENCY DEVELOPMENT"
        title="Skills to strengthen"
        href="/skills"
        linkLabel="All skills"
      />

      {!hasCareerGoal ? (
        <p className="mt-4 border-t border-border-hairline pt-4 text-sm leading-relaxed text-ink-secondary">
          Set a target role to see the competencies associated with your career path.
        </p>
      ) : assessedCount === 0 ? (
        <p className="mt-4 border-t border-border-hairline pt-4 text-sm leading-relaxed text-ink-secondary">
          No skill assessments are recorded yet. Assess your competencies to identify where focused practice can help.
        </p>
      ) : skills.length > 0 ? (
        <div className="mt-4 divide-y divide-border-hairline">
          {skills.map((skill) => (
            <div key={skill.id} className="py-3.5 first:pt-2 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <Link
                  href={`/skills?skill=${encodeURIComponent(skill.id)}`}
                  className="min-w-0 text-sm font-semibold text-ink-primary underline-offset-4 hover:underline"
                >
                  {skill.name}
                </Link>
                <span
                  className={`font-micro ${skill.gap >= 3 ? "text-accent-terracotta" : "text-ink-secondary"}`}
                >
                  {skill.gap >= 3 ? "Critical gap" : "Needs improvement"}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span>Current <strong className="font-semibold text-ink-secondary">L{skill.currentLevel}</strong></span>
                <span>Required <strong className="font-semibold text-ink-secondary">L{skill.requiredLevel}</strong></span>
                <span className={skill.gap >= 3 ? "font-semibold text-accent-terracotta" : "font-semibold text-ink-secondary"}>
                  Gap {skill.gap} {skill.gap === 1 ? "level" : "levels"}
                </span>
              </div>
              {skill.roadmapNodeIds && skill.roadmapNodeIds.length > 0 && (
                <Link
                  href={`/roadmap?node=${encodeURIComponent(skill.roadmapNodeIds[0])}`}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-accent-steel underline-offset-2 hover:text-ink-primary hover:underline"
                >
                  Related roadmap topic
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 border-t border-border-hairline pt-4">
          <p className="text-sm text-ink-secondary">
            Your recorded assessments show no gaps of two or more levels.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Keep reviewing your skill profile as you gain experience.
          </p>
        </div>
      )}
    </section>
  );
}

function formatActivityDate(timestamp: string): string {
  const parsed = new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) return "Recently recorded";

  return parsed.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: parsed.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  });
}

export function RecentActivitySection({
  activities,
}: {
  activities: ActivityItem[];
}): React.JSX.Element {
  return (
    <section
      className="rounded-lg border border-border-hairline bg-surface p-5 sm:p-6"
      data-testid="dashboard-recent-activity"
    >
      <SectionHeading
        eyebrow="PREPARATION HISTORY"
        title="Recent activity"
        href="/progress"
        linkLabel="Full history"
      />

      {activities.length > 0 ? (
        <ol className="mt-4 divide-y divide-border-hairline">
          {activities.map((activity) => (
            <li key={activity.id} className="flex items-start gap-3 py-3 first:pt-2 last:pb-0">
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-steel"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                {activity.href ? (
                  <Link
                    href={activity.href}
                    className="text-sm font-medium text-ink-primary underline-offset-4 hover:underline"
                  >
                    {activity.title}
                  </Link>
                ) : (
                  <p className="text-sm font-medium text-ink-primary">{activity.title}</p>
                )}
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                  <span>{activity.eventLabel}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={activity.timestamp}>
                    {formatActivityDate(activity.timestamp)}
                  </time>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 border-t border-border-hairline pt-4 text-sm leading-relaxed text-ink-secondary">
          Your completed tasks, roadmap milestones and skill assessments will appear here as you make progress.
        </p>
      )}
    </section>
  );
}

export function DashboardLoadingState(): React.JSX.Element {
  return (
    <div className="w-full space-y-7 py-7" aria-label="Loading dashboard">
      <div className="space-y-3">
        <div className="h-3 w-28 animate-pulse rounded bg-surface-subtle" />
        <div className="h-9 w-64 max-w-full animate-pulse rounded bg-surface-subtle" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-surface-subtle" />
      </div>
      <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-border-hairline bg-surface sm:grid-cols-2">
        <div className="space-y-4 border-b border-border-hairline p-6 sm:border-b-0 sm:border-r">
          <div className="h-3 w-32 animate-pulse rounded bg-surface-subtle" />
          <div className="h-10 w-24 animate-pulse rounded bg-surface-subtle" />
          <div className="h-1.5 w-full animate-pulse rounded-full bg-surface-subtle" />
        </div>
        <div className="space-y-4 p-6">
          <div className="h-3 w-32 animate-pulse rounded bg-surface-subtle" />
          <div className="h-10 w-24 animate-pulse rounded bg-surface-subtle" />
          <div className="h-1.5 w-full animate-pulse rounded-full bg-surface-subtle" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="h-64 animate-pulse rounded-lg border border-border-hairline bg-surface" />
        <div className="h-64 animate-pulse rounded-lg border border-border-hairline bg-surface" />
      </div>
    </div>
  );
}

export type { ActivityItem, DashboardAction };
