import React from "react";
import { CheckCircle2, Clock } from "lucide-react";
import type { DerivedRoadmap } from "@/types";

interface RoadmapHeaderProps {
  roadmap: DerivedRoadmap;
  roleName: string;
  careerPath?: string;
  isCustomRole?: boolean;
}

export function RoadmapHeader({
  roadmap,
  roleName,
  careerPath,
  isCustomRole = false,
}: RoadmapHeaderProps): React.JSX.Element {
  return (
    <header className="border-b border-border-hairline pb-7" data-testid="roadmap-header">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
        <div className="min-w-0">
          <p className="font-micro text-ink-muted">CAREER LEARNING JOURNEY</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            {roleName} roadmap
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {roadmap.template.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted">
            {careerPath && <span>{careerPath}</span>}
            {careerPath && <span aria-hidden="true">·</span>}
            {isCustomRole && (
              <span className="text-ink-secondary">
                General placement foundation for this target role
              </span>
            )}
            <span className="tabular-nums">{roadmap.totalNodes} milestones</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{roadmap.totalEstimatedHours} estimated hours</span>
          </div>
        </div>

        <div className="rounded-lg border border-border-hairline bg-surface p-4 sm:p-5 lg:border-0 lg:border-l lg:border-t-0 lg:bg-transparent lg:p-0 lg:pl-6 lg:pt-0">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-micro text-ink-muted">ROADMAP COMPLETION</p>
              <p className="mt-1 font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums text-ink-primary">
                {roadmap.overallProgress}<span className="ml-0.5 text-xl text-ink-muted">%</span>
              </p>
            </div>
            <span className="pb-1 text-xs text-ink-secondary tabular-nums">
              {roadmap.completedNodesCount} / {roadmap.totalNodes} complete
            </span>
          </div>
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-subtle"
            role="progressbar"
            aria-label="Overall roadmap completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={roadmap.overallProgress}
          >
            <div
              className="h-full rounded-full bg-accent-sage transition-[width]"
              style={{ width: roadmap.overallProgress + "%" }}
            />
          </div>
          <div className="mt-4 grid grid-cols-3 divide-x divide-border-hairline border-y border-border-hairline/60 py-2.5 text-xs">
            <div className="pr-3">
              <p className="font-display text-lg font-semibold tabular-nums text-ink-primary">
                {roadmap.availableNodesCount}
              </p>
              <p className="mt-0.5 text-ink-muted">Available</p>
            </div>
            <div className="px-3 text-center sm:text-left">
              <p className="font-display text-lg font-semibold tabular-nums text-accent-steel">
                {roadmap.inProgressNodesCount}
              </p>
              <p className="mt-0.5 text-ink-muted">In progress</p>
            </div>
            <div className="pl-3 text-right sm:text-left">
              <p className="font-display text-lg font-semibold tabular-nums text-ink-primary">
                {roadmap.completedNodesCount}
              </p>
              <p className="mt-0.5 text-ink-muted">Completed</p>
            </div>
          </div>
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 text-[11px] text-ink-muted sm:justify-start sm:gap-4">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3 text-accent-sage shrink-0" aria-hidden="true" />
              <span>{roadmap.completedHours} hrs completed</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-accent-steel shrink-0" aria-hidden="true" />
              <span>{roadmap.totalEstimatedHours - roadmap.completedHours} hrs remaining</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
