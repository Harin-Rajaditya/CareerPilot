import React from "react";
import {
  Compass,
  ArrowRight,
  Code2,
  Map,
  CheckSquare,
  Users2,
  Flame,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { ReadinessRecommendation } from "@/types";

interface ReadinessRecommendationsProps {
  recommendations: ReadinessRecommendation[];
}

const TYPE_CONFIG: Record<
  ReadinessRecommendation["type"],
  {
    icon: React.ElementType;
    badgeBg: string;
    label: string;
  }
> = {
  skill: {
    icon: Code2,
    badgeBg: "bg-error-lightest text-error border-error/20",
    label: "Skill Priority",
  },
  roadmap: {
    icon: Map,
    badgeBg: "bg-accent-muted text-accent border-accent/20",
    label: "Roadmap Step",
  },
  task: {
    icon: CheckSquare,
    badgeBg: "bg-warning-lightest text-warning-foreground border-warning/20",
    label: "Execution Task",
  },
  interview: {
    icon: Users2,
    badgeBg: "bg-info-lightest text-info border-info/20",
    label: "Interview Prep",
  },
  consistency: {
    icon: Flame,
    badgeBg: "bg-accent-muted text-accent border-accent/20",
    label: "Daily Routine",
  },
};

export function ReadinessRecommendations({
  recommendations,
}: ReadinessRecommendationsProps): React.JSX.Element {
  return (
    <div
      data-testid="readiness-recommendations"
      className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-text-darkest">
              Actionable Recommendations
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-semibold text-accent">
              <Sparkles className="h-3 w-3" />
              <span>Top {recommendations.length} Prioritized</span>
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Deterministic next actions ordered by preparation impact (Critical gaps → High-value roadmap milestones → Execution velocity)
          </p>
        </div>
      </div>

      {recommendations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-8 text-center text-xs text-text-muted">
          All key preparation benchmarks are currently satisfied. Continue active preparation across your roadmap!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => {
            const config = TYPE_CONFIG[rec.type] || TYPE_CONFIG.skill;
            const Icon = config.icon;

            return (
              <div
                key={rec.id}
                data-testid={`recommendation-card-${index}`}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface-secondary/40 p-4 transition-all hover:bg-surface-secondary/70 hover:border-border-dark"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${config.badgeBg}`}
                    >
                      <Icon className="h-3 w-3" />
                      <span>{config.label}</span>
                    </span>

                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Priority {rec.priority}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-text-darkest line-clamp-2">
                    {rec.title}
                  </h3>

                  <p className="mt-2 text-xs text-text-secondary leading-relaxed line-clamp-4">
                    {rec.reason}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-border-light">
                  <Link
                    href={rec.actionHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-accent-hover"
                  >
                    <span>{rec.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
