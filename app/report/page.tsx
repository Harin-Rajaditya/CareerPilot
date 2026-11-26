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
  Target,
  CheckSquare,
  Calendar,
  Flame,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { loadState } from "@/lib/storage";
import {
  CareerPilotState,
  PlacementReadinessEvaluation,
  PreparationProgressEvaluation,
  DerivedSkill,
  DerivedRoadmap,
  ConsistencyAnalytics,
} from "@/types";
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
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  const profile = state.profile;
  const targetRole = state.careerGoal?.roleName || profile?.targetRole || "Software Development Engineer (SDE)";
  const readiness = calculatePlacementReadiness(state);
  const progress = calculatePreparationProgress(state);
  const consistency = calculateConsistencyAnalytics(state.activityHistory || []);

  const skillTemplate = getSkillTemplate(state.careerGoal?.roleId, targetRole);
  const derivedSkills = deriveAllSkills(skillTemplate, state.skills || []);
  const criticalGaps = derivedSkills.filter((s) => s.gap >= 2);

  const roadmapTemplate = getRoadmapTemplate(state.careerGoal?.roleId, targetRole);
  const roadmap = calculateDerivedRoadmap(roadmapTemplate, state.roadmap);

  const totalTasks = state.tasks?.length || 0;
  const completedTasks = state.tasks?.filter((t) => t.status === "completed").length || 0;
  const earnedAchievements = state.achievements?.length || 0;

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 print:py-0 print:bg-white text-text-primary">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-8 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface border border-border shadow-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
            <span className="text-border">|</span>
            <span className="text-xs font-bold text-text-darkest">
              CareerPilot Comprehensive Preparation Report
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              data-testid="print-report-button"
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-accent-hover transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={() => downloadCareerPilotStateCsv(state)}
              data-testid="export-csv-button"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-text-darkest hover:border-accent transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-accent" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => downloadCareerPilotStateJson(state)}
              data-testid="export-json-button"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-text-darkest hover:border-accent transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-accent" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Report Document Container */}
      <main className="max-w-5xl mx-auto bg-surface border border-border rounded-2xl p-8 sm:p-12 shadow-sm print:shadow-none print:border-none print:p-0 space-y-8">
        {/* Document Header */}
        <header className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-lg font-black tracking-tight text-text-darkest">
                Career<span className="text-accent">Pilot</span>
              </span>
              <span className="text-xs font-semibold rounded-full bg-surface-secondary border border-border px-2.5 py-0.5 text-text-secondary ml-2">
                Official Student Report
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-text-darkest">
              {profile?.fullName || "Student Placement Readiness Dossier"}
            </h1>
            <p className="text-xs text-text-secondary mt-1">
              {profile?.college || state.onboardingProfile?.personal?.college ? `${profile?.college || state.onboardingProfile?.personal?.college} • ` : ""}
              {profile?.degree || state.onboardingProfile?.personal?.degree ? `${profile?.degree || state.onboardingProfile?.personal?.degree} ` : ""}
              {profile?.department || state.onboardingProfile?.personal?.branch ? `(${profile?.department || state.onboardingProfile?.personal?.branch})` : ""}
              {(profile?.graduationYear || state.onboardingProfile?.personal?.graduationYear) ? ` • Class of ${profile?.graduationYear || state.onboardingProfile?.personal?.graduationYear}` : ""}
            </p>
          </div>

          <div className="text-left sm:text-right text-xs text-text-muted space-y-1">
            <div>
              Generated:{" "}
              <strong className="text-text-primary">
                {new Date().toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </strong>
            </div>
            <div>
              Target Role: <strong className="text-accent">{targetRole}</strong>
            </div>
            <div>
              Timeline:{" "}
              <strong className="text-text-primary">
                {state.careerGoal?.targetDate || profile?.targetPlacementDate || state.onboardingProfile?.careerGoal?.placementTimeline || "Targeting Campus Drives"}
              </strong>
            </div>
          </div>
        </header>

        {/* Section 1: Core Performance Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-border bg-surface-secondary/40">
            <div className="flex items-center justify-between text-xs text-text-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Placement Readiness</span>
              <Award className="h-3.5 w-3.5 text-accent" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-text-darkest">
                {readiness.hasNumericScore ? readiness.displayScore : "—"}
              </span>
              <span className="text-xs text-text-muted">/ 100</span>
            </div>
            <div className="text-[11px] font-semibold text-accent capitalize mt-1">
              {readiness.level.replace("-", " ")} {readiness.isProvisional ? "(Provisional)" : ""}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border bg-surface-secondary/40">
            <div className="flex items-center justify-between text-xs text-text-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Preparation Progress</span>
              <TrendingUp className="h-3.5 w-3.5 text-accent" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-text-darkest">
                {progress.hasNumericScore ? `${progress.displayScore}%` : "—"}
              </span>
            </div>
            <div className="text-[11px] font-semibold text-accent mt-1">
              {progress.bandLabel}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border bg-surface-secondary/40">
            <div className="flex items-center justify-between text-xs text-text-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Roadmap Completion</span>
              <Compass className="h-3.5 w-3.5 text-accent" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-text-darkest">
                {roadmap.completedNodesCount}
              </span>
              <span className="text-xs text-text-muted">/ {roadmap.totalNodes} milestones</span>
            </div>
            <div className="text-[11px] font-semibold text-text-secondary mt-1">
              {roadmap.overallProgress}% of curriculum
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border bg-surface-secondary/40">
            <div className="flex items-center justify-between text-xs text-text-muted mb-1">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Consistency Streak</span>
              <Flame className="h-3.5 w-3.5 text-warning" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-text-darkest">
                {consistency.currentStreak}
              </span>
              <span className="text-xs text-text-muted">days</span>
            </div>
            <div className="text-[11px] font-semibold text-text-secondary mt-1">
              Longest: {consistency.longestStreak} days
            </div>
          </div>
        </section>

        {/* Section 2: Mathematical Breakdown (Readiness & Progress) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Readiness Dimensions */}
          <div className="p-5 rounded-xl border border-border space-y-3">
            <h2 className="text-sm font-bold text-text-darkest uppercase tracking-wider text-[11px] text-text-muted">
              Placement Readiness Dimensions (40/20/15/15/10)
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Technical Skills Competency</span>
                <strong className="text-text-darkest">{readiness.dimensions.skills.score} / 40</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Roadmap Coverage & Breadth</span>
                <strong className="text-text-darkest">{readiness.dimensions.roadmap.score} / 20</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Preparation Task Execution</span>
                <strong className="text-text-darkest">{readiness.dimensions.preparation.score} / 15</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Interview & Placement Rigor</span>
                <strong className="text-text-darkest">{readiness.dimensions.interview.score} / 15</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Consistency Routine (28 Days)</span>
                <strong className="text-text-darkest">{readiness.dimensions.consistency.score} / 10</strong>
              </div>
            </div>
          </div>

          {/* Progress Dimensions */}
          <div className="p-5 rounded-xl border border-border space-y-3">
            <h2 className="text-sm font-bold text-text-darkest uppercase tracking-wider text-[11px] text-text-muted">
              Preparation Progress Weights (50% / 30% / 20%)
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Roadmap Milestone Completion (50%)</span>
                <strong className="text-text-darkest">{progress.dimensions.roadmap.score.toFixed(1)} / 50 pts</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Active Task Completion (30%)</span>
                <strong className="text-text-darkest">{progress.dimensions.tasks.score.toFixed(1)} / 30 pts</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Skill Assessment Coverage (20%)</span>
                <strong className="text-text-darkest">{progress.dimensions.skills.score.toFixed(1)} / 20 pts</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Total Active Tasks</span>
                <strong className="text-text-darkest">{completedTasks} completed / {totalTasks} total</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/50">
                <span>Earned Achievements</span>
                <strong className="text-text-darkest">{earnedAchievements} / 23 unlocked</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: High Priority Skill Gaps */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-text-darkest uppercase tracking-wider text-[11px] text-text-muted">
              Priority Skill Gaps Requiring Attention
            </h2>
            <span className="text-xs text-text-muted">
              {criticalGaps.length} skill gap{criticalGaps.length === 1 ? "" : "s"} identified
            </span>
          </div>

          {criticalGaps.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-surface-secondary text-text-secondary border-b border-border">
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
                    <tr key={skill.id} className="hover:bg-surface-secondary/40">
                      <td className="py-2.5 px-3 font-bold text-text-darkest">{skill.name}</td>
                      <td className="py-2.5 px-3 text-text-secondary">{skill.category}</td>
                      <td className="py-2.5 px-3 font-medium">L{skill.requiredLevel} ({SKILL_LEVEL_NAMES[skill.requiredLevel]})</td>
                      <td className="py-2.5 px-3 font-medium">L{skill.currentLevel} ({SKILL_LEVEL_NAMES[skill.currentLevel]})</td>
                      <td className="py-2.5 px-3 font-bold text-warning">{skill.gap} Levels</td>
                      <td className="py-2.5 px-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          skill.status === "critical_gap"
                            ? "bg-danger-lightest text-danger"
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
            <div className="p-4 rounded-xl border border-success/30 bg-success-lightest/30 text-xs text-success-foreground">
              No critical skill gaps currently detected! All assessed skills meet or exceed their target benchmarks.
            </div>
          )}
        </section>

        {/* Section 4: Roadmap Curriculum Summary */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-darkest uppercase tracking-wider text-[11px] text-text-muted">
            Roadmap Stages & Curricular Execution
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {roadmap.stages.map((stage) => (
              <div key={stage.id} className="p-3.5 rounded-xl border border-border bg-surface-secondary/30 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-text-darkest truncate">
                    Stage 0{stage.stageNumber}: {stage.title}
                  </span>
                  <span className="text-[11px] font-semibold text-accent">{stage.progress}%</span>
                </div>
                <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-accent h-1.5 rounded-full transition-all"
                    style={{ width: `${stage.progress}%` }}
                  />
                </div>
                <div className="text-[10px] text-text-muted flex justify-between">
                  <span>{stage.completedCount} / {stage.totalCount} completed</span>
                  <span>{stage.estimatedHours}h estimated</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Document Footer */}
        <footer className="border-t border-border pt-6 text-center text-xs text-text-muted">
          <p>
            CareerPilot — Student Career Roadmap & Placement Readiness Tracking System.
          </p>
          <p className="text-[11px] mt-1">
            Deterministic LocalStorage-persisted analytics. Verified against canonical placement evaluation engines.
          </p>
        </footer>
      </main>
    </div>
  );
}
