import React from "react";
import { AchievementEvaluationItem } from "@/lib/achievements";
import { AchievementCategory } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface AchievementProgressProps {
  items: AchievementEvaluationItem[];
}

const CATEGORY_META: Record<AchievementCategory, { label: string }> = {
  roadmap: { label: "Roadmap milestones" },
  tasks: { label: "Task execution" },
  skills: { label: "Skill assessments" },
  consistency: { label: "Preparation consistency" },
  readiness: { label: "Placement readiness" },
  progress: { label: "Overall progress" },
};

const CATEGORIES: AchievementCategory[] = [
  "roadmap", "tasks", "skills", "consistency", "readiness", "progress",
];

export function AchievementProgress({ items }: AchievementProgressProps): React.JSX.Element {
  return (
    <section data-testid="achievement-progress-breakdown" className="space-y-3 border-y border-border-hairline bg-surface py-5">
      <div className="px-4 sm:px-5">
        <p className="font-micro text-ink-muted">SIX RECOGNITION DOMAINS</p>
        <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">Catalog attainment by domain</h2>
      </div>

      <div className="divide-y divide-border-hairline border-y border-border-hairline px-4 sm:px-5">
        {CATEGORIES.map((category) => {
          const categoryItems = items.filter((item) => item.definition.category === category);
          const total = categoryItems.length;
          const earned = categoryItems.filter((item) => item.isEarned).length;
          const percentage = total > 0 ? Math.round((earned / total) * 100) : 0;
          return (
            <div key={category} data-testid={"domain-progress-" + category} className="grid gap-2 py-3 sm:grid-cols-[minmax(170px,0.8fr)_minmax(0,1.4fr)_100px] sm:items-center sm:gap-4">
              <span className="text-xs font-semibold text-ink-primary">{CATEGORY_META[category].label}</span>
              <ProgressBar value={percentage} size="sm" color={percentage === 100 ? "success" : "accent"}/>
              <span className="text-xs tabular-nums text-ink-secondary sm:text-right">{earned}/{total} <span className="text-ink-muted">· {percentage}%</span></span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
