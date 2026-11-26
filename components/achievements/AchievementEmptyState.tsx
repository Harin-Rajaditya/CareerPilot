"use client";

import React from "react";
import { Award, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface AchievementEmptyStateProps {
  onResetFilters: () => void;
}

export function AchievementEmptyState({
  onResetFilters,
}: AchievementEmptyStateProps): React.JSX.Element {
  return (
    <div
      data-testid="achievement-empty-state"
      className="flex flex-col items-center justify-center p-12 text-center rounded-3xl border border-dashed border-border bg-surface shadow-xs"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-secondary text-text-muted mb-4">
        <Award className="h-7 w-7" />
      </div>
      <h3 className="text-base font-bold text-text-darkest">No Matching Achievements</h3>
      <p className="mt-1 text-xs text-text-secondary max-w-sm">
        We couldn&apos;t find any achievements matching your current filter criteria. Try adjusting your status or category filters.
      </p>
      <div className="mt-5">
        <Button
          data-testid="reset-filters-button"
          variant="outline"
          size="sm"
          onClick={onResetFilters}
          className="gap-1.5 text-xs font-semibold"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset All Filters</span>
        </Button>
      </div>
    </div>
  );
}
