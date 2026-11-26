import React from "react";
import { Sparkles, TrendingUp, TrendingDown, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { ProgressInsight } from "@/types";

interface ProgressInsightsProps {
  insights: ProgressInsight[];
}

export function ProgressInsights({
  insights,
}: ProgressInsightsProps): React.JSX.Element {
  if (!insights || insights.length === 0) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-bold text-text-darkest">Progress Insights</h2>
        </div>
        <p className="text-xs text-text-muted">
          Complete more tasks and roadmap topics to generate automated progress observations.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="progress-insights"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-bold text-text-darkest">
            Deterministic Progress Insights
          </h2>
        </div>
        <span className="text-[11px] font-semibold text-text-muted">
          Rule-Based Observation Engine
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {insights.map((insight) => {
          const isPositive = insight.impact === "positive";
          const isWarning = insight.impact === "warning";

          const borderClass = isPositive
            ? "border-success/30 bg-success-lightest/30"
            : isWarning
            ? "border-warning/30 bg-warning-lightest/40"
            : "border-border bg-surface-secondary/30";

          const Icon = isPositive
            ? TrendingUp
            : isWarning
            ? AlertTriangle
            : Sparkles;

          const iconColor = isPositive
            ? "text-success"
            : isWarning
            ? "text-warning"
            : "text-accent";

          return (
            <div
              key={insight.id}
              className={`p-4 rounded-2xl border ${borderClass} space-y-2`}
            >
              <div className="flex items-start gap-2.5">
                <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${iconColor}`} />
                <div>
                  <h3 className="text-xs font-bold text-text-darkest">
                    {insight.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mt-1">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
