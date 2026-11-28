"use client";

import React from "react";
import {
  Compass,
  Layers,
  Map as MapIcon,
  Flag,
  Trophy,
  CheckSquare,
  Zap,
  ListChecks,
  Target,
  Award,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Flame,
  Calendar,
  Clock,
  Crown,
  Building,
  Rocket,
  Briefcase,
  PieChart,
  Gauge,
  Star,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { AchievementEvaluationItem } from "@/lib/achievements";
import { AchievementCategory } from "@/types";

interface AchievementCardProps {
  item: AchievementEvaluationItem;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Compass, Layers, Map: MapIcon, Flag, Trophy, CheckSquare, Zap, ListChecks,
  Target, Award, Sparkles, ShieldCheck, TrendingUp, Flame, Calendar, Clock,
  Crown, Building, Rocket, Briefcase, PieChart, Gauge, Star,
};

const CATEGORY_STYLES: Record<AchievementCategory, { label: string; tone: string }> = {
  roadmap: { label: "Roadmap", tone: "text-accent-steel" },
  tasks: { label: "Tasks", tone: "text-ink-secondary" },
  skills: { label: "Skills", tone: "text-accent-terracotta" },
  consistency: { label: "Consistency", tone: "text-accent-sage" },
  readiness: { label: "Readiness", tone: "text-accent-steel" },
  progress: { label: "Progress", tone: "text-ink-secondary" },
};

export function AchievementCard({ item }: AchievementCardProps): React.JSX.Element {
  const { definition, isEarned, earnedAt, progressPercentage, progressLabel } = item;
  const IconComponent = ICON_MAP[definition.icon] || Award;
  const category = CATEGORY_STYLES[definition.category];
  const earnedDate = earnedAt && !Number.isNaN(new Date(earnedAt).getTime())
    ? new Date(earnedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : undefined;
  const progress = Math.min(100, Math.max(0, progressPercentage));

  return (
    <article
      data-testid={"achievement-card-" + definition.id}
      data-earned={isEarned ? "true" : "false"}
      className={"flex min-h-[210px] flex-col justify-between border bg-surface px-4 py-4 transition-colors sm:px-5 " + (isEarned
        ? "border-accent-sage/40"
        : "border-border-hairline")}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className={"font-micro " + category.tone}>{category.label}</span>
          {isEarned ? (
            <span
              data-testid={"achievement-status-" + definition.id}
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-accent-sage"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true"/>
              Earned
            </span>
          ) : (
            <span
              data-testid={"achievement-status-" + definition.id}
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-ink-muted"
            >
              <Lock className="h-3 w-3" aria-hidden="true"/>
              Locked
            </span>
          )}
        </div>

        <div className="mt-4 flex items-start gap-3">
          <span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-md border " + (isEarned
            ? "border-accent-sage/30 bg-accent-sage-subtle text-accent-sage"
            : "border-border-hairline bg-surface-subtle text-ink-muted")}>
            <IconComponent className="h-4 w-4" aria-hidden="true"/>
          </span>
          <div className="min-w-0">
            <h3
              data-testid={"achievement-title-" + definition.id}
              className="font-display text-base font-semibold leading-snug text-ink-primary"
            >
              {definition.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{definition.description}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-border-hairline pt-3">
        {isEarned ? (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-accent-sage">Milestone attained</span>
            {earnedDate && (
              <time
                data-testid={"achievement-earned-date-" + definition.id}
                dateTime={earnedAt}
                className="tabular-nums text-ink-muted"
              >
                {earnedDate}
              </time>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between gap-3 text-[11px]">
              <span className="font-medium text-ink-muted">Next requirement</span>
              <span
                data-testid={"achievement-progress-label-" + definition.id}
                className="text-right font-semibold tabular-nums text-ink-secondary"
              >
                {progressLabel}
              </span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-subtle"
              role="progressbar"
              aria-label={"Progress toward " + definition.title}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-accent-steel transition-[width] duration-300" style={{ width: progress + "%" }}/>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
