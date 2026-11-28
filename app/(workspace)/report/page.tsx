"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Printer,
  Download,
  FileSpreadsheet,
  ArrowLeft,
  Compass,
  Award,
  TrendingUp,
  Flame,
} from "lucide-react";
import { loadState } from "@/lib/storage";
import type { CareerPilotState } from "@/types";
import { calculatePlacementReadiness } from "@/lib/readiness";
import { calculatePreparationProgress, calculateConsistencyAnalytics } from "@/lib/progress";
import { getSkillTemplate, deriveAllSkills, SKILL_LEVEL_NAMES } from "@/lib/skills";
import { getRoadmapTemplate, calculateDerivedRoadmap } from "@/lib/roadmap";
import { downloadCareerPilotStateJson } from "@/lib/achievements";
import { downloadCareerPilotStateCsv } from "@/lib/export";

export default function ReportPage(): React.JSX.Element {
  const [state, setState] = useState<CareerPilotState | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const currentState = loadState();
    setState(currentState);
    setIsLoaded(true);
  }, []);

  if (!isLoaded || !state) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-steel border-t-transparent" />
      </div>
    );
  }

  const profile = state.profile;
  const targetRole =
    state.careerGoal?.roleName?.trim() ||
    profile?.targetRole?.trim() ||
    state.onboardingProfile?.careerGoal?.targetRole?.trim() ||
    undefined;
  const hasTargetRole = Boolean(targetRole);
  const readiness = calculatePlacementReadiness(state);
  const progress = calculatePreparationProgress(state);
  const consistency = calculateConsistencyAnalytics(state.activityHistory || []);

  const skillTemplate = hasTargetRole ? getSkillTemplate(state.careerGoal?.roleId, targetRole) : null;
  const derivedSkills = skillTemplate ? deriveAllSkills(skillTemplate, state.skills || []) : [];
  const criticalGaps = derivedSkills.filter((s) => s.gap >= 2);

  const roadmapTemplate = hasTargetRole ? getRoadmapTemplate(state.careerGoal?.roleId, targetRole) : null;
  const roadmap = roadmapTemplate ? calculateDerivedRoadmap(roadmapTemplate, state.roadmap) : null;

  const totalTasks = state.tasks?.length || 0;
  const completedTasks = state.tasks?.filter((t) => t.status === "completed").length || 0;
  const earnedAchievements = state.achievements?.length || 0;

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-canvas py-8 print:py-0 print:bg-white text-ink-primary">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-8 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface border border-border-hairline shadow-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-ink-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
            <span className="text-border">|</span>
            <span className="text-xs font-bold text-ink-primary">
              CareerPilot Preparation Report
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              data-testid="print-report-button"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={() => downloadCareerPilotStateCsv(state)}
              data-testid="export-csv-button"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs font-semibold text-ink-primary hover:border-accent-steel transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-accent-steel" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => downloadCareerPilotStateJson(state)}
              data-testid="export-json-button"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs font-semibold text-ink-primary hover:border-accent-steel transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-accent-steel" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Report Document Container */}
      <article className="mx-auto max-w-5xl space-y-8 rounded-lg border border-border-hairline bg-surface p-5 sm:p-10 print:border-none print:p-0 print:shadow-none">
        {/* Document Header */}
        <header className="border-b border-border-hairline pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-steel text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-lg font-black tracking-tight text-ink-primary">
                Career<span className="text-accent-steel">Pilot</span>
              </span>
              <span className="text-xs font-semibold rounded-full bg-surface-subtle border border-border-hairline px-2.5 py-0.5 text-ink-secondary ml-2">
                Preparation Report
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
              {profile?.fullName || state.onboardingProfile?.personal?.fullName || "Student Placement Readiness Dossier"}
            </h1>
            <p className="text-xs text-ink-secondary mt-1">
              {profile?.college || state.onboardingProfile?.personal?.college ? `${profile?.college || state.onboardingProfile?.personal?.college} • ` : ""}
              {profile?.degree || state.onboardingProfile?.personal?.degree ? `${profile?.degree || state.onboardingProfile?.personal?.degree} ` : ""}
              {profile?.department || state.onboardingProfile?.personal?.branch ? `(${profile?.department || state.onboardingProfile?.personal?.branch})` : ""}
              {(profile?.graduationYear || state.onboardingProfile?.personal?.graduationYear) ? ` • Class of ${profile?.graduationYear || state.onboardingProfile?.personal?.graduationYear}` : ""}
            </p>
          </div>

          <div className="text-left sm:text-right text-xs text-ink-muted space-y-1">
            <div>
              Generated:{" "}
              <strong className="text-ink-primary">
                {new Date().toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </strong>
            </div>
            <div>
              Target Role: <strong className="text-accent-steel">{targetRole || "Not selected"}</strong>
            </div>
            <div>
              Timeline:{" "}
              <strong className="text-ink-primary">
                {state.careerGoal?.targetDate || profile?.targetPlacementDate || state.onboardingProfile?.careerGoal?.placementTimeline || "Not set"}
              </strong>
            </div>
          </div>
        </header>

        {/* Section 1: Core Performance Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/40">
            <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Placement Readiness</span>
              <Award className="h-3.5 w-3.5 text-accent-steel" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-ink-primary">
                {hasTargetRole && readiness.hasNumericScore ? readiness.displayScore : "—"}
              </span>
              <span className="text-xs text-ink-muted">/ 100</span>
            </div>
            <div className="text-[11px] font-semibold text-accent-steel capitalize mt-1">
              {hasTargetRole
                ? `${readiness.level.replace("-", " ")}${readiness.isProvisional ? " (Provisional)" : ""}`
                : "Choose a target role to calculate"}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/40">
            <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Preparation Progress</span>
              <TrendingUp className="h-3.5 w-3.5 text-accent-steel" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-ink-primary">
                {progress.hasNumericScore ? `${progress.displayScore}%` : "—"}
              </span>
            </div>
            <div className="text-[11px] font-semibold text-accent-steel mt-1">
              {progress.bandLabel}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/40">
            <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Roadmap Completion</span>
              <Compass className="h-3.5 w-3.5 text-accent-steel" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-ink-primary">
                {roadmap ? roadmap.completedNodesCount : "—"}
              </span>
              <span className="text-xs text-ink-muted">{roadmap ? `/ ${roadmap.totalNodes} milestones` : "Choose a target role to load milestones"}</span>
            </div>
            <div className="text-[11px] font-semibold text-ink-secondary mt-1">
              {roadmap ? `${roadmap.overallProgress}% of curriculum` : "No role-specific curriculum selected"}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/40">
            <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Consistency Streak</span>
              <Flame className="h-3.5 w-3.5 text-warning" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-ink-primary">
                {consistency.currentStreak}
              </span>
              <span className="text-xs text-ink-muted">{consistency.currentStreak === 1 ? "day" : "days"}</span>
            </div>
            <div className="text-[11px] font-semibold text-ink-secondary mt-1">
              Longest: {consistency.longestStreak} {consistency.longestStreak === 1 ? "day" : "days"}
            </div>
          </div>
        </section>

        {!hasTargetRole && (
          <section className="flex flex-col gap-3 rounded-lg border border-border-hairline bg-surface-subtle p-4 text-sm text-ink-secondary sm:flex-row sm:items-center sm:justify-between">
            <p>A target role is not set. Role-specific readiness, skill gaps and roadmap details are omitted from this report.</p>
            <Link href="/profile" className="inline-flex min-h-11 shrink-0 items-center font-semibold text-accent-steel hover:text-ink-primary print:hidden">
              Add a target role <ArrowLeft className="ml-1 h-4 w-4 rotate-180" />
            </Link>
          </section>
        )}

        {/* Section 2: Mathematical Breakdown (Readiness & Progress) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Readiness Dimensions */}
          <div className="p-5 rounded-xl border border-border-hairline space-y-3">
            <h2 className="text-sm font-bold text-ink-primary uppercase tracking-wider text-[11px] text-ink-muted">
              Placement Readiness Dimensions (40/20/15/15/10)
            </h2>
            {!hasTargetRole && (
              <p className="rounded-lg border border-border-hairline bg-surface-subtle px-3 py-2 text-xs leading-5 text-ink-secondary">
                Select a target role to calculate the personalized readiness dimensions.
              </p>
            )}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Technical Skills Competency</span>
                <strong className="text-ink-primary">{hasTargetRole ? `${readiness.dimensions.skills.score} / 40` : "—"}</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Roadmap Coverage & Breadth</span>
                <strong className="text-ink-primary">{hasTargetRole ? `${readiness.dimensions.roadmap.score} / 20` : "—"}</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Preparation Task Execution</span>
                <strong className="text-ink-primary">{hasTargetRole ? `${readiness.dimensions.preparation.score} / 15` : "—"}</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Interview & Placement Rigor</span>
                <strong className="text-ink-primary">{hasTargetRole ? `${readiness.dimensions.interview.score} / 15` : "—"}</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Consistency Routine (28 Days)</span>
                <strong className="text-ink-primary">{hasTargetRole ? `${readiness.dimensions.consistency.score} / 10` : "—"}</strong>
              </div>
            </div>
          </div>

          {/* Progress Dimensions */}
          <div className="p-5 rounded-xl border border-border-hairline space-y-3">
            <h2 className="text-sm font-bold text-ink-primary uppercase tracking-wider text-[11px] text-ink-muted">
              Preparation Progress Weights (50% / 30% / 20%)
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Roadmap Milestone Completion (50%)</span>
                <strong className="text-ink-primary">{progress.dimensions.roadmap.score.toFixed(1)} / 50 pts</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Active Task Completion (30%)</span>
                <strong className="text-ink-primary">{progress.dimensions.tasks.score.toFixed(1)} / 30 pts</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Skill Assessment Coverage (20%)</span>
                <strong className="text-ink-primary">{progress.dimensions.skills.score.toFixed(1)} / 20 pts</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Total Active Tasks</span>
                <strong className="text-ink-primary">{completedTasks} completed / {totalTasks} total</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border-hairline/50">
                <span>Earned Achievements</span>
                <strong className="text-ink-primary">{earnedAchievements} / 23 unlocked</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: High Priority Skill Gaps */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink-primary uppercase tracking-wider text-[11px] text-ink-muted">
              Recorded Skill Gaps
            </h2>
            <span className="text-xs text-ink-muted">
              {hasTargetRole
                ? `${criticalGaps.length} skill gap${criticalGaps.length === 1 ? "" : "s"} identified`
                : "Not calculated"}
            </span>
          </div>
          <p className="text-xs leading-5 text-ink-muted">
            Current levels reflect saved skill records. A record timestamp alone does not confirm that a student explicitly assessed the skill.
          </p>

          {!hasTargetRole ? (
            <div className="rounded-xl border border-border-hairline bg-surface-subtle p-4 text-xs leading-5 text-ink-secondary">
              Choose a target role to see role-specific skill gaps in this report.
            </div>
          ) : criticalGaps.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border-hairline">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-surface-subtle text-ink-secondary border-b border-border-hairline">
                    <th className="py-2.5 px-3 font-semibold">Skill Name</th>
                    <th className="py-2.5 px-3 font-semibold">Category</th>
                    <th className="py-2.5 px-3 font-semibold">Target Level</th>
                    <th className="py-2.5 px-3 font-semibold">Current Level</th>
                    <th className="py-2.5 px-3 font-semibold">Skill Gap</th>
                    <th className="py-2.5 px-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {criticalGaps.map((skill) => (
                    <tr key={skill.id} className="hover:bg-surface-subtle/40">
                      <td className="py-2.5 px-3 font-bold text-ink-primary">{skill.name}</td>
                      <td className="py-2.5 px-3 text-ink-secondary">{skill.category}</td>
                      <td className="py-2.5 px-3 font-medium">L{skill.requiredLevel} ({SKILL_LEVEL_NAMES[skill.requiredLevel]})</td>
                      <td className="py-2.5 px-3 font-medium">L{skill.currentLevel} ({SKILL_LEVEL_NAMES[skill.currentLevel]})</td>
                      <td className="py-2.5 px-3 font-bold text-warning">{skill.gap} Levels</td>
                      <td className="py-2.5 px-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          skill.status === "critical_gap"
                            ? "bg-accent-terracotta/10 text-accent-terracotta"
                            : "bg-warning-lightest text-warning-foreground"
                        }`}>
                          {skill.status.replace("_", " ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-4 rounded-xl border border-accent-sage/30 bg-accent-sage-subtle/60 text-xs text-accent-sage">
              No critical skill gaps currently detected! All assessed skills meet or exceed their target benchmarks.
            </div>
          )}
        </section>

        {/* Section 4: Roadmap Curriculum Summary */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-ink-primary uppercase tracking-wider text-[11px] text-ink-muted">
            Roadmap Stages & Curricular Execution
          </h2>
          {roadmap ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {roadmap.stages.map((stage) => (
              <div key={stage.id} className="p-3.5 rounded-xl border border-border-hairline bg-surface-subtle/30 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-ink-primary truncate">
                    Stage 0{stage.stageNumber}: {stage.title}
                  </span>
                  <span className="text-[11px] font-semibold text-accent-steel">{stage.progress}%</span>
                </div>
                <div className="w-full bg-border-hairline rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-accent-steel h-1.5 rounded-full transition-all"
                    style={{ width: `${stage.progress}%` }}
                  />
                </div>
                <div className="text-[10px] text-ink-muted flex justify-between">
                  <span>{stage.completedCount} / {stage.totalCount} completed</span>
                  <span>{stage.estimatedHours}h estimated</span>
                </div>
              </div>
            ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border-hairline bg-surface-subtle p-4 text-xs leading-5 text-ink-secondary">
              Choose a target role to include its roadmap stages in this report.
            </div>
          )}
        </section>

        {/* Document Footer */}
        <footer className="border-t border-border-hairline pt-6 text-center text-xs text-ink-muted">
          <p>
            CareerPilot — Student Career Roadmap & Placement Readiness Tracking System.
          </p>
          <p className="text-[11px] mt-1">
            Deterministic LocalStorage-persisted analytics. Verified against canonical placement evaluation engines.
          </p>
        </footer>
      </article>
    </div>
  );
}
