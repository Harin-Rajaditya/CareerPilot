import React from "react";
import {
  Code2,
  Map,
  CheckSquare,
  Users2,
  Flame,
  AlertCircle,
} from "lucide-react";
import { ReadinessDimensionScore, ReadinessDimensionKey } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ReadinessBreakdownProps {
  dimensions: Record<ReadinessDimensionKey, ReadinessDimensionScore>;
}

const DIMENSION_CONFIG: Record<ReadinessDimensionKey, {
  title: string;
  description: string;
  icon: React.ElementType;
  detailsLabel: string;
}> = {
  skills: {
    title: "Technical skills",
    description: "Role competency across seven weighted technical categories, including critical-gap penalties.",
    icon: Code2,
    detailsLabel: "Programming 10% · DSA 20% · Core CS 15% · Development 15% · Databases 10% · Engineering 15% · Projects 15%",
  },
  roadmap: {
    title: "Roadmap coverage",
    description: "Completed milestones across the six structured preparation stages.",
    icon: Map,
    detailsLabel: "Stage weights 10% · 15% · 20% · 20% · 20% · 15%",
  },
  preparation: {
    title: "Preparation execution",
    description: "Recent task completion and on-time completion reliability.",
    icon: CheckSquare,
    detailsLabel: "Rolling 30-day task window · completion 75% · reliability 25%",
  },
  interview: {
    title: "Interview & application",
    description: "Placement competencies and supporting interview-preparation activity.",
    icon: Users2,
    detailsLabel: "Placement skills 70% · interview tasks 30%",
  },
  consistency: {
    title: "Consistency & routine",
    description: "Active preparation days and current routine streak.",
    icon: Flame,
    detailsLabel: "Rolling 28 days · active days 70% · seven-day streak 30%",
  },
};

const DIMENSION_KEYS: ReadinessDimensionKey[] = [
  "skills", "roadmap", "preparation", "interview", "consistency",
];

export function ReadinessBreakdown({
  dimensions,
}: ReadinessBreakdownProps): React.JSX.Element {
  return (
    <section className="space-y-4" data-testid="readiness-breakdown">
      <div>
        <p className="font-micro text-ink-muted">SCORING MODEL</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Five-dimension breakdown</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
          Total readiness is calculated from five weighted contributions: Skills 40 + Roadmap 20 + Preparation 15 + Interview 15 + Consistency 10.
        </p>
      </div>

      <div className="border-y border-border-hairline bg-surface">
        {DIMENSION_KEYS.map((key, index) => {
          const dimension = dimensions[key];
          const config = DIMENSION_CONFIG[key];
          const Icon = config.icon;
          const available = dimension.isAvailable;
          const percentage = dimension.percentage;

          return (
            <article
              key={key}
              data-testid={"dimension-card-" + key}
              className="grid gap-3 border-b border-border-hairline px-3 py-4 last:border-b-0 sm:grid-cols-[minmax(180px,0.9fr)_minmax(0,1.5fr)_100px] sm:items-center sm:gap-5 sm:px-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-subtle text-ink-secondary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-ink-primary">{config.title}</h3>
                  <p className="mt-0.5 text-[11px] text-ink-muted">{dimension.maxPoints} points maximum</p>
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-xs leading-relaxed text-ink-secondary">{config.description}</p>
                <div className="mt-2">
                  {available ? (
                    <ProgressBar
                      value={percentage}
                      size="sm"
                      color={percentage >= 75 ? "success" : percentage >= 50 ? "accent" : "warning"}
                    />
                  ) : (
                    <div className="flex items-center gap-1.5 text-[11px] text-ink-muted">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      No activity evidence recorded yet
                    </div>
                  )}
                </div>
                <p className="mt-1.5 text-[10px] leading-relaxed text-ink-muted">
                  {available ? (dimension.details || config.detailsLabel) : "Unavailable · contribution excluded from this evaluation"}
                </p>
              </div>

              <div className="flex items-baseline justify-between gap-2 border-t border-border-hairline pt-2 sm:block sm:border-0 sm:pt-0 sm:text-right">
                {available ? (
                  <>
                    <p className="font-display text-xl font-semibold tabular-nums text-ink-primary">
                      {dimension.score.toFixed(1)}<span className="ml-1 text-xs font-medium text-ink-muted">/ {dimension.maxPoints}</span>
                    </p>
                    <p className="text-[11px] font-semibold tabular-nums text-ink-secondary">{Math.round(percentage)}%</p>
                  </>
                ) : (
                  <span className="text-xs font-semibold text-ink-muted">Unavailable</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
