import React from "react";
import {
  ArrowRight,
  Code2,
  Map,
  CheckSquare,
  Users2,
  Flame,
} from "lucide-react";
import Link from "next/link";
import { ReadinessRecommendation } from "@/types";

interface ReadinessRecommendationsProps {
  recommendations: ReadinessRecommendation[];
}

const TYPE_CONFIG: Record<ReadinessRecommendation["type"], {
  label: string;
  Icon: React.ElementType;
  tone: string;
}> = {
  skill: { label: "Skill priority", Icon: Code2, tone: "text-accent-terracotta" },
  roadmap: { label: "Roadmap step", Icon: Map, tone: "text-accent-steel" },
  task: { label: "Execution task", Icon: CheckSquare, tone: "text-ink-secondary" },
  interview: { label: "Interview preparation", Icon: Users2, tone: "text-accent-steel" },
  consistency: { label: "Daily routine", Icon: Flame, tone: "text-ink-secondary" },
};

export function ReadinessRecommendations({
  recommendations,
}: ReadinessRecommendationsProps): React.JSX.Element {
  return (
    <section data-testid="readiness-recommendations" className="space-y-4">
      <div>
        <p className="font-micro text-ink-muted">NEXT ACTIONS</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Prioritized recommendations</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
          Deterministic actions ordered by preparation impact. Up to three validated recommendations are shown.
        </p>
      </div>

      {recommendations.length === 0 ? (
        <div className="border-y border-border-hairline bg-surface px-4 py-8 text-center">
          <p className="text-sm font-semibold text-ink-primary">No priority actions identified</p>
          <p className="mt-1 text-xs text-ink-secondary">Continue preparing across your roadmap and keep assessments current.</p>
        </div>
      ) : (
        <div className="divide-y divide-border-hairline border-y border-border-hairline bg-surface">
          {recommendations.map((recommendation, index) => {
            const config = TYPE_CONFIG[recommendation.type] || TYPE_CONFIG.skill;
            const Icon = config.Icon;

            return (
              <article key={recommendation.id} data-testid={"recommendation-card-" + index} className="grid gap-3 px-3 py-4 sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-4">
                <span className="font-display text-2xl font-semibold tabular-nums text-ink-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className={"inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] " + config.tone}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {config.label}
                    </span>
                    <span className="text-[10px] text-ink-muted">Priority {recommendation.priority} · {recommendation.priorityLabel}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-ink-primary">{recommendation.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{recommendation.reason}</p>
                </div>
                <Link
                  href={recommendation.actionHref}
                  className="inline-flex min-h-10 items-center gap-1.5 justify-self-start text-xs font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8 sm:justify-self-end"
                >
                  {recommendation.actionLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
