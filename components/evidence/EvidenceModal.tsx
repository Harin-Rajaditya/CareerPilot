"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, AlertCircle, Link as LinkIcon, Check, ShieldCheck } from "lucide-react";
import { EvidenceRecord, EvidenceType, EvidenceReviewStatus, DerivedSkill } from "@/types";
import { EVIDENCE_TYPE_CONFIG, validateEvidenceForm } from "@/lib/evidence";

interface EvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (recordData: Omit<EvidenceRecord, "id" | "createdAt" | "updatedAt"> & { id?: string }) => void;
  evidenceToEdit: EvidenceRecord | null;
  skills: DerivedSkill[];
  defaultSkillId?: string;
}

export function EvidenceModal({
  isOpen,
  onClose,
  onSave,
  evidenceToEdit,
  skills,
  defaultSkillId,
}: EvidenceModalProps): React.JSX.Element | null {
  const dialogRef = useRef<HTMLDivElement>(null);

  const [title, setTitle] = useState("");
  const [type, setType] = useState<EvidenceType>("github_repo");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [date, setDate] = useState("");
  const [skillIds, setSkillIds] = useState<string[]>([]);
  const [reviewStatus, setReviewStatus] = useState<EvidenceReviewStatus>("self_assessed");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (evidenceToEdit) {
      setTitle(evidenceToEdit.title);
      setType(evidenceToEdit.type);
      setDescription(evidenceToEdit.description || "");
      setUrl(evidenceToEdit.url || "");
      setDate(evidenceToEdit.date || "");
      setSkillIds(evidenceToEdit.skillIds || []);
      setReviewStatus(evidenceToEdit.reviewStatus || "self_assessed");
    } else {
      setTitle("");
      setType("github_repo");
      setDescription("");
      setUrl("");
      setDate(new Date().toISOString().split("T")[0]);
      setSkillIds(defaultSkillId ? [defaultSkillId] : []);
      setReviewStatus("self_assessed");
    }
    setErrors({});
    setTouched({});
  }, [evidenceToEdit, defaultSkillId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSkillToggle = (skillId: string) => {
    setSkillIds((prev) =>
      prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateEvidenceForm({
      title,
      type,
      url,
      date,
      skillIds,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      setTouched({ title: true, type: true, url: true, date: true });
      return;
    }

    onSave({
      ...(evidenceToEdit?.id ? { id: evidenceToEdit.id } : {}),
      title: title.trim(),
      type,
      description: description.trim(),
      url: url.trim() || undefined,
      date: date.trim() || undefined,
      skillIds,
      reviewStatus,
    });

    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="evidence-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink-primary/40 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        ref={dialogRef}
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col rounded-xl border border-border-hairline bg-surface shadow-xl animate-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-hairline px-5 py-4 sm:px-6">
          <div>
            <h2 id="evidence-modal-title" className="font-display text-lg font-bold text-ink-primary sm:text-xl">
              {evidenceToEdit ? "Edit Evidence Record" : "Add Supporting Evidence"}
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Record a tangible repository, project, or credential supporting your skill matrix.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 sm:p-6">
          {/* Title */}
          <div>
            <label htmlFor="evidence-title-input" className="block text-xs font-semibold text-ink-primary">
              Evidence title <span className="text-accent-terracotta">*</span>
            </label>
            <input
              id="evidence-title-input"
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: "" }));
              }}
              placeholder="e.g. Distributed Rate Limiter in Go"
              className="mt-1 h-10 w-full rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-primary placeholder:text-ink-muted focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
            />
            {errors.title && (
              <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-accent-terracotta">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="evidence-type-select" className="block text-xs font-semibold text-ink-primary">
              Category <span className="text-accent-terracotta">*</span>
            </label>
            <select
              id="evidence-type-select"
              value={type}
              onChange={(e) => setType(e.target.value as EvidenceType)}
              className="mt-1 h-10 w-full rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-primary focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
            >
              {Object.entries(EVIDENCE_TYPE_CONFIG).map(([key, cfg]) => (
                <option key={key} value={key}>
                  {cfg.label} — {cfg.description}
                </option>
              ))}
            </select>
          </div>

          {/* External Reference URL */}
          <div>
            <label htmlFor="evidence-url-input" className="block text-xs font-semibold text-ink-primary">
              External reference link <span className="text-ink-muted font-normal">(optional)</span>
            </label>
            <div className="relative mt-1">
              <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
              <input
                id="evidence-url-input"
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (errors.url) setErrors((prev) => ({ ...prev, url: "" }));
                }}
                placeholder={EVIDENCE_TYPE_CONFIG[type]?.placeholderUrl || "https://..."}
                className="h-10 w-full rounded-md border border-border-hairline bg-surface pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-muted focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
              />
            </div>
            {errors.url ? (
              <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-accent-terracotta">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                {errors.url}
              </p>
            ) : (
              <p className="mt-1 text-[11px] text-ink-muted">
                Safe HTTP or HTTPS link to code repository, demo, or certificate document.
              </p>
            )}
          </div>

          {/* Completion Date */}
          <div>
            <label htmlFor="evidence-date-input" className="block text-xs font-semibold text-ink-primary">
              Completion or issue date <span className="text-ink-muted font-normal">(optional)</span>
            </label>
            <input
              id="evidence-date-input"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-primary focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
            />
          </div>

          {/* Description & Notes */}
          <div>
            <label htmlFor="evidence-description-input" className="block text-xs font-semibold text-ink-primary">
              Description or technical notes <span className="text-ink-muted font-normal">(optional)</span>
            </label>
            <textarea
              id="evidence-description-input"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail what technologies were used, what challenges you solved, and how this work proves your level of competence..."
              className="mt-1 w-full rounded-md border border-border-hairline bg-surface p-3 text-xs text-ink-primary placeholder:text-ink-muted focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
            />
          </div>

          {/* Student Review Status */}
          <div className="rounded-md border border-border-hairline bg-surface-subtle/50 p-3">
            <label htmlFor="evidence-review-status-select" className="block text-xs font-semibold text-ink-primary">
              Student review status
            </label>
            <p className="mt-0.5 text-[11px] text-ink-muted">
              Indicate whether you have reviewed this artifact thoroughly against your target role benchmark.
            </p>
            <select
              id="evidence-review-status-select"
              value={reviewStatus}
              onChange={(e) => setReviewStatus(e.target.value as EvidenceReviewStatus)}
              className="mt-2 h-9 w-full rounded-md border border-border-hairline bg-surface px-3 text-xs text-ink-primary focus-visible:border-accent-steel focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
            >
              <option value="self_assessed">Self-assessed (Default self-reported artifact)</option>
              <option value="reviewed_by_student">Reviewed by student (Personally verified alignment)</option>
            </select>
          </div>

          {/* Linked Skills Multi-Select */}
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-ink-primary">
                Link to target role competencies ({skillIds.length} selected)
              </label>
              {skills.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setSkillIds(skillIds.length === skills.length ? [] : skills.map((s) => s.id))
                  }
                  className="text-[11px] font-semibold text-accent-steel hover:underline"
                >
                  {skillIds.length === skills.length ? "Deselect all" : "Select all"}
                </button>
              )}
            </div>
            <p className="mt-0.5 text-[11px] text-ink-muted">
              Select which competencies this project or credential demonstrates.
            </p>

            <div className="mt-2 max-h-40 overflow-y-auto rounded-md border border-border-hairline bg-surface p-2 divide-y divide-border-hairline/60">
              {skills.length > 0 ? (
                skills.map((skill) => {
                  const selected = skillIds.includes(skill.id);
                  return (
                    <label
                      key={skill.id}
                      className="flex cursor-pointer items-center justify-between py-1.5 px-2 hover:bg-surface-subtle rounded transition-colors text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => handleSkillToggle(skill.id)}
                          className="h-3.5 w-3.5 rounded border-border-hairline text-accent-steel focus:ring-accent-steel"
                        />
                        <span className="font-medium text-ink-primary truncate">{skill.name}</span>
                      </div>
                      <span className="text-[10px] text-ink-muted shrink-0 ml-2">
                        {skill.category}
                      </span>
                    </label>
                  );
                })
              ) : (
                <p className="py-2 text-center text-xs text-ink-muted">
                  No competencies found. Configure your target role in Profile or Skills first.
                </p>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-border-hairline">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-border-hairline px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-9"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-10 items-center justify-center rounded-md bg-accent-steel px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-steel/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2 sm:min-h-9"
              data-testid="save-evidence-submit"
            >
              {evidenceToEdit ? "Save changes" : "Create record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
