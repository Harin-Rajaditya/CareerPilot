"use client";

import React, { useState } from "react";
import { Award, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface AchievementHeaderProps {
  earnedCount: number;
  totalCount: number;
  completionPercentage: number;
  onExport: () => boolean;
}

export function AchievementHeader({
  earnedCount,
  totalCount,
  completionPercentage,
  onExport,
}: AchievementHeaderProps): React.JSX.Element {
  const [exportStatus, setExportStatus] = useState<"success" | "error" | null>(null);

  const handleExport = (): void => {
    const succeeded = onExport();
    setExportStatus(succeeded ? "success" : "error");
    window.setTimeout(() => setExportStatus(null), 3000);
  };

  return (
    <header className="flex flex-col gap-4 border-b border-border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between" data-testid="achievement-header">
      <div className="min-w-0">
        <p className="font-micro text-ink-muted">MILESTONE RECOGNITION</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
          Achievement hall
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          A permanent record of milestones earned across roadmap, task execution, skill assessment, consistency, readiness and preparation progress.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          <span data-testid="header-earned-badge" className="font-semibold tabular-nums text-ink-secondary">
            {earnedCount} of {totalCount} earned
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{completionPercentage}% of the catalog</span>
          {exportStatus && (
            <span role="status" className={"inline-flex items-center gap-1 " + (exportStatus === "success" ? "text-accent-sage" : "text-accent-terracotta")}>
              {exportStatus === "success"
                ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true"/>
                : <AlertCircle className="h-3.5 w-3.5" aria-hidden="true"/>}
              {exportStatus === "success" ? "Export started" : "Export could not be started"}
            </span>
          )}
        </div>
      </div>

      <Button
        id="export-json-button"
        data-testid="export-json-button"
        variant="outline"
        size="sm"
        onClick={handleExport}
        className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md border border-border-hairline px-3 py-2 text-xs font-semibold text-ink-secondary shadow-none hover:bg-surface-subtle hover:text-ink-primary"
      >
        <Download className="h-4 w-4" aria-hidden="true"/>
        <span>Export state JSON</span>
      </Button>
    </header>
  );
}
