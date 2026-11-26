import React, { useState } from "react";
import {
  History,
  CheckCircle2,
  Map as MapIcon,
  CheckSquare,
  Sparkles,
  Calendar,
  Filter,
  Award,
} from "lucide-react";
import { ActivityRecord } from "@/types";

interface ActivityHistoryProps {
  activityHistory: ActivityRecord[];
}

export function ActivityHistory({
  activityHistory,
}: ActivityHistoryProps): React.JSX.Element {
  const [categoryFilter, setCategoryFilter] = useState<"all" | "roadmap" | "tasks" | "skills">("all");
  const [timeFilter, setTimeFilter] = useState<7 | 30 | "all">(30);

  // Filter activities
  const now = new Date();
  const dayMs = 24 * 60 * 60 * 1000;

  const filtered = (activityHistory || []).filter((act) => {
    // Category match
    if (categoryFilter === "roadmap") {
      if (!act.type.startsWith("roadmap")) return false;
    } else if (categoryFilter === "tasks") {
      if (!act.type.startsWith("task")) return false;
    } else if (categoryFilter === "skills") {
      if (!act.type.startsWith("skill")) return false;
    }

    // Time filter
    if (timeFilter !== "all") {
      const actDateStr = act.timestamp || act.createdAt;
      if (!actDateStr) return false;
      const actTime = new Date(actDateStr).getTime();
      if (Number.isNaN(actTime)) return false;
      if (now.getTime() - actTime > timeFilter * dayMs) return false;
    }

    return true;
  });

  // Sort descending by date
  filtered.sort((a, b) => {
    const timeA = new Date(a.timestamp || a.createdAt).getTime();
    const timeB = new Date(b.timestamp || b.createdAt).getTime();
    return timeB - timeA;
  });

  // Group by relative day: "Today", "Yesterday", or formatted date
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;

  const yesterdayDate = new Date(now.getTime() - dayMs);
  const yesterdayStr = `${yesterdayDate.getFullYear()}-${String(
    yesterdayDate.getMonth() + 1
  ).padStart(2, "0")}-${String(yesterdayDate.getDate()).padStart(2, "0")}`;

  const grouped = new Map<string, ActivityRecord[]>();

  for (const act of filtered) {
    const actDate = new Date(act.timestamp || act.createdAt);
    if (Number.isNaN(actDate.getTime())) continue;

    const dateKey = `${actDate.getFullYear()}-${String(actDate.getMonth() + 1).padStart(2, "0")}-${String(
      actDate.getDate()
    ).padStart(2, "0")}`;

    let label = dateKey;
    if (dateKey === todayStr) label = "Today";
    else if (dateKey === yesterdayStr) label = "Yesterday";
    else {
      label = actDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }

    if (!grouped.has(label)) {
      grouped.set(label, []);
    }
    grouped.get(label)!.push(act);
  }

  return (
    <div
      data-testid="activity-history"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-text-darkest">
              Activity History
            </h2>
            <span className="rounded-full bg-accent-muted px-2 py-0.5 text-[11px] font-semibold text-accent">
              Audit Trail
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-0.5">
            Verified chronological log of completed tasks, curriculum nodes, and skill evaluations.
          </p>
        </div>

        {/* Dual Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <div className="flex items-center rounded-xl bg-surface-secondary p-1 border border-border">
            {(
              [
                { label: "All", value: "all" },
                { label: "Roadmap", value: "roadmap" },
                { label: "Tasks", value: "tasks" },
                { label: "Skills", value: "skills" },
              ] as const
            ).map((c) => (
              <button
                key={c.value}
                onClick={() => setCategoryFilter(c.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  categoryFilter === c.value
                    ? "bg-surface text-accent shadow-xs"
                    : "text-text-muted hover:text-text-darkest"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Time Filter */}
          <div className="flex items-center rounded-xl bg-surface-secondary p-1 border border-border">
            {(
              [
                { label: "7d", value: 7 },
                { label: "30d", value: 30 },
                { label: "All", value: "all" },
              ] as const
            ).map((t) => (
              <button
                key={t.label}
                onClick={() => setTimeFilter(t.value)}
                className={`rounded-lg px-2 py-1 text-xs font-semibold transition-all ${
                  timeFilter === t.value
                    ? "bg-surface text-accent shadow-xs"
                    : "text-text-muted hover:text-text-darkest"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {grouped.size === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 rounded-2xl border border-dashed border-border text-center">
          <History className="h-8 w-8 text-text-muted mb-2" />
          <h4 className="text-sm font-bold text-text-darkest">No Activities Found</h4>
          <p className="text-xs text-text-secondary max-w-sm mt-1">
            No events match your current filter selection. Complete roadmap nodes or tasks to log actions.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Array.from(grouped.entries()).map(([dayLabel, items]) => (
            <div key={dayLabel} className="space-y-2.5">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-text-darkest">
                  {dayLabel}
                </span>
                <div className="flex-1 border-b border-border-light" />
              </div>

              <div className="space-y-2 pl-4 border-l-2 border-border-light ml-1.5">
                {items.map((act) => {
                  let Icon = CheckCircle2;
                  let iconColor = "text-success";
                  let badge = "Action";

                  if (act.type.startsWith("roadmap")) {
                    Icon = MapIcon;
                    iconColor = "text-accent";
                    badge = "Roadmap";
                  } else if (act.type.startsWith("task")) {
                    Icon = CheckSquare;
                    iconColor = "text-info";
                    badge = "Task";
                  } else if (act.type.startsWith("skill")) {
                    Icon = Sparkles;
                    iconColor = "text-warning";
                    badge = "Skill";
                  } else if (act.type.startsWith("achievement")) {
                    Icon = Award;
                    iconColor = "text-purple-600";
                    badge = "Achievement";
                  }

                  const timeStr = act.timestamp || act.createdAt;
                  const timeFormatted = timeStr
                    ? new Date(timeStr).toLocaleTimeString(undefined, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "";

                  return (
                    <div
                      key={act.id}
                      className="flex items-center justify-between p-3 rounded-xl border border-border-light bg-surface hover:border-border transition-colors text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
                        <div>
                          <span className="font-semibold text-text-darkest">
                            {act.title || act.type.replace(/_/g, " ")}
                          </span>
                          {act.description && (
                            <p className="text-[11px] text-text-secondary mt-0.5">
                              {act.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-[10px] font-semibold text-text-muted">
                          {badge}
                        </span>
                        {timeFormatted && (
                          <span className="text-[10px] text-text-muted font-mono">
                            {timeFormatted}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
