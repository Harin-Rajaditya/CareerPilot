"use client";

import React, { useEffect, useMemo, useState } from "react";
import { loadState, saveState, getDefaultState } from "@/lib/storage";
import {
  evaluateAchievements,
  syncAchievements,
  downloadCareerPilotStateJson,
  AchievementEvaluationResult,
} from "@/lib/achievements";
import { CareerPilotState } from "@/types";
import { AchievementHeader } from "@/components/achievements/AchievementHeader";
import { AchievementStats } from "@/components/achievements/AchievementStats";
import { LatestAchievement } from "@/components/achievements/LatestAchievement";
import { AchievementProgress } from "@/components/achievements/AchievementProgress";
import {
  AchievementFilters,
  StatusFilter,
  CategoryFilter,
} from "@/components/achievements/AchievementFilters";
import { AchievementGrid } from "@/components/achievements/AchievementGrid";

export default function AchievementsPage(): React.JSX.Element {
  const [state, setState] = useState<CareerPilotState>(getDefaultState());
  const [isLoaded, setIsLoaded] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const currentState = loadState();
    const { updatedState, newlyEarned } = syncAchievements(currentState);

    // Persist only when the canonical engine discovers new permanent records.
    if (newlyEarned.length > 0) {
      saveState(updatedState);
      setState(updatedState);
    } else {
      setState(currentState);
    }

    setIsLoaded(true);
  }, []);

  const evaluation: AchievementEvaluationResult = useMemo(
    () => evaluateAchievements(state),
    [state]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return evaluation.items.filter((item) => {
      if (statusFilter === "earned" && !item.isEarned) return false;
      if (statusFilter === "locked" && item.isEarned) return false;

      if (categoryFilter !== "all" && item.definition.category !== categoryFilter) {
        return false;
      }

      if (query) {
        const searchable = [
          item.definition.id,
          item.definition.title,
          item.definition.description,
          item.definition.category,
          item.progressLabel,
        ].join(" ").toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      return true;
    });
  }, [evaluation.items, statusFilter, categoryFilter, searchQuery]);

  const handleResetFilters = (): void => {
    setStatusFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  };

  const handleExportData = (): boolean => downloadCareerPilotStateJson(state);

  if (!isLoaded) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-7 sm:px-6" aria-label="Loading achievements" aria-busy="true">
        <div className="h-24 animate-pulse border-y border-border-hairline bg-surface-subtle"/>
        <div className="h-20 animate-pulse border-y border-border-hairline bg-surface-subtle"/>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-44 animate-pulse border-y border-border-hairline bg-surface"/>
          ))}
        </div>
      </div>
    );
  }

  const remainingCount = evaluation.totalCount - evaluation.earnedCount;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-7 sm:px-6" data-testid="achievements-page">
      <AchievementHeader
        earnedCount={evaluation.earnedCount}
        totalCount={evaluation.totalCount}
        completionPercentage={evaluation.completionPercentage}
        onExport={handleExportData}
      />

      <AchievementStats
        totalCount={evaluation.totalCount}
        earnedCount={evaluation.earnedCount}
        remainingCount={remainingCount}
        completionPercentage={evaluation.completionPercentage}
      />

      <LatestAchievement latest={evaluation.latestEarned}/>

      <AchievementProgress items={evaluation.items}/>

      <div className="space-y-3">
        <div>
          <p className="font-micro text-ink-muted">RECOGNITION ARCHIVE</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Milestone catalog</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Unlock criteria are evaluated from your existing preparation records. Earned recognitions remain in your history.
          </p>
        </div>

        <AchievementFilters
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalFiltered={filteredItems.length}
        />

        <AchievementGrid items={filteredItems} onResetFilters={handleResetFilters}/>
      </div>
    </div>
  );
}
