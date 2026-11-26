import React from "react";
import { Layers, CheckCircle2, AlertTriangle, ArrowUpRight } from "lucide-react";
import { CategoryProgressItem } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface CategoryProgressProps {
  categories: CategoryProgressItem[];
  strongestAreas: CategoryProgressItem[];
  weakestAreas: CategoryProgressItem[];
}

export function CategoryProgress({
  categories,
  strongestAreas,
  weakestAreas,
}: CategoryProgressProps): React.JSX.Element {
  return (
    <div
      data-testid="category-progress"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-text-darkest">
              Category Progress
            </h2>
            <span className="rounded-full bg-accent-muted px-2 py-0.5 text-[11px] font-semibold text-accent">
              Domain Activity Indicator
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-0.5">
            Category Progress / Activity Indicators across curriculum domains. (Domain-specific preparation activity indicators; not Placement Readiness and not Overall Preparation Progress).
          </p>
        </div>
      </div>

      {/* Strongest vs Lagging Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Strongest */}
        <div className="p-4 rounded-2xl border border-success/30 bg-success-lightest/40 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-success">
            <CheckCircle2 className="h-4 w-4" />
            <span>Strongest Preparation Domains</span>
          </div>
          <div className="space-y-2">
            {strongestAreas.map((area) => (
              <div
                key={area.category}
                className="flex items-center justify-between text-xs bg-surface p-2.5 rounded-xl border border-border-light shadow-2xs"
              >
                <div>
                  <span className="font-bold text-text-darkest">{area.category}</span>
                  <div className="text-[10px] text-text-muted">
                    {area.roadmapNodesCompleted}/{area.roadmapNodesTotal} nodes • {area.tasksCompleted}/{area.tasksTotal} tasks
                  </div>
                </div>
                <span className="font-black text-success text-sm">
                  {area.overallCategoryPercentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weakest / Lagging */}
        <div className="p-4 rounded-2xl border border-warning/30 bg-warning-lightest/40 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-warning-foreground">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <span>Lagging Curriculum Domains (Need Attention)</span>
          </div>
          <div className="space-y-2">
            {weakestAreas.map((area) => (
              <div
                key={area.category}
                className="flex items-center justify-between text-xs bg-surface p-2.5 rounded-xl border border-border-light shadow-2xs"
              >
                <div>
                  <span className="font-bold text-text-darkest">{area.category}</span>
                  <div className="text-[10px] text-text-muted">
                    {area.roadmapNodesCompleted}/{area.roadmapNodesTotal} nodes • {area.skillsAssessed}/{area.skillsTotal} audited
                  </div>
                </div>
                <span className="font-black text-warning-foreground text-sm">
                  {area.overallCategoryPercentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Taxonomy Table / Cards */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
          All Curriculum Domains ({categories.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {categories.map((cat) => (
            <div
              key={cat.category}
              className="p-4 rounded-2xl border border-border bg-surface-secondary/20 hover:bg-surface-secondary/40 transition-colors space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-text-darkest">{cat.category}</h4>
                  <div className="text-[10px] text-text-muted">
                    Proportional combination of available sources: 50% Roadmap • 30% Tasks • 20% Skills
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold text-text-darkest">
                    {cat.overallCategoryPercentage}%
                  </span>
                </div>
              </div>

              <ProgressBar
                value={cat.overallCategoryPercentage}
                size="sm"
                color={
                  cat.overallCategoryPercentage >= 70
                    ? "success"
                    : cat.overallCategoryPercentage >= 40
                    ? "accent"
                    : "warning"
                }
              />

              <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-text-muted border-t border-border-light">
                <div>
                  <div className="text-[10px] text-text-muted">Roadmap</div>
                  <div className="font-semibold text-text-secondary mt-0.5">
                    {cat.roadmapPercentage}%
                  </div>
                  <div className="text-[9px] text-text-muted">
                    {cat.roadmapNodesCompleted}/{cat.roadmapNodesTotal} nodes
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted">Tasks</div>
                  <div className="font-semibold text-text-secondary mt-0.5">
                    {cat.taskPercentage}%
                  </div>
                  <div className="text-[9px] text-text-muted">
                    {cat.tasksCompleted}/{cat.tasksTotal} tasks
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted">Audits</div>
                  <div className="font-semibold text-text-secondary mt-0.5">
                    {cat.skillAssessmentPercentage}%
                  </div>
                  <div className="text-[9px] text-text-muted">
                    {cat.skillsAssessed}/{cat.skillsTotal} audited
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
