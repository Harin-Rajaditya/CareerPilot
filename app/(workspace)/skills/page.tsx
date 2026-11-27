"use client";

import React, { useState, useEffect, useMemo } from "react";
import { CheckCircle2, Sparkles, BookOpen } from "lucide-react";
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

  // Filter & Search states
  const [currentTab, setCurrentTab] = useState<SkillFilterTab>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortOption, setSortOption] = useState<SkillSortOption>("gap-highest");

  // Interaction states
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" } | null>(null);

  useEffect(() => {
    const loaded = loadState();

    // Determine role & template
    const studentProfile = loaded?.profile;
    const careerGoal = loaded?.careerGoal;
    const onboardingProfile = loaded?.onboardingProfile;

    const targetRole =
      careerGoal?.roleName ||
      studentProfile?.targetRole ||
      onboardingProfile?.careerGoal?.targetRole ||
      "Software Development Engineer (SDE)";

    const template = getSkillTemplate(careerGoal?.roleId, targetRole);

    // Check if initialization is required (e.g. first visit or missing skills)
    const rawSkills = loaded.skills || [];
    const studentSkills = rawSkills.filter((s): s is StudentSkill => "skillId" in s);
    const existingIds = new Set(studentSkills.map((s) => s.skillId));
    const hasMissingSkills = template.skills.some((skill) => !existingIds.has(skill.id));

    if (hasMissingSkills) {
      const initialized = initializeStudentSkills(template, rawSkills, onboardingProfile);
      const synced = syncStudentSkills(initialized);
      setAppState(synced);
    } else {
      setAppState(loaded);
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const skillParam = params.get("skill");
      if (skillParam) {
        setSelectedSkillId(skillParam);
        setIsDrawerOpen(true);
      }
    }

    setIsMounted(true);
  }, []);

  const showToast = (message: string, type: "success" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Derive target role and template
  const studentProfile = appState?.profile;
  const careerGoal = appState?.careerGoal;
  const onboardingProfile = appState?.onboardingProfile;

  const targetRole =
    careerGoal?.roleName ||
    studentProfile?.targetRole ||
    onboardingProfile?.careerGoal?.targetRole ||
    "Software Development Engineer (SDE)";

  const template = useMemo(() => {
    return getSkillTemplate(careerGoal?.roleId, targetRole);
  }, [careerGoal?.roleId, targetRole]);

  // Derive all active skills combining static template with dynamic student proficiency
  const derivedSkills = useMemo(() => {
    return deriveAllSkills(template, appState?.skills || []);
  }, [template, appState?.skills]);

  // Selected skill for detail drawer
  const selectedSkill = useMemo(() => {
    if (!selectedSkillId) return null;
    return derivedSkills.find((s) => s.id === selectedSkillId) || null;
  }, [selectedSkillId, derivedSkills]);

  // Derived statistics
  const stats = useMemo(() => {
    return calculateSkillStatistics(derivedSkills);
  }, [derivedSkills]);

  // Tab counts
  const counts = useMemo(() => {
    return {
      all: derivedSkills.length,
      strong: derivedSkills.filter((s) => s.status === "strong").length,
      on_track: derivedSkills.filter((s) => s.status === "on_track").length,
      needs_improvement: derivedSkills.filter((s) => s.status === "needs_improvement").length,
      critical_gap: derivedSkills.filter((s) => s.status === "critical_gap").length,
    };
  }, [derivedSkills]);

  // Filtered & sorted skills
  const filteredSkills = useMemo(() => {
    return filterSkills(derivedSkills, {
      tab: currentTab,
      category: selectedCategory,
      searchQuery,
    });
  }, [derivedSkills, currentTab, selectedCategory, searchQuery]);

  const sortedSkills = useMemo(() => {
    return sortSkills(filteredSkills, sortOption);
  }, [filteredSkills, sortOption]);

  // Handlers
  const handleOpenDrawer = (skill: DerivedSkill) => {
    setSelectedSkillId(skill.id);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleSaveAssessment = (skillId: string, newLevel: SkillLevel, notes?: string) => {
    const target = derivedSkills.find((s) => s.id === skillId);
    const skillName = target ? target.name : "Skill";
    const updatedState = updateSkillLevel(skillId, newLevel, skillName, notes);
    setAppState(updatedState);
    showToast(
      `Assessed ${skillName}: Level ${newLevel} (${getSkillLevelName(newLevel)}).`,
      "success"
    );
  };

  if (!isMounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-1/3 bg-surface-secondary rounded-lg" />
          <div className="h-32 w-full bg-surface-secondary rounded-xl" />
          <div className="h-12 w-full bg-surface-secondary rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="h-44 bg-surface-secondary rounded-xl" />
            <div className="h-44 bg-surface-secondary rounded-xl" />
            <div className="h-44 bg-surface-secondary rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm font-medium text-surface shadow-lg transition-all animate-in fade-in slide-in-from-bottom-4"
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          ) : (
            <Sparkles className="h-4 w-4 text-brand-purple-light shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <SkillHeader
          targetRole={targetRole}
          isFallback={template.isFallback}
          totalSkillsCount={template.skills.length}
        />

        {/* Overview Statistics */}
        <SkillStats stats={stats} />

        {/* Filters and Controls */}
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

        {/* Skills Grid */}
        <div>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedSkills.map((skill) => (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  onSelect={handleOpenDrawer}
                  onAssess={(s, e) => {
                    e.stopPropagation();
                    handleOpenDrawer(s);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Skill Detail Drawer */}
      <SkillDetailDrawer
        skill={selectedSkill}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        onSaveAssessment={handleSaveAssessment}
        tasks={appState?.tasks || []}
      />
    </div>
  );
}
