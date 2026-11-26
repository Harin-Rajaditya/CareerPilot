import React from "react";
import { Compass, ChevronRight, Edit3, ShieldAlert } from "lucide-react";
import { DerivedSkill } from "@/types";
import { SkillStatusBadge } from "./SkillStatusBadge";
import { getSkillLevelName } from "@/lib/skills";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface SkillCardProps {
  skill: DerivedSkill;
  onSelect: (skill: DerivedSkill) => void;
  onAssess: (skill: DerivedSkill, e: React.MouseEvent) => void;
}

export function SkillCard({
  skill,
  onSelect,
  onAssess,
}: SkillCardProps): React.JSX.Element {
  const currentLabel = getSkillLevelName(skill.currentLevel);
  const requiredLabel = getSkillLevelName(skill.requiredLevel);
  const hasRoadmap = Boolean(skill.roadmapNodeIds && skill.roadmapNodeIds.length > 0);

  // Status color for progress bar
  let barColor: "accent" | "success" | "warning" | "error" = "accent";
  if (skill.status === "strong") barColor = "success";
  else if (skill.status === "critical_gap") barColor = "error";
  else if (skill.status === "needs_improvement") barColor = "warning";

  return (
    <div
      onClick={() => onSelect(skill)}
      data-testid={`skill-card-${skill.id}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-150 hover:border-border-dark hover:shadow-xs cursor-pointer"
    >
      <div>
        {/* Top Meta: Domain & Status */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            {skill.category}
          </span>
          <SkillStatusBadge status={skill.status} />
        </div>

        {/* Skill Title */}
        <h3 className="text-base font-bold text-text-darkest group-hover:text-accent transition-colors leading-snug">
          {skill.name}
        </h3>

        {/* Short description */}
        <p className="mt-1 text-xs text-text-secondary line-clamp-2 leading-relaxed">
          {skill.description}
        </p>

        {/* Levels & Gap Grid */}
        <div className="mt-4 pt-3 border-t border-border-light space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-muted">
              Current:{" "}
              <strong className="text-text-primary font-semibold">
                L{skill.currentLevel} ({currentLabel})
              </strong>
            </span>
            <span className="text-text-muted">
              Target:{" "}
              <strong className="text-text-secondary font-medium">
                L{skill.requiredLevel} ({requiredLabel})
              </strong>
            </span>
          </div>

          <ProgressBar
            value={skill.percentage}
            size="sm"
            color={barColor}
          />

          <div className="flex items-center justify-between text-[11px] pt-1">
            {skill.gap > 0 ? (
              <span className="font-semibold text-danger">
                Gap: {skill.gap} {skill.gap === 1 ? "level" : "levels"}
              </span>
            ) : (
              <span className="font-semibold text-success">
                No Gap (Benchmark Met)
              </span>
            )}

            {hasRoadmap && (
              <span className="inline-flex items-center gap-1 text-text-muted">
                <Compass className="h-3 w-3 text-info" />
                <span>{skill.roadmapNodeIds!.length} roadmap topics</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="mt-4 pt-3 border-t border-border-light flex items-center justify-between">
        <button
          type="button"
          onClick={(e) => onAssess(skill, e)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold text-text-secondary hover:text-accent hover:border-accent/40 transition-colors cursor-pointer"
        >
          <Edit3 className="h-3.5 w-3.5" />
          <span>Assess Level</span>
        </button>

        <span className="inline-flex items-center text-xs font-semibold text-accent group-hover:translate-x-0.5 transition-transform">
          <span>Details</span>
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}
