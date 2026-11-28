import React from "react";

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
  const options: { id: FilterType; label: string; count: number }[] = [
    { id: "all", label: "All milestones", count: counts.all },
    { id: "in-progress", label: "In progress", count: counts.inProgress },
    { id: "available", label: "Available", count: counts.available },
    { id: "completed", label: "Completed", count: counts.completed },
    { id: "locked", label: "Locked", count: counts.locked },
  ];

  return (
    <div
      className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border-hairline pb-1 sm:flex-nowrap sm:gap-x-5 sm:overflow-x-auto sm:overflow-y-hidden sm:pb-0"
      role="group"
      aria-label="Filter roadmap milestones"
    >
      {options.map((option) => {
        const active = currentFilter === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onFilterChange(option.id)}
            aria-pressed={active}
            className={"-mb-px inline-flex min-h-10 shrink-0 items-center gap-2 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary " + (active
              ? "border-ink-primary text-ink-primary"
              : "border-transparent text-ink-muted hover:text-ink-primary")}
          >
            <span>{option.label}</span>
            <span className={"tabular-nums text-[11px] " + (active ? "text-ink-primary" : "text-ink-muted")}>
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
