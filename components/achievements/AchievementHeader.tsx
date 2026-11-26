"use client";

import React, { useState } from "react";
import { Award, Download, CheckCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface AchievementHeaderProps {
  earnedCount: number;
  totalCount: number;
  completionPercentage: number;
  onExport: () => void;
}

export function AchievementHeader({
  earnedCount,
  totalCount,
  completionPercentage,
  onExport,
}: AchievementHeaderProps): React.JSX.Element {
  const [exportedRecently, setExportedRecently] = useState(false);

  const handleExportClick = () => {
    onExport();
    setExportedRecently(true);
    setTimeout(() => setExportedRecently(false), 2500);
  };

  return (
    <div
      data-testid="achievement-header"
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-border"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-0.5 text-xs font-bold text-accent">
            <Award className="h-3.5 w-3.5" />
            <span>Milestone Recognition</span>
          </span>

          <span
            data-testid="header-earned-badge"
            className="inline-flex items-center gap-1 rounded-full bg-surface-secondary border border-border px-2.5 py-0.5 text-xs font-semibold text-text-primary"
          >
            <CheckCircle className="h-3 w-3 text-success" />
            <span>
              {earnedCount} of {totalCount} Earned ({completionPercentage}%)
            </span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-darkest">
          Career Achievements & Milestones
        </h1>
        <p className="mt-1 text-sm text-text-secondary max-w-2xl">
          Deterministic recognitions honoring systematic preparation milestones across roadmap coverage, active task execution, skill assessments, consistency, readiness gates, and preparation progress.
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Button
          id="export-json-button"
          data-testid="export-json-button"
          variant="outline"
          size="sm"
          onClick={handleExportClick}
          className="gap-2 text-xs font-semibold shadow-xs hover:border-accent hover:text-accent"
        >
          {exportedRecently ? (
            <>
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Exported Successfully</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4 text-accent" />
              <span>Export State (JSON)</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
