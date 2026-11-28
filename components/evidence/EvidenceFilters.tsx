"use client";

import React from "react";
import { Search, X, Filter } from "lucide-react";
import { EvidenceType, DerivedSkill } from "@/types";
import { EVIDENCE_TYPE_CONFIG } from "@/lib/evidence";

interface EvidenceFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedType: string;
  onTypeChange: (type: string) => void;
  selectedSkillId: string;
  onSkillChange: (skillId: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  skills: DerivedSkill[];
  countsByType: Record<string, number>;
  totalCount: number;
}

export function EvidenceFilters({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedSkillId,
  onSkillChange,
  selectedStatus,
  onStatusChange,
  skills,
  countsByType,
  totalCount,
}: EvidenceFiltersProps): React.JSX.Element {
  const tabs: { id: string; label: string; count: number }[] = [
    { id: "all", label: "All evidence", count: totalCount },
    { id: "github_repo", label: "GitHub repos", count: countsByType.github_repo || 0 },
    { id: "project", label: "Projects", count: countsByType.project || 0 },
    { id: "certificate", label: "Certificates", count: countsByType.certificate || 0 },
    { id: "document", label: "Documents", count: countsByType.document || 0 },
    { id: "assessment", label: "Practical", count: countsByType.assessment || 0 },
  ];

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedType !== "all" ||
    selectedSkillId !== "all" ||
    selectedStatus !== "all";

  const handleResetFilters = () => {
    onSearchChange("");
    onTypeChange("all");
    onSkillChange("all");
    onStatusChange("all");
  };

  return (
    <section className="space-y-4" aria-label="Search and filter evidence" data-testid="evidence-filters">
      {/* Category Tabs with clean flex-wrap for mobile */}
      <div
        className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border-hairline pb-1 sm:flex-nowrap sm:gap-x-5 sm:overflow-x-auto sm:overflow-y-hidden sm:pb-0"
        role="group"
        aria-label="Filter by evidence category"
      >
        {tabs.map((tab) => {
          const active = selectedType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              id={"filter-evidence-" + tab.id}
              onClick={() => onTypeChange(tab.id)}
              aria-pressed={active}
              className={
                "-mb-px inline-flex min-h-10 shrink-0 items-center gap-2 border-b-2 px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary " +
                (active
                  ? "border-ink-primary text-ink-primary"
                  : "border-transparent text-ink-muted hover:text-ink-primary")
              }
            >
              <span>{tab.label}</span>
              <span className={"tabular-nums text-[11px] " + (active ? "text-ink-primary" : "text-ink-muted")}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search and Secondary Select Filters */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1fr)_minmax(180px,auto)_minmax(180px,auto)_auto] lg:items-center">
        {/* Search Input */}
        <div className="relative min-w-0">
          <label htmlFor="evidence-search" className="sr-only">
            Search evidence
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input
            id="evidence-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, description or URL..."
            className="h-10 w-full rounded-md border border-border-hairline bg-surface pl-9 pr-9 text-xs text-ink-primary placeholder:text-ink-muted focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-primary focus-visible:outline-none"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Linked Skill Filter */}
        <div className="min-w-0">
          <label htmlFor="skill-filter-select" className="sr-only">
            Filter by linked skill
          </label>
          <select
            id="skill-filter-select"
            value={selectedSkillId}
            onChange={(e) => onSkillChange(e.target.value)}
            className="h-10 w-full rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-primary focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
          >
            <option value="all">All competencies</option>
            {skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.category})
              </option>
            ))}
          </select>
        </div>

        {/* Review Status Filter */}
        <div className="min-w-0">
          <label htmlFor="status-filter-select" className="sr-only">
            Filter by review status
          </label>
          <select
            id="status-filter-select"
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="h-10 w-full rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-primary focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
          >
            <option value="all">All review statuses</option>
            <option value="reviewed_by_student">Reviewed by student</option>
            <option value="self_assessed">Self-assessed only</option>
          </select>
        </div>

        {/* Reset button */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-border-hairline px-3.5 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:w-auto"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
