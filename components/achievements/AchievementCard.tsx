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
  Compass,
  Layers,
  Map: MapIcon,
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
};

const CATEGORY_STYLES: Record<
  AchievementCategory,
  { label: string; bg: string; text: string; ring: string }
> = {
  roadmap: {
    label: "Roadmap",
    bg: "bg-blue-500/10",
    text: "text-blue-600 dark:text-blue-400",
    ring: "border-blue-200 dark:border-blue-900/40",
  },
  tasks: {
    label: "Tasks",
    bg: "bg-cyan-500/10",
    text: "text-cyan-600 dark:text-cyan-400",
    ring: "border-cyan-200 dark:border-cyan-900/40",
  },
  skills: {
    label: "Skills",
    bg: "bg-purple-500/10",
    text: "text-purple-600 dark:text-purple-400",
    ring: "border-purple-200 dark:border-purple-900/40",
  },
  consistency: {
    label: "Consistency",
    bg: "bg-amber-500/10",
    text: "text-amber-600 dark:text-amber-400",
    ring: "border-amber-200 dark:border-amber-900/40",
  },
  readiness: {
    label: "Readiness",
    bg: "bg-emerald-500/10",
    text: "text-emerald-600 dark:text-emerald-400",
    ring: "border-emerald-200 dark:border-emerald-900/40",
  },
  progress: {
    label: "Progress",
    bg: "bg-indigo-500/10",
    text: "text-indigo-600 dark:text-indigo-400",
    ring: "border-indigo-200 dark:border-indigo-900/40",
  },
};

export function AchievementCard({ item }: AchievementCardProps): React.JSX.Element {
  const { definition, isEarned, earnedAt, progressPercentage, progressLabel } = item;
  const IconComponent = ICON_MAP[definition.icon] || Award;
  const categoryConfig = CATEGORY_STYLES[definition.category] || {
    label: definition.category,
    bg: "bg-surface-secondary",
    text: "text-text-muted",
    ring: "border-border",
  };

  const formattedEarnedDate = earnedAt
    ? new Date(earnedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : undefined;

  return (
    <div
      data-testid={`achievement-card-${definition.id}`}
      data-earned={isEarned ? "true" : "false"}
      className={`relative flex flex-col justify-between rounded-2xl border p-5 transition-all shadow-xs ${
        isEarned
          ? "border-border bg-surface hover:border-accent/40"
          : "border-border/80 bg-surface/70 opacity-90 hover:opacity-100"
      }`}
    >
      <div>
        {/* Card Header: Category & Earned/Locked Badge */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${categoryConfig.bg} ${categoryConfig.text}`}
          >
            {categoryConfig.label}
          </span>

          {isEarned ? (
            <span
              data-testid={`achievement-status-${definition.id}`}
              className="inline-flex items-center gap-1 rounded-full bg-success-lightest px-2 py-0.5 text-[11px] font-bold text-success border border-success/30"
            >
              <CheckCircle2 className="h-3 w-3" />
              <span>Earned</span>
            </span>
          ) : (
            <span
              data-testid={`achievement-status-${definition.id}`}
              className="inline-flex items-center gap-1 rounded-full bg-surface-secondary px-2 py-0.5 text-[11px] font-semibold text-text-muted border border-border"
            >
              <Lock className="h-3 w-3" />
              <span>Locked</span>
            </span>
          )}
        </div>

        {/* Icon & Title */}
        <div className="flex items-start gap-3.5 mb-2.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              isEarned
                ? `${categoryConfig.bg} ${categoryConfig.text} ${categoryConfig.ring}`
                : "bg-surface-secondary text-text-muted border-border"
            }`}
          >
            <IconComponent className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <h3
              data-testid={`achievement-title-${definition.id}`}
              className={`text-sm font-bold tracking-tight ${
                isEarned ? "text-text-darkest" : "text-text-primary"
              }`}
            >
              {definition.title}
            </h3>
            <p className="text-xs text-text-secondary mt-0.5 line-clamp-2 leading-relaxed">
              {definition.description}
            </p>
          </div>
        </div>
      </div>

      {/* Progress & Earned Details Footer */}
      <div className="mt-4 pt-3 border-t border-border-light space-y-2">
        {isEarned ? (
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-success flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              <span>Milestone Attained</span>
            </span>
            {formattedEarnedDate && (
              <span
                data-testid={`achievement-earned-date-${definition.id}`}
                className="text-text-muted font-medium"
              >
                Earned {formattedEarnedDate}
              </span>
            )}
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="font-medium text-text-secondary">Progress</span>
              <span
                data-testid={`achievement-progress-label-${definition.id}`}
                className="font-semibold text-text-primary"
              >
                {progressLabel}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-border-light">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${Math.min(100, progressPercentage)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
