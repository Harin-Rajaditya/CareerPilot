"use client";

import React, { useState, useEffect, useMemo } from "react";
import { CheckCircle2 } from "lucide-react";
import { loadState, updateSkillLevel, syncStudentSkills } from "@/lib/storage";
import {
  getSkillTemplate,
  deriveAllSkills,
  calculateSkillStatistics,
  filterSkills,
  sortSkills,
  initializeStudentSkills,
  getSkillLevelName,
} from "@/lib/skills";
import {
  CareerPilotState,
  DerivedSkill,
  SkillFilterTab,
  SkillLevel,
  SkillSortOption,
  StudentSkill,
} from "@/types";
import { SkillHeader } from "@/components/skills/SkillHeader";
import { SkillStats } from "@/components/skills/SkillStats";
import { SkillFilters } from "@/components/skills/SkillFilters";
import { SkillCard } from "@/components/skills/SkillCard";
import { SkillDetailDrawer } from "@/components/skills/SkillDetailDrawer";
import { SkillEmptyState } from "@/components/skills/SkillEmptyState";

export default function SkillsPage(): React.JSX.Element {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [appState, setAppState] = useState<CareerPilotState | null>(null);

  const [currentTab, setCurrentTab] = useState<SkillFilterTab>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortOption, setSortOption] = useState<SkillSortOption>("gap-highest");

  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadState();
    const targetRole =
      loaded.careerGoal?.roleName ||
      loaded.profile?.targetRole ||
      loaded.onboardingProfile?.careerGoal?.targetRole;

    setAppState(loaded);

    // Do not create a default SDE template or synthesize skill records before a role is selected.
    if (!targetRole) {
      setIsMounted(true);
      return;
    }

    const template = getSkillTemplate(loaded.careerGoal?.roleId, targetRole);
    const rawSkills = loaded.skills || [];
    const studentSkills = rawSkills.filter((skill): skill is StudentSkill => "skillId" in skill);
    const existingIds = new Set(studentSkills.map((skill) => skill.skillId));
    const hasMissingSkills = template.skills.some((skill) => !existingIds.has(skill.id));

    if (hasMissingSkills) {
      const initialized = initializeStudentSkills(template, rawSkills, loaded.onboardingProfile);
      setAppState(syncStudentSkills(initialized));
    }

    const params = new URLSearchParams(window.location.search);
    const skillParam = params.get("skill");
    if (skillParam) {
      setSelectedSkillId(skillParam);
      setIsDrawerOpen(true);
    }

    setIsMounted(true);
  }, []);

  const studentProfile = appState?.profile;
  const careerGoal = appState?.careerGoal;
  const onboardingProfile = appState?.onboardingProfile;

  const targetRole =
    careerGoal?.roleName ||
    studentProfile?.targetRole ||
    onboardingProfile?.careerGoal?.targetRole;

  const template = useMemo(
    () => (targetRole ? getSkillTemplate(careerGoal?.roleId, targetRole) : null),
    [careerGoal?.roleId, targetRole]
  );

  const derivedSkills = useMemo(
    () => (template ? deriveAllSkills(template, appState?.skills || []) : []),
    [template, appState?.skills]
  );

  const selectedSkill = useMemo(
    () => (selectedSkillId ? derivedSkills.find((skill) => skill.id === selectedSkillId) || null : null),
    [selectedSkillId, derivedSkills]
  );

  const stats = useMemo(() => calculateSkillStatistics(derivedSkills), [derivedSkills]);

  const counts = useMemo(
    () => ({
      all: derivedSkills.length,
      strong: derivedSkills.filter((skill) => skill.status === "strong").length,
      on_track: derivedSkills.filter((skill) => skill.status === "on_track").length,
      needs_improvement: derivedSkills.filter((skill) => skill.status === "needs_improvement").length,
      critical_gap: derivedSkills.filter((skill) => skill.status === "critical_gap").length,
    }),
    [derivedSkills]
  );

  const filteredSkills = useMemo(
    () => filterSkills(derivedSkills, {
      tab: currentTab,
      category: selectedCategory,
      searchQuery,
    }),
    [derivedSkills, currentTab, selectedCategory, searchQuery]
  );

  const sortedSkills = useMemo(
    () => sortSkills(filteredSkills, sortOption),
    [filteredSkills, sortOption]
  );

  const handleOpenDrawer = (skill: DerivedSkill): void => {
    setSelectedSkillId(skill.id);
    setIsDrawerOpen(true);
  };

  const handleSaveAssessment = (skillId: string, newLevel: SkillLevel, notes?: string): void => {
    const target = derivedSkills.find((skill) => skill.id === skillId);
    const skillName = target?.name || "Skill";
    const updatedState = updateSkillLevel(skillId, newLevel, skillName, notes);
    setAppState(updatedState);
    setToast("Assessment saved · " + skillName + " · Level " + newLevel + " (" + getSkillLevelName(newLevel) + ")");
    window.setTimeout(() => setToast(null), 3500);
  };

  if (!isMounted) {
    return (
      <div className="w-full space-y-6 px-4 py-7 sm:px-6" aria-label="Loading skills workspace">
        <div className="h-24 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-28 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-12 animate-pulse rounded-md bg-surface-subtle" />
        <div className="space-y-0 divide-y divide-border-hairline border-y border-border-hairline">
          {[0, 1, 2, 3].map((item) => <div key={item} className="h-24 animate-pulse bg-surface" />)}
        </div>
      </div>
    );
  }

  if (!targetRole || !template) {
    return (
      <div className="w-full px-4 py-7 sm:px-6" data-testid="skills-page">
        <SkillEmptyState variant="no-role" />
      </div>
    );
  }

  return (
    <div className="w-full space-y-7 px-4 py-7 sm:px-6" data-testid="skills-page">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-md border border-border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink-primary"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-sage" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      <SkillHeader
        targetRole={targetRole}
        isFallback={template.isFallback}
        totalSkillsCount={template.skills.length}
      />

      <SkillStats stats={stats} />

      <SkillFilters
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortOption={sortOption}
        onSortChange={setSortOption}
        counts={counts}
      />

      <section aria-label="Competency matrix" data-testid="skill-list">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border-hairline pb-2">
          <div>
            <p className="font-micro text-ink-muted">COMPETENCY MATRIX</p>
            <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">
              {sortedSkills.length} of {derivedSkills.length} competencies
            </h2>
          </div>
          <p className="text-xs text-ink-muted">Current level compared with role benchmark</p>
        </div>

        {derivedSkills.length === 0 ? (
          <SkillEmptyState variant="no-skills" />
        ) : searchQuery.trim() && sortedSkills.length === 0 ? (
          <SkillEmptyState
            variant="no-search-results"
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery("")}
          />
        ) : sortedSkills.length === 0 ? (
          <SkillEmptyState
            variant="no-filter-results"
            activeTab={currentTab}
            hasActiveFilters={Boolean(selectedCategory !== "all" || currentTab !== "all")}
            onResetFilters={() => {
              setSelectedCategory("all");
              setCurrentTab("all");
            }}
          />
        ) : (
          <div className="divide-y divide-border-hairline border-b border-border-hairline">
            {sortedSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                evidenceCount={
                  appState?.evidence
                    ? appState.evidence.filter((e) => e.skillIds.includes(skill.id)).length
                    : 0
                }
                onSelect={handleOpenDrawer}
                onAssess={(selected, event) => {
                  event.stopPropagation();
                  handleOpenDrawer(selected);
                }}
              />
            ))}
          </div>
        )}
      </section>

      <SkillDetailDrawer
        skill={selectedSkill}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSaveAssessment={handleSaveAssessment}
        tasks={appState?.tasks || []}
        evidence={appState?.evidence || []}
      />
    </div>
  );
}
