import React from "react";
import { CheckCircle2, Clock, Sparkles, Target, Compass } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DerivedRoadmap } from "@/types";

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
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
      {/* Background Subtle Gradient Accent */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-info/5 blur-3xl" />

      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Left Column: Role Details & Meta */}
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
              <Compass className="h-3.5 w-3.5" />
              <span>Personalized Placement Path</span>
            </span>
            {careerPath && (
              <span className="inline-flex items-center rounded-full bg-surface-secondary border border-border px-3 py-1 text-xs font-medium text-text-secondary">
                {careerPath}
              </span>
            )}
            {isCustomRole && (
              <span className="inline-flex items-center rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-[11px] font-medium text-warning-foreground">
                General Placement Foundation
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-text-darkest sm:text-3xl">
            {roleName} Roadmap
          </h1>
          <p className="mt-2 text-sm text-text-secondary leading-relaxed">
            {roadmap.template.description}
          </p>

          {/* Quick Metrics Summary Bar */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-text-secondary">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span>
                <strong className="text-text-primary font-semibold">
                  {roadmap.completedNodesCount}
                </strong>{" "}
                of {roadmap.totalNodes} milestones completed
              </span>
            </div>
            <span className="text-border">•</span>
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>
                <strong className="text-text-primary font-semibold">
                  {roadmap.inProgressNodesCount}
                </strong>{" "}
                in progress
              </span>
            </div>
            <span className="text-border">•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-info" />
              <span>
                <strong className="text-text-primary font-semibold">
                  {roadmap.completedHours}
                </strong>{" "}
                / {roadmap.totalEstimatedHours} estimated hrs
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Progress Card */}
        <div className="w-full lg:w-80 shrink-0 rounded-xl bg-surface-secondary border border-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5 text-accent" />
              Roadmap Progress
            </span>
            <span className="text-lg font-bold text-accent">
              {roadmap.overallProgress}%
            </span>
          </div>

          <ProgressBar
            value={roadmap.overallProgress}
            size="md"
            color="accent"
          />

          <div className="mt-3 grid grid-cols-3 gap-2 text-center pt-3 border-t border-border-light text-[11px]">
            <div>
              <div className="font-bold text-text-primary">
                {roadmap.availableNodesCount}
              </div>
              <div className="text-text-muted text-[10px]">Available</div>
            </div>
            <div>
              <div className="font-bold text-accent">
                {roadmap.inProgressNodesCount}
              </div>
              <div className="text-text-muted text-[10px]">Active</div>
            </div>
            <div>
              <div className="font-bold text-text-muted">
                {roadmap.lockedNodesCount}
              </div>
              <div className="text-text-muted text-[10px]">Locked</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
