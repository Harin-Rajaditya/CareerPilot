import React from "react";
import { Info, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { ProgressInsight } from "@/types";

interface ProgressInsightsProps {
  insights: ProgressInsight[];
}

export function ProgressInsights({ insights }: ProgressInsightsProps): React.JSX.Element {
  if (!insights || insights.length === 0) {
    return (
      <section data-testid="progress-insights-empty" className="border-y border-border-hairline py-5">
        <p className="font-micro text-ink-muted">RULE-BASED OBSERVATIONS</p>
        <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">Progress insights</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
          No observations are triggered by the current data. As more daily activity and progress history accumulates, deterministic insights may appear here.
        </p>
      </section>
    );
  }

  return (
    <section data-testid="progress-insights" className="space-y-3 border-y border-border-hairline py-5">
      <div>
        <p className="font-micro text-ink-muted">RULE-BASED OBSERVATIONS</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Progress insights</h2>
        <p className="mt-1 text-xs text-ink-secondary">Deterministic observations derived from trend, consistency and dimension activity.</p>
      </div>

      <div className="divide-y divide-border-hairline border-y border-border-hairline bg-surface">
        {insights.map((insight) => {
          const positive = insight.impact === "positive";
          const warning = insight.impact === "warning";
          const Icon = positive ? TrendingUp : warning ? AlertTriangle : Info;
          const tone = positive ? "text-accent-sage" : warning ? "text-accent-terracotta" : "text-accent-steel";
          const label = positive ? "Positive" : warning ? "Needs attention" : "Observation";

          return (
            <article key={insight.id} data-testid={"progress-insight-" + insight.id} className="grid gap-2 px-3 py-3 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-start sm:gap-4 sm:px-4">
              <span className={"inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] " + tone}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true"/>
                {label}
              </span>
              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-ink-primary">{insight.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{insight.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
