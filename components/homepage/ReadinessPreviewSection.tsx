import React from "react";
import Link from "next/link";
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  ArrowRight,
  ShieldAlert,
  BarChart3,
  Award,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

const CATEGORY_BREAKDOWN = [
  { name: "Technical Fundamentals", weight: 20, progress: 85, color: "success" as const },
  { name: "DSA & Problem Solving", weight: 20, progress: 70, color: "accent" as const },
  { name: "Projects & Portfolio", weight: 15, progress: 80, color: "success" as const },
  { name: "Interview Preparation", weight: 15, progress: 60, color: "info" as const },
  { name: "Aptitude & Logical", weight: 10, progress: 75, color: "info" as const },
  { name: "Communication Skills", weight: 10, progress: 80, color: "success" as const },
  { name: "Resume & Portfolio", weight: 10, progress: 75, color: "info" as const },
];

const CRITICAL_GAPS = [
  {
    skill: "Graph Algorithms & Shortest Path",
    category: "DSA & Problem Solving",
    score: 45,
    impact: "High Impact (-5.5 pts)",
    action: "Solve Dijkstra & Topological Sort patterns on LeetCode.",
  },
  {
    skill: "Operating Systems Concurrency",
    category: "Technical Fundamentals",
    score: 52,
    impact: "Medium Impact (-3.8 pts)",
    action: "Revise Mutex, Semaphores, and Deadlock prevention scenarios.",
  },
];

export function ReadinessPreviewSection(): React.JSX.Element {
  return (
    <section className="py-16 md:py-24 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
            <Award className="h-3.5 w-3.5" />
            Deterministic Readiness Engine
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-darkest sm:text-4xl">
            Objective Placement Readiness Scoring
          </h2>
          <p className="mt-3 text-base text-text-secondary leading-relaxed">
            Never wonder whether you are prepared for campus interviews. CareerPilot computes a deterministic score out of 100 based on verified milestone completion and core category weights.
          </p>
        </div>

        {/* Readiness Dashboard Container */}
        <div className="rounded-2xl border border-border bg-background/50 p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Score Gauge & Overview (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              {/* Score Card */}
              <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Overall Readiness
                  </span>
                  <Badge variant="accent">Advanced Level</Badge>
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-5xl font-extrabold tracking-tight text-text-darkest">
                    76
                  </span>
                  <span className="text-xl font-semibold text-text-muted">/ 100</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-success">
                    <TrendingUp className="h-4 w-4" />
                    +8 pts this month
                  </span>
                </div>

                {/* Score Level Explanation */}
                <p className="mt-4 text-xs text-text-secondary leading-relaxed">
                  You are currently in the <strong>Advanced</strong> band (60–79).
                  Reaching <strong>Interview Ready</strong> (80+) requires addressing two critical gaps in Graph Algorithms and Operating Systems.
                </p>

                {/* Level Scale */}
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-[11px] text-text-muted font-medium">
                    <span>Beginner (0-39)</span>
                    <span>Developing (40-59)</span>
                    <span className="text-accent font-bold">Advanced (60-79)</span>
                    <span>Ready (80-100)</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-surface-tertiary overflow-hidden flex">
                    <div className="w-[40%] bg-error/40 h-full" />
                    <div className="w-[20%] bg-warning/40 h-full" />
                    <div className="w-[20%] bg-accent h-full" />
                    <div className="w-[20%] bg-success/40 h-full" />
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5 text-success" />
                    Pure weighted formula
                  </span>
                  <span>Calculated from your current progress</span>
                </div>
              </div>

              {/* Recommendation Card */}
              <div className="rounded-xl border border-accent/20 bg-accent-muted/40 p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground shrink-0 mt-0.5">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-text-darkest">
                      Highest-Impact Action
                    </h4>
                    <p className="mt-1 text-xs text-text-secondary leading-relaxed">
                      Completing <strong>Graph Traversal & Shortest Path</strong> will boost your DSA score from 70% to 85%, adding approximately <strong>+3.0 overall readiness points</strong>.
                    </p>
                    <Link
                      href="/tasks"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-dark transition-colors"
                    >
                      <span>Add to today&apos;s preparation</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Category Breakdown & Critical Gaps (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category Breakdown Card */}
              <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-text-darkest flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-accent" />
                    Weighted Category Breakdown
                  </h3>
                  <span className="text-xs text-text-muted">Weight Sum: 100%</span>
                </div>

                <div className="space-y-3.5">
                  {CATEGORY_BREAKDOWN.map((cat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-text-primary">
                          {cat.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-text-muted">
                            Weight: {cat.weight}%
                          </span>
                          <span className="font-semibold text-text-primary">
                            {cat.progress}%
                          </span>
                        </div>
                      </div>
                      <ProgressBar
                        value={cat.progress}
                        size="sm"
                        color={cat.color}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Critical Gaps Alert Card */}
              <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-text-darkest flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-error" />
                    Identified Skill Gaps
                  </h3>
                  <Badge variant="error">2 Areas Need Focus</Badge>
                </div>

                <div className="space-y-3">
                  {CRITICAL_GAPS.map((gap, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-border-light bg-surface-secondary p-3 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-text-primary">
                          {gap.skill}
                        </span>
                        <span className="text-[11px] text-error font-medium">
                          {gap.impact}
                        </span>
                      </div>
                      <div className="text-text-secondary leading-normal mb-1.5">
                        {gap.action}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-text-muted">
                        <span>Category: {gap.category}</span>
                        <span>•</span>
                        <span>Current Mastery: {gap.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Caveat Notice as required by UI Rules */}
          <div className="mt-6 rounded-lg bg-surface-secondary border border-border px-4 py-3 text-center text-xs text-text-secondary">
            <strong>Note:</strong> The CareerPilot readiness score is an objective preparation indicator calculated from your completed syllabus and tasks. It is designed to guide study priorities and does not constitute a legal or contractual guarantee of job placement.
          </div>
        </div>
      </div>
    </section>
  );
}
