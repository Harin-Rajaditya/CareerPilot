"use client";

import React from "react";
import { AchievementEvaluationItem } from "@/lib/achievements";
import { AchievementCategory } from "@/types";

interface AchievementProgressProps {
  items: AchievementEvaluationItem[];
}

const CATEGORY_META: Record<AchievementCategory, { label: string; color: string }> = {
  roadmap: { label: "Roadmap Milestones", color: "bg-blue-500" },
  tasks: { label: "Task Execution", color: "bg-cyan-500" },
  skills: { label: "Skill Assessments", color: "bg-purple-500" },
  consistency: { label: "Preparation Consistency", color: "bg-amber-500" },
  readiness: { label: "Placement Readiness", color: "bg-emerald-500" },
  progress: { label: "Overall Progress", color: "bg-indigo-500" },
};

export function AchievementProgress({ items }: AchievementProgressProps): React.JSX.Element {
  const categories: AchievementCategory[] = [
    "roadmap",
    "tasks",
    "skills",
    "consistency",
    "readiness",
    "progress",
  ];

  return (
    <div
      data-testid="achievement-progress-breakdown"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h3 className="text-sm font-bold text-text-darkest">Domain Attainment Breakdown</h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Milestone distribution across preparation domains.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const catItems = items.filter((i) => i.definition.category === cat);
          const total = catItems.length;
          const earned = catItems.filter((i) => i.isEarned).length;
          const pct = total > 0 ? Math.round((earned / total) * 100) : 0;
          const meta = CATEGORY_META[cat];

          return (
            <div
              key={cat}
              data-testid={`domain-progress-${cat}`}
              className="p-3.5 rounded-2xl border border-border-light bg-surface-secondary/50 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-text-darkest">{meta.label}</span>
                <span className="font-mono text-text-secondary text-[11px]">
                  {earned}/{total} ({pct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-border-light">
                <div
                  className={`h-full rounded-full ${meta.color} transition-all duration-300`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
