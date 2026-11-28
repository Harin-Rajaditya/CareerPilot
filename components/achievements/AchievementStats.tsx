import React from "react";

interface AchievementStatsProps {
  totalCount: number;
  earnedCount: number;
  remainingCount: number;
  completionPercentage: number;
}

export function AchievementStats({
  totalCount,
  earnedCount,
  remainingCount,
  completionPercentage,
}: AchievementStatsProps): React.JSX.Element {
  const items = [
    { label: "Catalog milestones", value: totalCount, detail: "Across six domains", tone: "text-ink-primary" },
    { label: "Earned", value: earnedCount, detail: "Permanently retained", tone: "text-accent-sage" },
    { label: "Still locked", value: remainingCount, detail: "Progress toward criteria", tone: "text-ink-secondary" },
    { label: "Attainment", value: completionPercentage + "%", detail: "Catalog completion", tone: "text-accent-steel" },
  ];

  return (
    <section data-testid="achievement-stats" aria-label="Achievement summary" className="grid grid-cols-2 divide-x divide-y divide-border-hairline border-y border-border-hairline sm:grid-cols-4 sm:divide-y-0">
      {items.map((item, index) => (
        <div key={item.label} className={"min-w-0 py-3 " + (index % 2 === 0 ? "pl-0 pr-3" : "px-3") + (index >= 2 ? " sm:px-4" : "")}>
          <p className="font-micro text-ink-muted">{item.label}</p>
          <p
            data-testid={index === 0 ? "stat-total" : index === 1 ? "stat-earned" : index === 2 ? "stat-remaining" : "stat-percentage"}
            className={"mt-1 font-display text-2xl font-semibold tabular-nums " + item.tone}
          >
            {item.value}
          </p>
          <p className="mt-0.5 text-[10px] text-ink-muted">{item.detail}</p>
        </div>
      ))}
    </section>
  );
}
