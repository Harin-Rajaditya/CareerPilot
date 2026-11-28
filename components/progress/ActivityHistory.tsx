"use client";

import React, { useMemo, useState } from "react";
import {
  History,
  CheckCircle2,
  Map as MapIcon,
  CheckSquare,
  Layers,
  Calendar,
  Award,
} from "lucide-react";
import { ActivityRecord } from "@/types";

type ActivityCategoryFilter = "all" | "roadmap" | "tasks" | "skills" | "achievements";

interface ActivityHistoryProps {
  activityHistory: ActivityRecord[];
}

const CATEGORY_OPTIONS: { label: string; value: ActivityCategoryFilter }[] = [
  { label: "All", value: "all" },
  { label: "Roadmap", value: "roadmap" },
  { label: "Tasks", value: "tasks" },
  { label: "Skills", value: "skills" },
  { label: "Achievements", value: "achievements" },
];

export function ActivityHistory({ activityHistory }: ActivityHistoryProps): React.JSX.Element {
  const [categoryFilter, setCategoryFilter] = useState<ActivityCategoryFilter>("all");
  const [timeFilter, setTimeFilter] = useState<7 | 30 | "all">(30);
  const [visibleLimit, setVisibleLimit] = useState<number>(20);

  const handleCategoryChange = (val: ActivityCategoryFilter) => {
    setCategoryFilter(val);
    setVisibleLimit(20);
  };

  const handleTimeChange = (val: 7 | 30 | "all") => {
    setTimeFilter(val);
    setVisibleLimit(20);
  };

  const { groups, totalFilteredCount } = useMemo(() => {
    const now = new Date();
    const dayMs = 24 * 60 * 60 * 1000;

    const filtered = (activityHistory || []).filter((activity) => {
      if (categoryFilter !== "all") {
        const prefix = categoryFilter === "achievements" ? "achievement"
          : categoryFilter === "roadmap" ? "roadmap"
            : categoryFilter === "tasks" ? "task" : "skill";
        if (!activity.type.startsWith(prefix)) return false;
      }

      if (timeFilter !== "all") {
        const dateValue = activity.timestamp || activity.createdAt;
        if (!dateValue) return false;
        const dateTime = new Date(dateValue).getTime();
        if (Number.isNaN(dateTime) || now.getTime() - dateTime > timeFilter * dayMs) return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      const aTime = new Date(a.timestamp || a.createdAt).getTime();
      const bTime = new Date(b.timestamp || b.createdAt).getTime();
      return bTime - aTime;
    });

    const totalFiltered = filtered.length;
    const paginated = filtered.slice(0, visibleLimit);

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const keyFor = (date: Date) =>
      date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
    const todayKey = keyFor(today);
    const yesterdayKey = keyFor(yesterday);

    const groupMap = new Map<string, ActivityRecord[]>();
    for (const activity of paginated) {
      const parsed = new Date(activity.timestamp || activity.createdAt);
      if (Number.isNaN(parsed.getTime())) continue;
      const key = keyFor(parsed);
      const label = key === todayKey
        ? "Today"
        : key === yesterdayKey
          ? "Yesterday"
          : parsed.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

      if (!groupMap.has(label)) groupMap.set(label, []);
      groupMap.get(label)!.push(activity);
    }

    return { groups: groupMap, totalFilteredCount: totalFiltered };
  }, [activityHistory, categoryFilter, timeFilter, visibleLimit]);

  const eventCount = Array.from(groups.values()).reduce((sum, items) => sum + items.length, 0);

  return (
    <section data-testid="activity-history" className="space-y-4 border-y border-border-hairline bg-surface py-5">
      <div className="flex flex-col gap-3 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
        <div>
          <p className="font-micro text-ink-muted">RECORDED EVENTS</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Activity history</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Chronological records from roadmap, task, skill and achievement activity.
          </p>
        </div>
        <span className="text-xs tabular-nums text-ink-muted">{eventCount} events shown</span>
      </div>

      <div className="flex flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 gap-4 overflow-x-auto overflow-y-hidden border-b border-border-hairline" role="group" aria-label="Filter activity category">
          {CATEGORY_OPTIONS.map((option) => {
            const active = categoryFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleCategoryChange(option.value)}
                aria-pressed={active}
                className={"-mb-px min-h-11 shrink-0 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-10 " + (active
                  ? "border-ink-primary text-ink-primary"
                  : "border-transparent text-ink-muted hover:text-ink-primary")}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 gap-3 border-b border-border-hairline" role="group" aria-label="Filter activity period">
          {([
            { label: "7 days", value: 7 as const },
            { label: "30 days", value: 30 as const },
            { label: "All time", value: "all" as const },
          ]).map((option) => {
            const active = timeFilter === option.value;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => handleTimeChange(option.value)}
                aria-pressed={active}
                className={"-mb-px min-h-11 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-10 " + (active
                  ? "border-accent-steel text-accent-steel"
                  : "border-transparent text-ink-muted hover:text-ink-primary")}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {groups.size === 0 ? (
        <div className="mx-4 border-y border-dashed border-border-hairline px-4 py-8 text-center sm:mx-5">
          <History className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true"/>
          <h3 className="mt-2 text-sm font-semibold text-ink-primary">No activity in this view</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">Try another category or time period. Meaningful actions appear here as you prepare.</p>
        </div>
      ) : (
        <div className="space-y-5 px-4 sm:px-5">
          {Array.from(groups.entries()).map(([dayLabel, items]) => (
            <div key={dayLabel} className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true"/>
                <h3 className="font-micro text-ink-muted">{dayLabel}</h3>
                <div className="h-px flex-1 bg-border-hairline"/>
                <span className="text-[10px] tabular-nums text-ink-muted">{items.length}</span>
              </div>

              <div className="divide-y divide-border-hairline border-y border-border-hairline">
                {items.map((activity) => {
                  const type = activity.type;
                  const isRoadmap = type.startsWith("roadmap");
                  const isTask = type.startsWith("task");
                  const isSkill = type.startsWith("skill");
                  const isAchievement = type.startsWith("achievement");
                  const Icon = isRoadmap ? MapIcon : isTask ? CheckSquare : isSkill ? Layers : isAchievement ? Award : CheckCircle2;
                  const tone = isRoadmap ? "text-accent-steel" : isTask ? "text-ink-secondary" : isSkill ? "text-accent-terracotta" : isAchievement ? "text-accent-sage" : "text-ink-muted";
                  const categoryLabel = isRoadmap ? "Roadmap" : isTask ? "Task" : isSkill ? "Skill" : isAchievement ? "Achievement" : "Activity";
                  const dateValue = activity.timestamp || activity.createdAt;
                  const timeLabel = dateValue
                    ? new Date(dateValue).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
                    : "";

                  return (
                    <article key={activity.id} data-testid={"activity-row-" + activity.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <Icon className={"mt-0.5 h-4 w-4 shrink-0 " + tone} aria-hidden="true"/>
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold leading-relaxed text-ink-primary">{activity.title || type.replace(/_/g, " ")}</h4>
                          {activity.description && <p className="mt-0.5 text-[11px] leading-relaxed text-ink-secondary">{activity.description}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pl-6 sm:shrink-0 sm:pl-0">
                        <span className={"font-micro " + tone}>{categoryLabel}</span>
                        {timeLabel && <time className="text-[10px] tabular-nums text-ink-muted">{timeLabel}</time>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
          {totalFilteredCount > visibleLimit && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 20)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-border-hairline bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
              >
                Show more ({totalFilteredCount - visibleLimit} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
