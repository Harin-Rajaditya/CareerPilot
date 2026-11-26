"use client";

import React from "react";
import { AchievementEvaluationItem } from "@/lib/achievements";
import { AchievementCard } from "./AchievementCard";
import { AchievementEmptyState } from "./AchievementEmptyState";

interface AchievementGridProps {
  items: AchievementEvaluationItem[];
  onResetFilters: () => void;
}

export function AchievementGrid({
  items,
  onResetFilters,
}: AchievementGridProps): React.JSX.Element {
  if (items.length === 0) {
    return <AchievementEmptyState onResetFilters={onResetFilters} />;
  }

  return (
    <div
      data-testid="achievement-grid"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {items.map((item) => (
        <AchievementCard key={item.definition.id} item={item} />
      ))}
    </div>
  );
}
