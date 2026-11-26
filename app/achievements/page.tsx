"use client";

import React, { useEffect, useState, useMemo } from "react";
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

  // Load state and sync achievements on mount
  useEffect(() => {
    const currentState = loadState();

    // Check and persist any newly unlocked achievements
    const { updatedState, newlyEarned } = syncAchievements(currentState);
    if (newlyEarned.length > 0) {
      saveState(updatedState);
      setState(updatedState);
    } else {
      setState(currentState);
    }

    setIsLoaded(true);
  }, []);

  // Pure evaluation of current achievements
  const evaluation: AchievementEvaluationResult = useMemo(() => {
    return evaluateAchievements(state);
  }, [state]);

  // Filtered achievements
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return evaluation.items.filter((item) => {
      // 1. Status Filter
      if (statusFilter === "earned" && !item.isEarned) return false;
      if (statusFilter === "locked" && item.isEarned) return false;

      // 2. Category Filter
      if (categoryFilter !== "all" && item.definition.category !== categoryFilter) {
        return false;
      }

      // 3. Search Query
      if (query) {
        const titleMatch = item.definition.title.toLowerCase().includes(query);
        const descMatch = item.definition.description.toLowerCase().includes(query);
        const catMatch = item.definition.category.toLowerCase().includes(query);
        if (!titleMatch && !descMatch && !catMatch) return false;
      }

      return true;
    });
  }, [evaluation.items, statusFilter, categoryFilter, searchQuery]);

  const handleResetFilters = () => {
    setStatusFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  };

  const handleExportData = () => {
    downloadCareerPilotStateJson(state);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent" />
      </div>
    );
  }

  const remainingCount = evaluation.totalCount - evaluation.earnedCount;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header & Export CTA */}
        <AchievementHeader
          earnedCount={evaluation.earnedCount}
          totalCount={evaluation.totalCount}
          completionPercentage={evaluation.completionPercentage}
          onExport={handleExportData}
        />

        {/* Statistical Summary Cards */}
        <AchievementStats
          totalCount={evaluation.totalCount}
          earnedCount={evaluation.earnedCount}
          remainingCount={remainingCount}
          completionPercentage={evaluation.completionPercentage}
        />

        {/* Latest Achievement Banner */}
        <LatestAchievement latest={evaluation.latestEarned} />

        {/* Domain Progress Breakdown */}
        <AchievementProgress items={evaluation.items} />

        {/* Filter Toolbar */}
        <AchievementFilters
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalFiltered={filteredItems.length}
        />

        {/* Achievement Grid / Empty State */}
        <AchievementGrid
          items={filteredItems}
          onResetFilters={handleResetFilters}
        />
      </div>
    </main>
  );
}
