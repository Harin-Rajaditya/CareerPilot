import React from "react";
import {
  History,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { ReadinessSnapshot } from "@/types";

interface ReadinessTrendProps {
  snapshots: ReadinessSnapshot[];
  currentScore: number;
}

export function ReadinessTrend({
  snapshots,
  currentScore,
}: ReadinessTrendProps): React.JSX.Element {
  // Sort chronologically ascending
  const sortedSnapshots = [...snapshots].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  const prevSnapshot =
    sortedSnapshots.length > 1
      ? sortedSnapshots[sortedSnapshots.length - 2]
      : null;

  const scoreDiff = prevSnapshot ? currentScore - prevSnapshot.score : 0;

  return (
    <div
      data-testid="readiness-trend"
      className="rounded-2xl border border-border bg-surface p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-text-darkest">
              Historical Readiness Trend
            </h2>
            <span className="text-xs font-semibold text-text-secondary bg-surface-secondary border border-border px-2.5 py-0.5 rounded-full">
              Algorithm v1.0
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Readiness adapts dynamically to changes in consistency, execution, and skill mastery. Max 1 snapshot recorded per calendar day.
          </p>
        </div>

        {prevSnapshot && (
          <div className="flex items-center gap-2 bg-surface-secondary/70 border border-border rounded-xl px-3 py-1.5 text-xs">
            <span className="text-text-muted">vs Previous Day:</span>
            {scoreDiff > 0 ? (
              <span className="flex items-center gap-1 font-bold text-success">
                <TrendingUp className="h-3.5 w-3.5" />+{scoreDiff} pts
              </span>
            ) : scoreDiff < 0 ? (
              <span className="flex items-center gap-1 font-bold text-warning-foreground">
                <TrendingDown className="h-3.5 w-3.5" />
                {scoreDiff} pts
              </span>
            ) : (
              <span className="flex items-center gap-1 font-bold text-text-muted">
                <Minus className="h-3.5 w-3.5" /> 0 pts
              </span>
            )}
          </div>
        )}
      </div>

      {sortedSnapshots.length <= 1 ? (
        <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-text-muted">
          First readiness evaluation recorded today. As you maintain active preparation streaks and complete roadmap milestones across days, daily trajectory snapshots will be visualized here.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-text-muted text-[11px] font-semibold uppercase">
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Score</th>
                  <th className="pb-2">Tier</th>
                  <th className="pb-2">Skills</th>
                  <th className="pb-2">Roadmap</th>
                  <th className="pb-2">Tasks</th>
                  <th className="pb-2">Interview</th>
                  <th className="pb-2">Consistency</th>
                  <th className="pb-2">Coverage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light text-text-secondary">
                {sortedSnapshots.slice(-7).map((snap, idx) => {
                  const dateStr = new Date(snap.timestamp).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric" }
                  );
                  return (
                    <tr key={snap.id} className="hover:bg-surface-secondary/40">
                      <td className="py-2.5 font-medium text-text-darkest">
                        {dateStr}
                      </td>
                      <td className="py-2.5 font-extrabold text-text-darkest">
                        {snap.score}
                      </td>
                      <td className="py-2.5 capitalize">
                        {snap.level.replace("-", " ")}
                      </td>
                      <td className="py-2.5">{snap.dimensions.skills}/40</td>
                      <td className="py-2.5">{snap.dimensions.roadmap}/20</td>
                      <td className="py-2.5">{snap.dimensions.preparation}/15</td>
                      <td className="py-2.5">{snap.dimensions.interview}/15</td>
                      <td className="py-2.5">{snap.dimensions.consistency}/10</td>
                      <td className="py-2.5 font-medium">
                        {snap.dataCoverage}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
