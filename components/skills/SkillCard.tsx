import React from "react";
import { ArrowUpRight, Edit3 } from "lucide-react";
import { DerivedSkill } from "@/types";
import { SkillStatusBadge } from "./SkillStatusBadge";
import { getSkillLevelName } from "@/lib/skills";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface SkillCardProps {
  skill: DerivedSkill;
  onSelect: (skill: DerivedSkill) => void;
  onAssess: (skill: DerivedSkill, e: React.MouseEvent) => void;
  evidenceCount?: number;
}

export function SkillCard({
  skill,
  onSelect,
  onAssess,
  evidenceCount,
}: SkillCardProps): React.JSX.Element {
  const currentLabel = getSkillLevelName(skill.currentLevel);
  const requiredLabel = getSkillLevelName(skill.requiredLevel);
  const barColor: "accent" | "success" | "warning" | "error" =
    skill.status === "strong" ? "success" :
    skill.status === "critical_gap" ? "error" :
    skill.status === "needs_improvement" ? "warning" : "accent";

  return (
    <article
      className="grid min-w-0 gap-3 py-4 sm:py-4 md:grid-cols-[minmax(0,1.3fr)_minmax(220px,1fr)_160px] md:items-center md:gap-5"
      data-testid={"skill-card-" + skill.id}
      data-skill-status={skill.status}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-micro text-ink-muted">{skill.category}</span>
          <SkillStatusBadge status={skill.status} showIcon={false} />
        </div>
        <button
          type="button"
          onClick={() => onSelect(skill)}
          className="mt-1 block max-w-full text-left font-display text-base font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
          aria-label={"View details for " + skill.name}
        >
          {skill.name}
        </button>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
          {skill.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-muted">
          {skill.roadmapNodeIds && skill.roadmapNodeIds.length > 0 && (
            <span>
              {skill.roadmapNodeIds.length} linked roadmap {skill.roadmapNodeIds.length === 1 ? "topic" : "topics"}
            </span>
          )}
          {evidenceCount !== undefined && (
            <span>
              {evidenceCount > 0 ? (
                <strong className="font-semibold text-accent-steel">
                  {evidenceCount} supporting evidence
                </strong>
              ) : (
                <span>No evidence linked</span>
              )}
            </span>
          )}
        </div>
      </div>

      <div className="min-w-0 border-t border-border-hairline pt-3 md:border-0 md:pt-0">
        <div className="flex flex-col gap-1 text-xs sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <span className="text-ink-muted">
            Current <strong className="font-semibold text-ink-primary">L{skill.currentLevel} · {currentLabel}</strong>
          </span>
          <span className="text-ink-muted">
            Target <strong className="font-semibold text-ink-secondary">L{skill.requiredLevel} · {requiredLabel}</strong>
          </span>
        </div>
        <div className="mt-2">
          <ProgressBar value={skill.percentage} size="sm" color={barColor} />
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
          <span className="text-ink-muted">Proficiency</span>
          {skill.gap > 0 ? (
            <strong className={skill.status === "critical_gap" ? "font-semibold text-accent-terracotta" : "font-semibold text-ink-secondary"}>
              {skill.gap} level{skill.gap === 1 ? "" : "s"} below target
            </strong>
          ) : (
            <strong className="font-semibold text-accent-sage">Benchmark met</strong>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-border-hairline pt-3 sm:flex-row sm:items-center sm:justify-end md:border-0 md:pt-0">
        <button
          type="button"
          onClick={(event) => onAssess(skill, event)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent-steel hover:bg-accent-steel-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary md:min-h-9 cursor-pointer"
        >
          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          Assess
        </button>
        <button
          type="button"
          onClick={() => onSelect(skill)}
          aria-label={"Open details for " + skill.name}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-border-hairline bg-surface text-ink-muted hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary md:h-9 md:w-9 cursor-pointer"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
