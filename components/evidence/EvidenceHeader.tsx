"use client";

import React from "react";
import { Plus, ShieldCheck } from "lucide-react";

interface EvidenceHeaderProps {
  totalCount: number;
  skillsWithEvidenceCount: number;
  onAddEvidence: () => void;
}

export function EvidenceHeader({
  totalCount,
  skillsWithEvidenceCount,
  onAddEvidence,
}: EvidenceHeaderProps): React.JSX.Element {
  return (
    <header className="border-b border-border-hairline pb-6" data-testid="evidence-header">
      <div className="flex flex-wrap items-center gap-2">
        <p className="font-micro text-ink-muted">PORTFOLIO & COMPETENCY VALIDATION</p>
        <span aria-hidden="true" className="text-border-hairline">·</span>
        <span className="inline-flex items-center gap-1 rounded bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold text-ink-secondary">
          <ShieldCheck className="h-3 w-3 text-accent-steel" aria-hidden="true" />
          Self-Reported Evidence
        </span>
      </div>

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Evidence library
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            Record the repositories, projects, certifications, and technical documents that demonstrate your practical competency. Linked evidence supports your skill assessments with tangible work.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted">
            <span>Total records: <strong className="font-semibold text-ink-primary tabular-nums">{totalCount}</strong></span>
            <span aria-hidden="true">·</span>
            <span>Supporting <strong className="font-semibold text-ink-secondary tabular-nums">{skillsWithEvidenceCount}</strong> competencies</span>
            <span aria-hidden="true">·</span>
            <span className="text-[11px] text-ink-muted">CareerPilot is local-first; external links are not third-party verified</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onAddEvidence}
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-accent-terracotta px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2 sm:min-h-9 sm:py-2"
          data-testid="add-evidence-button"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add evidence
        </button>
      </div>
    </header>
  );
}
