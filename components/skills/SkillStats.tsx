import React from "react";
import { CheckCircle2, TrendingUp, AlertTriangle, AlertOctagon } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SkillStatistics } from "@/types";
import { getSkillLevelName } from "@/lib/skills";

interface SkillStatsProps {
  stats: SkillStatistics;
}

export function SkillStats({ stats }: SkillStatsProps): React.JSX.Element {
  const roundedLevel = Math.min(5, Math.max(1, Math.round(stats.averageLevel || 2))) as 1 | 2 | 3 | 4 | 5;
  const levelLabel = getSkillLevelName(roundedLevel);
  const items = [
    { label: "Strong", value: stats.strong, detail: "Gap 0", tone: "text-accent-sage", Icon: CheckCircle2 },
    { label: "On track", value: stats.onTrack, detail: "Gap 1", tone: "text-accent-steel", Icon: TrendingUp },
    { label: "Needs improvement", value: stats.needsImprovement, detail: "Gap 2", tone: "text-ink-secondary", Icon: AlertTriangle },
    { label: "Critical gaps", value: stats.criticalGaps, detail: "Gap 3+", tone: "text-accent-terracotta", Icon: AlertOctagon },
  ];

  return (
    <section
      data-testid="skill-stats"
      aria-label="Skill gap distribution"
      className="rounded-lg border border-border-hairline bg-surface p-4 sm:rounded-none sm:border-0 sm:border-b sm:bg-transparent sm:p-0 sm:pb-5"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1.2fr)_repeat(4,minmax(0,1fr))] sm:gap-0 sm:divide-x sm:divide-border-hairline">
        <div className="border-b border-border-hairline pb-4 sm:border-b-0 sm:pb-0 sm:pr-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-micro text-ink-muted">AVERAGE RECORDED PROFICIENCY</p>
              <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.035em] tabular-nums text-ink-primary">
                {stats.averagePercentage}<span className="ml-0.5 text-base text-ink-muted">%</span>
              </p>
            </div>
            <p className="pb-1 text-right text-[11px] text-ink-secondary">
              Level {roundedLevel}
              <span className="block text-ink-muted">{levelLabel}</span>
            </p>
          </div>
          <div className="mt-2.5">
            <ProgressBar value={stats.averagePercentage} size="sm" color="accent" />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">{stats.total} recorded competencies · Basic (L2) starting levels may be present until reviewed</p>
        </div>

        {items.map(({ label, value, detail, tone, Icon }, index) => (
          <div
            key={label}
            className={
              "flex items-center justify-between gap-2 rounded-md bg-surface-subtle/50 px-3 py-2 sm:rounded-none sm:bg-transparent sm:block sm:p-0 sm:px-4 " +
              (index === 3 ? "sm:pr-0" : "")
            }
          >
            <div className="flex items-center gap-1.5">
              <Icon className={"h-3.5 w-3.5 shrink-0 " + tone} aria-hidden="true" />
              <p className="font-micro text-ink-muted">{label}</p>
            </div>
            <div className="flex items-baseline gap-2 sm:mt-1.5">
              <p className={"font-display text-2xl font-semibold tabular-nums " + tone}>{value}</p>
              <span className="text-[10px] text-ink-muted">{detail}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
