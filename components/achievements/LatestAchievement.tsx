import React from "react";
import { Calendar, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { AchievementEvaluationItem } from "@/lib/achievements";

interface LatestAchievementProps {
  latest?: AchievementEvaluationItem;
}

export function LatestAchievement({ latest }: LatestAchievementProps): React.JSX.Element {
  if (!latest || !latest.isEarned) {
    return (
      <section
        data-testid="latest-achievement-empty"
        className="flex flex-col gap-3 border-y border-dashed border-border-hairline bg-surface px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
      >
        <div className="flex min-w-0 items-start gap-3">
          <Award className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true"/>
          <div>
            <h2 className="text-sm font-semibold text-ink-primary">Your first recognition is still ahead</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">Complete a roadmap milestone, finish a preparation task or assess a skill to start your recognition history.</p>
          </div>
        </div>
        <Link href="/roadmap" className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:self-auto">
          Explore roadmap <ArrowRight className="h-3.5 w-3.5" aria-hidden="true"/>
        </Link>
      </section>
    );
  }

  const earnedDate = latest.earnedAt
    ? new Date(latest.earnedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : "Date unavailable";

  return (
    <section data-testid="latest-achievement-card" className="flex flex-col gap-3 border-y border-accent-sage/30 bg-accent-sage-subtle/40 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 items-start gap-3">
        <Award className="mt-0.5 h-5 w-5 shrink-0 text-accent-sage" aria-hidden="true"/>
        <div className="min-w-0">
          <p className="font-micro text-accent-sage">LATEST RECOGNITION · {latest.definition.category}</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">{latest.definition.title}</h2>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{latest.definition.description}</p>
        </div>
      </div>
      <div className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent-sage">
        <Calendar className="h-3.5 w-3.5" aria-hidden="true"/>
        Earned {earnedDate}
      </div>
    </section>
  );
}
