import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  CheckCircle2,
  Flame,
  TrendingUp,
  AlertTriangle,
  Target,
  Sparkles,
  Calendar,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function HeroSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28">
      {/* Background soft glow accents */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-40">
        <div className="h-[480px] w-[640px] rounded-full bg-accent-light/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-text-secondary shadow-sm mb-6">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>Student Career Roadmap & Placement Readiness System</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-text-darkest sm:text-5xl lg:text-6xl leading-[1.15]">
            Master Your Placement Roadmap.{" "}
            <span className="text-accent">Track Readiness</span> with Precision.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Stop managing aptitude, DSA, core CS, and mock interviews across disconnected tabs.
            CareerPilot gives you a structured roadmap, skill-gap visibility, and an objective placement readiness score.
          </p>

          {/* Call to Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/onboarding"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-semibold text-accent-foreground shadow-sm transition hover:bg-accent-dark active:scale-[0.98]"
            >
              <span>Start My Roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#roadmap-preview"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-base font-semibold text-text-primary shadow-sm transition hover:bg-surface-secondary"
            >
              <Compass className="h-4 w-4 text-accent" />
              <span>Explore Preview</span>
            </a>
          </div>

          <div className="mt-4 flex items-center justify-center gap-6 text-xs text-text-muted">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              Private by design
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              No backend required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              Tailored for campus placements
            </span>
          </div>
        </div>

        {/* High-Fidelity SaaS Product Preview Mock Card */}
        <div className="mt-12 sm:mt-16 mx-auto max-w-5xl">
          <div className="rounded-2xl border border-border bg-surface shadow-xl overflow-hidden transition-all duration-300">
            {/* Window Browser Header */}
            <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400 inline-block" />
                <span className="h-3 w-3 rounded-full bg-amber-400 inline-block" />
                <span className="h-3 w-3 rounded-full bg-emerald-400 inline-block" />
                <span className="ml-2 text-xs font-medium text-text-muted">
                  careerpilot.app / dashboard / software-engineer
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="accent">Placement Target: Oct 2026</Badge>
              </div>
            </div>

            {/* Dashboard Content Mock */}
            <div className="p-4 sm:p-6 bg-background/50 space-y-6">
              {/* Profile Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-bold text-accent">
                    DS
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-darkest">
                      Demo Student
                    </h3>
                    <p className="text-xs text-text-secondary">
                      B.Tech Computer Science • Target Role: SDE I (Product)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-semibold text-text-primary">
                      Daily Preparation
                    </div>
                    <div className="text-xs text-text-muted">90 / 120 mins completed</div>
                  </div>
                  <Badge variant="success">Active Journey</Badge>
                </div>
              </div>

              {/* Stat Cards Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {/* Stat 1 */}
                <div className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-text-secondary">
                      Readiness Score
                    </span>
                    <TrendingUp className="h-4 w-4 text-accent" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold text-text-primary">
                      76
                    </span>
                    <span className="text-xs text-text-muted">/100</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <Badge variant="accent" className="text-[10px] py-0 px-2">
                      Advanced Level
                    </Badge>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-text-secondary">
                      Roadmap Completed
                    </span>
                    <Target className="h-4 w-4 text-info" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold text-text-primary">
                      68%
                    </span>
                    <span className="text-xs text-success font-medium">+4% this week</span>
                  </div>
                  <div className="mt-2">
                    <ProgressBar value={68} size="sm" color="accent" />
                  </div>
                </div>

                {/* Stat 3 */}
                <div className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-text-secondary">
                      Prep Consistency
                    </span>
                    <Flame className="h-4 w-4 text-warning" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold text-text-primary">
                      14
                    </span>
                    <span className="text-xs text-text-muted">Days Streak</span>
                  </div>
                  <p className="mt-2 text-[11px] text-text-muted">
                    Best: 18 days
                  </p>
                </div>

                {/* Stat 4 */}
                <div className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-text-secondary">
                      Critical Gaps
                    </span>
                    <AlertTriangle className="h-4 w-4 text-error" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold text-error">
                      2
                    </span>
                    <span className="text-xs text-text-muted">Need attention</span>
                  </div>
                  <p className="mt-2 text-[11px] text-error font-medium">
                    Graphs & OS Concurrency
                  </p>
                </div>
              </div>

              {/* Two Column Detail: Next Milestone + Today's Tasks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Milestone Card */}
                <div className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary flex items-center gap-1.5">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      Active Milestone
                    </h4>
                    <span className="text-[11px] text-accent font-medium">
                      Stage 3 of 6
                    </span>
                  </div>
                  <div className="mt-3">
                    <h5 className="text-sm font-semibold text-text-darkest">
                      Dynamic Programming & Graph Traversal
                    </h5>
                    <p className="mt-1 text-xs text-text-secondary leading-normal">
                      Master BFS, DFS, Shortest Path algorithms, and 1D/2D memoization patterns.
                    </p>
                    <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
                      <span>4 of 6 sub-topics completed</span>
                      <span className="font-semibold text-text-primary">66%</span>
                    </div>
                    <div className="mt-1.5">
                      <ProgressBar value={66} size="sm" color="accent" />
                    </div>
                  </div>
                </div>

                {/* Today's Tasks Card */}
                <div className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-info" />
                      Today&apos;s High-Priority Tasks
                    </h4>
                    <span className="text-[11px] text-text-muted">2 of 3 done</span>
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between rounded-lg bg-surface-secondary p-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span className="line-through text-text-muted">
                          Solve 3 LeetCode Mediums on Two-Pointers
                        </span>
                      </div>
                      <Badge variant="success" className="text-[10px]">Done</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-surface-secondary p-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span className="line-through text-text-muted">
                          Review DBMS Indexing & B-Trees
                        </span>
                      </div>
                      <Badge variant="success" className="text-[10px]">Done</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-accent-muted/40 p-2 border border-accent/20">
                      <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-accent inline-block" />
                        <span className="font-medium text-text-primary">
                          Revise System Architecture for Portfolio Project
                        </span>
                      </div>
                      <Badge variant="accent" className="text-[10px]">In Progress</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
