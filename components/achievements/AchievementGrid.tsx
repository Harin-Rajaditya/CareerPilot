"use client";

import React from "react";
import { AchievementEvaluationItem } from "@/lib/achievements";
import { AchievementCard } from "./AchievementCard";
import { AchievementEmptyState } from "./AchievementEmptyState";

interface AchievementGridProps {
  items: AchievementEvaluationItem[];
  onResetFilters: () => void;
}

export function AchievementGrid({ items, onResetFilters }: AchievementGridProps): React.JSX.Element {
  if (items.length === 0) {
    return <AchievementEmptyState onResetFilters={onResetFilters}/>;
  }

  return (
    <section aria-label="Achievement catalog" data-testid="achievement-grid" className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <AchievementCard key={item.definition.id} item={item}/>
      ))}
    </section>
  );
}
