"use client";

import React from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { EvidenceRecord, DerivedSkill } from "@/types";

interface EvidenceDeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  evidence: EvidenceRecord | null;
  skills: DerivedSkill[];
}

export function EvidenceDeleteDialog({
  isOpen,
  onClose,
  onConfirm,
  evidence,
  skills,
}: EvidenceDeleteDialogProps): React.JSX.Element | null {
  React.useEffect(() => {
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

  if (!isOpen || !evidence) return null;

  const linkedSkillNames = skills
    .filter((s) => evidence.skillIds.includes(s.id))
    .map((s) => s.name);

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink-primary/40 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog container */}
      <div className="relative z-10 w-full max-w-md rounded-xl border border-border-hairline bg-surface p-5 shadow-xl animate-in zoom-in-95 duration-150 sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-terracotta/10 text-accent-terracotta">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 id="delete-dialog-title" className="font-display text-base font-bold text-ink-primary">
              Delete Evidence Record?
            </h3>
            <p id="delete-dialog-desc" className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Are you sure you want to delete <strong className="text-ink-primary font-semibold">&ldquo;{evidence.title}&rdquo;</strong>?
            </p>

            {linkedSkillNames.length > 0 && (
              <div className="mt-3 rounded-md bg-surface-subtle p-2.5 text-xs">
                <p className="font-semibold text-ink-primary">
                  The following {linkedSkillNames.length} competencies will lose this reference:
                </p>
                <p className="mt-1 text-ink-muted leading-normal">
                  {linkedSkillNames.join(", ")}
                </p>
              </div>
            )}

            <p className="mt-2 text-[11px] text-ink-muted">
              Note: Your skill proficiency assessments, scores, and readiness calculations will remain completely intact.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-border-hairline pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center justify-center rounded-md border border-border-hairline px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-9"
            data-testid="cancel-delete-button"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-accent-terracotta px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-9"
            data-testid="confirm-delete-button"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete record
          </button>
        </div>
      </div>
    </div>
  );
}
