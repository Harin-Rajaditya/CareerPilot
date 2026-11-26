import React from "react";
import Link from "next/link";
import { TrendingUp, Map as MapIcon, CheckSquare, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ProgressEmptyStateProps {
  reason?: "no-profile" | "insufficient-data";
}

export function ProgressEmptyState({
  reason = "insufficient-data",
}: ProgressEmptyStateProps): React.JSX.Element {
  if (reason === "no-profile") {
    return (
      <div
        data-testid="progress-empty-no-profile"
        className="mx-auto max-w-xl text-center py-16 px-4"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-muted text-accent">
          <TrendingUp className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-darkest">
          Complete Profile & Career Goal
        </h2>
        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          To measure preparation progress, CareerPilot requires your target role and career goal configuration.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/onboarding">
            <Button variant="primary" size="md" className="gap-2">
              <span>Complete Onboarding</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="progress-empty-state"
      className="mx-auto max-w-xl text-center py-16 px-4"
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-muted text-accent">
        <TrendingUp className="h-7 w-7" />
      </div>

      <h2 className="text-2xl font-extrabold tracking-tight text-text-darkest">
        Your progress story starts here.
      </h2>
      <p className="mt-2 text-sm text-text-secondary leading-relaxed">
        Preparation Progress begins as soon as you interact with your preparation workspace. Advance a roadmap topic, add your first preparation task, or audit your skill competencies.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
        <div className="p-4 rounded-2xl border border-border bg-surface hover:border-accent/40 transition-colors">
          <div className="flex items-center gap-2 text-accent font-bold text-xs mb-1">
            <MapIcon className="h-4 w-4" />
            <span>50% Roadmap Weight</span>
          </div>
          <p className="text-[11px] text-text-secondary mb-3">
            Begin with Stage 01 programming fundamentals and variables.
          </p>
          <Link href="/roadmap">
            <Button variant="outline" size="sm" className="w-full text-xs">
              Start Roadmap
            </Button>
          </Link>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-surface hover:border-accent/40 transition-colors">
          <div className="flex items-center gap-2 text-accent font-bold text-xs mb-1">
            <CheckSquare className="h-4 w-4" />
            <span>30% Task Weight</span>
          </div>
          <p className="text-[11px] text-text-secondary mb-3">
            Add your daily algorithmic, development, or core CS study tasks.
          </p>
          <Link href="/tasks">
            <Button variant="primary" size="sm" className="w-full text-xs">
              Add Preparation Task
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
