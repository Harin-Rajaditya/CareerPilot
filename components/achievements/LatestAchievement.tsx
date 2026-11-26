"use client";

import React from "react";
import { Sparkles, Calendar, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { AchievementEvaluationItem } from "@/lib/achievements";

interface LatestAchievementProps {
  latest?: AchievementEvaluationItem;
}

export function LatestAchievement({ latest }: LatestAchievementProps): React.JSX.Element {
  if (!latest || !latest.isEarned) {
    return (
      <div
        data-testid="latest-achievement-empty"
        className="rounded-2xl border border-dashed border-border bg-surface-secondary/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-text-darkest">No Achievements Unlocked Yet</h4>
            <p className="text-xs text-text-secondary mt-0.5">
              Complete your first roadmap milestone, complete a task, or assess a skill to unlock your first career recognition.
            </p>
          </div>
        </div>
        <Link
          href="/roadmap"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline shrink-0"
        >
          <span>Explore Roadmap</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  const formattedDate = latest.earnedAt
    ? new Date(latest.earnedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently";

  return (
    <div
      data-testid="latest-achievement-card"
      className="rounded-2xl border border-accent/20 bg-accent-muted/20 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-xs">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-accent">
              Latest Recognition
            </span>
            <span className="rounded-md bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold text-accent capitalize">
              {latest.definition.category}
            </span>
          </div>
          <h3 className="text-base font-extrabold text-text-darkest mt-0.5">
            {latest.definition.title}
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">{latest.definition.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-center shrink-0 text-xs font-medium text-text-muted bg-surface/80 border border-border px-3 py-1.5 rounded-xl">
        <Calendar className="h-3.5 w-3.5 text-accent" />
        <span>Unlocked on {formattedDate}</span>
      </div>
    </div>
  );
}
