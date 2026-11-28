"use client";

import React from "react";
import { FolderGit2, Award, FileCode2, BookOpen, CheckSquare, Layers } from "lucide-react";
import { EvidenceStatistics } from "@/types";

interface EvidenceStatsProps {
  stats: EvidenceStatistics;
  totalSkills: number;
}

export function EvidenceStats({ stats, totalSkills }: EvidenceStatsProps): React.JSX.Element {
  const coveragePercent = totalSkills > 0 ? Math.round((stats.skillsWithEvidenceCount / totalSkills) * 100) : 0;

  const items = [
    {
      label: "GitHub Repos",
      value: stats.byType.github_repo || 0,
      Icon: FolderGit2,
      tone: "text-accent-steel",
    },
    {
      label: "Projects",
      value: stats.byType.project || 0,
      Icon: FileCode2,
      tone: "text-accent-sage",
    },
    {
      label: "Certificates",
      value: stats.byType.certificate || 0,
      Icon: Award,
      tone: "text-ink-primary",
    },
    {
      label: "Exercises & Docs",
      value: (stats.byType.assessment || 0) + (stats.byType.document || 0) + (stats.byType.other || 0),
      Icon: BookOpen,
      tone: "text-ink-secondary",
    },
  ];

  return (
    <section
      data-testid="evidence-stats"
      aria-label="Evidence and skill support statistics"
      className="rounded-lg border border-border-hairline bg-surface p-4 sm:rounded-none sm:border-0 sm:border-b sm:bg-transparent sm:p-0 sm:pb-5"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))] sm:gap-0 sm:divide-x sm:divide-border-hairline">
        {/* Coverage summary */}
        <div className="border-b border-border-hairline pb-4 sm:border-b-0 sm:pb-0 sm:pr-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-micro text-ink-muted">COMPETENCY EVIDENCE COVERAGE</p>
              <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.035em] tabular-nums text-ink-primary">
                {coveragePercent}<span className="ml-0.5 text-base text-ink-muted">%</span>
              </p>
            </div>
            <p className="pb-1 text-right text-[11px] text-ink-secondary">
              <span className="font-semibold tabular-nums text-ink-primary">{stats.skillsWithEvidenceCount}</span> of {totalSkills}
              <span className="block text-ink-muted">skills backed</span>
            </p>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
            <div
              className="h-full rounded-full bg-accent-steel transition-all duration-300"
              style={{ width: `${coveragePercent}%` }}
              role="progressbar"
              aria-valuenow={coveragePercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
            {stats.skillsWithoutEvidenceCount > 0
              ? `${stats.skillsWithoutEvidenceCount} competencies currently lack supporting evidence records`
              : "All current role competencies have at least one supporting evidence record"}
          </p>
        </div>

        {/* 4 category stats */}
        {items.map(({ label, value, Icon, tone }, index) => (
          <div
            key={label}
            className={
              "flex items-center justify-between gap-2 rounded-md bg-surface-subtle/50 px-3 py-2 sm:rounded-none sm:bg-transparent sm:block sm:p-0 sm:px-4 " +
              (index === 3 ? "sm:pr-0" : "")
            }
          >
            <div className="flex items-center gap-1.5">
              <Icon className={"h-3.5 w-3.5 shrink-0 " + tone} aria-hidden="true" />
              <p className="font-micro text-ink-muted">{label}</p>
            </div>
            <div className="flex items-baseline gap-2 sm:mt-1.5">
              <p className={"font-display text-2xl font-semibold tabular-nums " + tone}>{value}</p>
              <span className="text-[10px] text-ink-muted">records</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
