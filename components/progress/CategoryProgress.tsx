import React from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";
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
    <section data-testid="category-progress" className="space-y-5 border-y border-border-hairline bg-surface py-5">
      <div className="px-4 sm:px-5">
        <p className="font-micro text-ink-muted">DOMAIN ACTIVITY INDICATORS</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Curriculum category progress</h2>
        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-ink-secondary">
          Category indicators combine available Roadmap, Task and Skill activity within each domain. They are not separate Placement Readiness scores or a replacement for the overall Preparation Progress formula.
        </p>
      </div>

      <div className="grid gap-4 px-4 sm:grid-cols-2 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 border-b border-border-hairline pb-2">
            <CheckCircle2 className="h-4 w-4 text-accent-sage" aria-hidden="true"/>
            <h3 className="text-xs font-semibold text-ink-primary">Highest activity indicators</h3>
          </div>
          <div className="divide-y divide-border-hairline">
            {strongestAreas.map((area) => (
              <div key={area.category} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-primary">{area.category}</p>
                  <p className="mt-0.5 text-[10px] text-ink-muted">{area.roadmapNodesCompleted}/{area.roadmapNodesTotal} nodes · {area.tasksCompleted}/{area.tasksTotal} tasks · {area.skillsAssessed}/{area.skillsTotal} skill records</p>
                </div>
                <strong className="font-display text-lg tabular-nums text-accent-sage">{area.overallCategoryPercentage}%</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 border-b border-border-hairline pb-2">
            <AlertTriangle className="h-4 w-4 text-accent-terracotta" aria-hidden="true"/>
            <h3 className="text-xs font-semibold text-ink-primary">Lowest activity indicators</h3>
          </div>
          <div className="divide-y divide-border-hairline">
            {weakestAreas.map((area) => (
              <div key={area.category} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-primary">{area.category}</p>
                  <p className="mt-0.5 text-[10px] text-ink-muted">{area.roadmapNodesCompleted}/{area.roadmapNodesTotal} nodes · {area.tasksCompleted}/{area.tasksTotal} tasks · {area.skillsAssessed}/{area.skillsTotal} skill records</p>
                </div>
                <strong className="font-display text-lg tabular-nums text-accent-terracotta">{area.overallCategoryPercentage}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-5">
        <div className="flex items-center justify-between gap-3 border-b border-border-hairline pb-2">
          <h3 className="font-micro text-ink-muted">ALL CURRICULUM DOMAINS</h3>
          <span className="text-[11px] tabular-nums text-ink-muted">{categories.length} domains</span>
        </div>
        <div className="divide-y divide-border-hairline">
          {categories.map((category) => (
            <article key={category.category} data-testid={"category-row-" + category.category.toLowerCase().replace(/\s+/g, "-")} className="grid gap-3 py-3 sm:grid-cols-[minmax(120px,0.65fr)_minmax(0,1.4fr)_minmax(160px,1fr)_56px] sm:items-center sm:gap-4">
              <div>
                <h4 className="text-xs font-semibold text-ink-primary">{category.category}</h4>
                <p className="mt-0.5 text-[10px] text-ink-muted">{category.status === "strongest" ? "Highest-ranked" : category.status === "weakest" ? "Lowest-ranked" : "Developing"}</p>
              </div>
              <div className="min-w-0">
                <ProgressBar value={category.overallCategoryPercentage} size="sm" color={category.overallCategoryPercentage >= 70 ? "success" : category.overallCategoryPercentage >= 40 ? "accent" : "warning"}/>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[10px] text-ink-muted sm:block">
                <span className="sm:mr-2">Roadmap {category.roadmapPercentage}%</span>
                <span className="sm:mr-2">Tasks {category.taskPercentage}%</span>
                <span>Skills {category.skillAssessmentPercentage}%</span>
              </div>
              <strong className="font-display text-lg tabular-nums text-ink-primary sm:text-right">{category.overallCategoryPercentage}%</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
