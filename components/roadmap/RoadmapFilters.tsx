import React from "react";
import { Layers, Clock, CheckCircle2, Unlock, Lock } from "lucide-react";

export type FilterType = "all" | "in-progress" | "available" | "completed" | "locked";

interface RoadmapFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    inProgress: number;
    available: number;
    completed: number;
    locked: number;
  };
}

export function RoadmapFilters({
  currentFilter,
  onFilterChange,
  counts,
}: RoadmapFiltersProps): React.JSX.Element {
  const filterOptions: {
    id: FilterType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count: number;
  }[] = [
    { id: "all", label: "All Milestones", icon: Layers, count: counts.all },
    { id: "in-progress", label: "In Progress", icon: Clock, count: counts.inProgress },
    { id: "available", label: "Available Next", icon: Unlock, count: counts.available },
    { id: "completed", label: "Completed", icon: CheckCircle2, count: counts.completed },
    { id: "locked", label: "Locked", icon: Lock, count: counts.locked },
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      {filterOptions.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentFilter === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onFilterChange(tab.id)}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
              isActive
                ? "bg-accent text-accent-foreground shadow-xs"
                : "bg-surface text-text-secondary border border-border hover:bg-surface-secondary hover:text-text-primary"
            }`}
          >
            <Icon className={`h-3.5 w-3.5 ${isActive ? "text-accent-foreground" : "text-text-muted"}`} />
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                isActive
                  ? "bg-white/20 text-accent-foreground"
                  : "bg-surface-muted text-text-muted"
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
