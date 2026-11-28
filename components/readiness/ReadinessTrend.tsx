import React from "react";
import { TrendingUp, TrendingDown, Minus, Clock } from "lucide-react";
import { ReadinessSnapshot } from "@/types";

interface ReadinessTrendProps {
  snapshots: ReadinessSnapshot[];
  currentScore: number;
}

export function ReadinessTrend({
  snapshots,
  currentScore,
}: ReadinessTrendProps): React.JSX.Element {
  const sortedSnapshots = [...snapshots].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
  const previousSnapshot = sortedSnapshots.length > 1
    ? sortedSnapshots[sortedSnapshots.length - 2]
    : null;
  const scoreDiff = previousSnapshot ? currentScore - previousSnapshot.score : 0;

  return (
    <section data-testid="readiness-trend" className="space-y-4 border-t border-border-hairline pt-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-micro text-ink-muted">DAILY SNAPSHOTS</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Readiness history</h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-secondary">
            One readiness snapshot is retained per local calendar day. Historical entries remain separate from the current live evaluation.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Algorithm v1
          {previousSnapshot && (
            <span className="ml-2 inline-flex items-center gap-1 border-l border-border-hairline pl-3">
              Compared with previous snapshot:
              {scoreDiff > 0 ? (
                <strong className="inline-flex items-center gap-1 font-semibold text-accent-sage">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />+{scoreDiff.toFixed(1)}
                </strong>
              ) : scoreDiff < 0 ? (
                <strong className="inline-flex items-center gap-1 font-semibold text-accent-terracotta">
                  <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />{scoreDiff.toFixed(1)}
                </strong>
              ) : (
                <strong className="inline-flex items-center gap-1 font-semibold text-ink-secondary">
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />0
                </strong>
              )}
            </span>
          )}
        </div>
      </div>

      {sortedSnapshots.length <= 1 ? (
        <div className="border-y border-dashed border-border-hairline bg-surface px-4 py-8 text-center">
          <p className="text-sm font-semibold text-ink-primary">History is just getting started</p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-ink-secondary">
            As you continue preparing across multiple days, saved readiness snapshots will appear here for comparison.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border-y border-border-hairline bg-surface">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead className="bg-surface-subtle">
              <tr className="font-micro text-ink-muted">
                <th className="px-3 py-3 font-semibold">Date</th>
                <th className="px-3 py-3 text-right font-semibold">Score</th>
                <th className="px-3 py-3 font-semibold">Tier</th>
                <th className="px-3 py-3 text-right font-semibold">Skills</th>
                <th className="px-3 py-3 text-right font-semibold">Roadmap</th>
                <th className="px-3 py-3 text-right font-semibold">Tasks</th>
                <th className="px-3 py-3 text-right font-semibold">Interview</th>
                <th className="px-3 py-3 text-right font-semibold">Routine</th>
                <th className="px-3 py-3 text-right font-semibold">Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {sortedSnapshots.slice(-7).map((snapshot) => {
                const dateLabel = new Date(snapshot.timestamp).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });
                return (
                  <tr key={snapshot.id} className="text-ink-secondary hover:bg-surface-subtle/50">
                    <td className="whitespace-nowrap px-3 py-3 font-medium text-ink-primary">{dateLabel}</td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums text-ink-primary">{snapshot.score.toFixed(1)}</td>
                    <td className="whitespace-nowrap px-3 py-3 capitalize">{snapshot.level.replace("-", " ")}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{snapshot.dimensions.skills}/40</td>
                    <td className="px-3 py-3 text-right tabular-nums">{snapshot.dimensions.roadmap}/20</td>
                    <td className="px-3 py-3 text-right tabular-nums">{snapshot.dimensions.preparation}/15</td>
                    <td className="px-3 py-3 text-right tabular-nums">{snapshot.dimensions.interview}/15</td>
                    <td className="px-3 py-3 text-right tabular-nums">{snapshot.dimensions.consistency}/10</td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums">{snapshot.dataCoverage}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
