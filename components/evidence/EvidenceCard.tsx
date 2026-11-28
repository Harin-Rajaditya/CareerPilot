"use client";

import React from "react";
import {
  ExternalLink,
  Edit2,
  Trash2,
  FolderGit2,
  Award,
  FileCode2,
  BookOpen,
  Calendar,
  CheckCircle2,
  Tag,
  ShieldCheck,
  Globe,
} from "lucide-react";
import { EvidenceRecord, DerivedSkill } from "@/types";
import { EVIDENCE_TYPE_CONFIG } from "@/lib/evidence";

interface EvidenceCardProps {
  evidence: EvidenceRecord;
  skills: DerivedSkill[];
  onEdit: (evidence: EvidenceRecord) => void;
  onDelete: (evidence: EvidenceRecord) => void;
}

export function EvidenceCard({
  evidence,
  skills,
  onEdit,
  onDelete,
}: EvidenceCardProps): React.JSX.Element {
  const config = EVIDENCE_TYPE_CONFIG[evidence.type] || EVIDENCE_TYPE_CONFIG.other;

  // Find linked skill entities
  const linkedSkills = skills.filter((s) => evidence.skillIds.includes(s.id));

  // Determine icon
  const CategoryIcon =
    evidence.type === "github_repo"
      ? FolderGit2
      : evidence.type === "project"
      ? FileCode2
      : evidence.type === "certificate"
      ? Award
      : BookOpen;

  // Safe domain display
  let domainDisplay = "";
  if (evidence.url) {
    try {
      const parsed = new URL(evidence.url);
      domainDisplay = parsed.hostname.replace(/^www\./, "");
    } catch {
      domainDisplay = "external link";
    }
  }

  return (
    <article
      data-testid={"evidence-card-" + evidence.id}
      className="group rounded-lg border border-border-hairline bg-surface p-4 transition-all hover:border-accent-steel/50 sm:p-5"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        {/* Left: Category badge & Title */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={
                "inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-semibold " +
                config.badgeTone
              }
            >
              <CategoryIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
              {config.label}
            </span>

            {evidence.reviewStatus === "reviewed_by_student" ? (
              <span className="inline-flex items-center gap-1 rounded bg-accent-sage-subtle px-2 py-0.5 text-[10px] font-semibold text-accent-sage">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Reviewed by student
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded bg-surface-subtle px-2 py-0.5 text-[10px] font-medium text-ink-muted">
                Self-assessed
              </span>
            )}

            {evidence.date && (
              <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {evidence.date}
              </span>
            )}
          </div>

          <h3 className="mt-2 font-display text-base font-bold tracking-[-0.015em] text-ink-primary sm:text-lg">
            {evidence.title}
          </h3>

          {evidence.description && (
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary whitespace-pre-line">
              {evidence.description}
            </p>
          )}

          {/* External Safe Reference URL */}
          {evidence.url && (
            <div className="mt-2.5 flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 shrink-0 text-accent-steel" aria-hidden="true" />
              <a
                href={evidence.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent-steel underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-steel"
              >
                <span>{domainDisplay}</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
              <span className="text-[10px] text-ink-muted">(Self-provided reference)</span>
            </div>
          )}

          {/* Linked competencies */}
          <div className="mt-3.5 border-t border-border-hairline/80 pt-3">
            <p className="font-micro text-ink-muted">LINKED COMPETENCIES ({linkedSkills.length})</p>
            {linkedSkills.length > 0 ? (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {linkedSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-1 rounded border border-border-hairline bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                  >
                    <Tag className="h-2.5 w-2.5 text-ink-muted" aria-hidden="true" />
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-ink-muted">· L{skill.currentLevel}</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-[11px] italic text-ink-muted">
                No specific competencies linked yet. Edit to connect this evidence to your skills.
              </p>
            )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-start">
          <button
            type="button"
            onClick={() => onEdit(evidence)}
            className="inline-flex h-9 items-center gap-1 rounded-md border border-border-hairline px-2.5 text-xs font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            aria-label={"Edit evidence " + evidence.title}
          >
            <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(evidence)}
            className="inline-flex h-9 items-center gap-1 rounded-md border border-border-hairline px-2.5 text-xs font-semibold text-accent-terracotta hover:bg-surface-subtle hover:text-accent-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-terracotta"
            aria-label={"Delete evidence " + evidence.title}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
