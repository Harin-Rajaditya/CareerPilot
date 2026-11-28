"use client";

import React, { useState, useEffect, useMemo, useTransition } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  loadState,
  saveEvidenceRecord,
  deleteEvidenceRecord,
} from "@/lib/storage";
import { getSkillTemplate, deriveAllSkills } from "@/lib/skills";
import { calculateEvidenceStatistics } from "@/lib/evidence";
import {
  CareerPilotState,
  DerivedSkill,
  EvidenceRecord,
  StudentSkill,
} from "@/types";
import { EvidenceHeader } from "@/components/evidence/EvidenceHeader";
import { EvidenceStats } from "@/components/evidence/EvidenceStats";
import { EvidenceFilters } from "@/components/evidence/EvidenceFilters";
import { EvidenceCard } from "@/components/evidence/EvidenceCard";
import { EvidenceEmptyState } from "@/components/evidence/EvidenceEmptyState";
import { EvidenceModal } from "@/components/evidence/EvidenceModal";
import { EvidenceDeleteDialog } from "@/components/evidence/EvidenceDeleteDialog";

export default function EvidencePage(): React.JSX.Element {
  const [isMounted, setIsMounted] = useState(false);
  const [appState, setAppState] = useState<CareerPilotState | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedSkillId, setSelectedSkillId] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [evidenceToEdit, setEvidenceToEdit] = useState<EvidenceRecord | null>(null);
  const [evidenceToDelete, setEvidenceToDelete] = useState<EvidenceRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadState();
    setAppState(loaded);

    const params = new URLSearchParams(window.location.search);
    const skillParam = params.get("skill");
    if (skillParam) {
      setSelectedSkillId(skillParam);
    }
    const actionParam = params.get("action");
    if (actionParam === "add") {
      setIsModalOpen(true);
    }

    setIsMounted(true);
  }, []);

  const targetRole =
    appState?.careerGoal?.roleName ||
    appState?.profile?.targetRole ||
    appState?.onboardingProfile?.careerGoal?.targetRole;

  const template = useMemo(
    () => (targetRole ? getSkillTemplate(appState?.careerGoal?.roleId, targetRole) : null),
    [appState?.careerGoal?.roleId, targetRole]
  );

  const derivedSkills: DerivedSkill[] = useMemo(
    () => (template ? deriveAllSkills(template, appState?.skills || []) : []),
    [template, appState?.skills]
  );

  const evidenceList: EvidenceRecord[] = useMemo(() => {
    return Array.isArray(appState?.evidence) ? appState.evidence : [];
  }, [appState?.evidence]);

  const stats = useMemo(
    () => calculateEvidenceStatistics(derivedSkills, evidenceList),
    [derivedSkills, evidenceList]
  );

  const filteredEvidence = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return evidenceList.filter((item) => {
      // 1. Category Filter
      if (selectedType !== "all" && item.type !== selectedType) {
        return false;
      }

      // 2. Skill Filter
      if (selectedSkillId !== "all" && !item.skillIds.includes(selectedSkillId)) {
        return false;
      }

      // 3. Status Filter
      if (selectedStatus !== "all" && item.reviewStatus !== selectedStatus) {
        return false;
      }

      // 4. Search Query
      if (q) {
        const titleMatch = item.title.toLowerCase().includes(q);
        const descMatch = (item.description || "").toLowerCase().includes(q);
        const urlMatch = (item.url || "").toLowerCase().includes(q);
        if (!titleMatch && !descMatch && !urlMatch) return false;
      }

      return true;
    });
  }, [evidenceList, selectedType, selectedSkillId, selectedStatus, searchQuery]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 3500);
  };

  const handleOpenAddModal = () => {
    setEvidenceToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (record: EvidenceRecord) => {
    setEvidenceToEdit(record);
    setIsModalOpen(true);
  };

  const handleSaveEvidence = (
    data: Omit<EvidenceRecord, "id" | "createdAt" | "updatedAt"> & { id?: string }
  ) => {
    const { state, record } = saveEvidenceRecord(data);
    setAppState(state);
    showToast(data.id ? "Evidence record updated" : "Evidence record created");
  };

  const handleConfirmDelete = () => {
    if (!evidenceToDelete) return;
    const { state } = deleteEvidenceRecord(evidenceToDelete.id);
    setAppState(state);
    setEvidenceToDelete(null);
    showToast("Evidence record deleted");
  };

  if (!isMounted) {
    return (
      <div className="w-full space-y-6 px-4 py-7 sm:px-6" aria-label="Loading evidence workspace">
        <div className="h-24 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-28 animate-pulse rounded-md bg-surface-subtle" />
        <div className="h-12 animate-pulse rounded-md bg-surface-subtle" />
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-lg bg-surface" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-7 px-4 py-7 sm:px-6" data-testid="evidence-page">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-md border border-border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink-primary shadow-lg animate-in fade-in slide-in-from-bottom-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-sage" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <EvidenceHeader
        totalCount={evidenceList.length}
        skillsWithEvidenceCount={stats.skillsWithEvidenceCount}
        onAddEvidence={handleOpenAddModal}
      />

      {/* Evidence and Skill Coverage Diagnostics */}
      <EvidenceStats stats={stats} totalSkills={derivedSkills.length} />

      {/* Search and Filters */}
      <EvidenceFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedSkillId={selectedSkillId}
        onSkillChange={setSelectedSkillId}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        skills={derivedSkills}
        countsByType={stats.byType}
        totalCount={evidenceList.length}
      />

      {/* Evidence Cards List or Empty States */}
      {evidenceList.length === 0 ? (
        <EvidenceEmptyState
          variant="no-evidence"
          onAddEvidence={handleOpenAddModal}
        />
      ) : filteredEvidence.length === 0 ? (
        <EvidenceEmptyState
          variant="no-filter-results"
          onResetFilters={() => {
            setSearchQuery("");
            setSelectedType("all");
            setSelectedSkillId("all");
            setSelectedStatus("all");
          }}
        />
      ) : (
        <section aria-label="Evidence records" className="space-y-3">
          {filteredEvidence.map((evidence) => (
            <EvidenceCard
              key={evidence.id}
              evidence={evidence}
              skills={derivedSkills}
              onEdit={handleOpenEditModal}
              onDelete={setEvidenceToDelete}
            />
          ))}
        </section>
      )}

      {/* Add / Edit Evidence Modal */}
      <EvidenceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvidence}
        evidenceToEdit={evidenceToEdit}
        skills={derivedSkills}
        defaultSkillId={selectedSkillId !== "all" ? selectedSkillId : undefined}
      />

      {/* Delete Confirmation Dialog */}
      <EvidenceDeleteDialog
        isOpen={Boolean(evidenceToDelete)}
        onClose={() => setEvidenceToDelete(null)}
        onConfirm={handleConfirmDelete}
        evidence={evidenceToDelete}
        skills={derivedSkills}
      />
    </div>
  );
}
