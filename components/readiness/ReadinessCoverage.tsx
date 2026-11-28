import React from "react";
import Link from "next/link";
import { ShieldCheck, AlertCircle, Info, CheckCircle2, XCircle, ArrowRight, FolderGit2 } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ReadinessDimensionKey, ReadinessDimensionScore } from "@/types";

interface ReadinessCoverageProps {
  coverage: number;
  isProvisional: boolean;
  skillAssessmentCoverage: number;
  dimensions: Record<ReadinessDimensionKey, ReadinessDimensionScore>;
  evidenceCount?: number;
  skillsWithEvidenceCount?: number;
  totalSkillsCount?: number;
}

const DIMENSION_LIST: { key: ReadinessDimensionKey; name: string }[] = [
  { key: "skills", name: "Technical skills" },
  { key: "roadmap", name: "Roadmap progress" },
  { key: "preparation", name: "Preparation tasks" },
  { key: "interview", name: "Interview & placement" },
  { key: "consistency", name: "Consistency history" },
];

export function ReadinessCoverage({
  coverage,
  isProvisional,
  skillAssessmentCoverage,
  dimensions,
  evidenceCount = 0,
  skillsWithEvidenceCount = 0,
  totalSkillsCount = 0,
}: ReadinessCoverageProps): React.JSX.Element {
  const skillsWithoutEvidence = Math.max(0, totalSkillsCount - skillsWithEvidenceCount);
  return (
    <section
      data-testid="readiness-coverage-card"
      className="space-y-5 border-y border-border-hairline bg-surface px-6 py-6 sm:px-8 sm:py-7"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div>
          <p className="font-micro text-ink-muted">EVIDENCE QUALITY</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">Data coverage & reliability</h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-secondary">
            A numeric readiness score requires at least 60% active dimension coverage. Assessments below full coverage are explicitly marked provisional.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {coverage === 100 ? (
              <span className="inline-flex items-center gap-1.5 text-accent-sage" data-testid="coverage-complete">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                All dimensions available
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-ink-secondary" data-testid="coverage-provisional">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {isProvisional ? "Provisional assessment" : "Coverage below scoring threshold"}
              </span>
            )}
          </div>
        </div>
        <div className="sm:text-right">
          <p className="font-display text-3xl font-semibold tabular-nums tracking-[-0.035em] text-ink-primary">{coverage}%</p>
          <p className="text-[11px] text-ink-muted">Active dimension coverage</p>
        </div>
      </div>

      <ProgressBar
        value={coverage}
        size="md"
        color={coverage === 100 ? "success" : coverage >= 60 ? "warning" : "error"}
      />

      <div className="divide-y divide-border-hairline border-y border-border-hairline">
        {DIMENSION_LIST.map((item) => {
          const dimension = dimensions[item.key];
          const available = dimension.isAvailable;
          return (
            <div
              key={item.key}
              data-testid={"coverage-dimension-" + item.key}
              className="flex flex-wrap items-center justify-between gap-2 py-3 px-1 sm:px-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {available ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-sage" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-primary">{item.name}</p>
                  <p className="text-[11px] text-ink-muted">{dimension.maxPoints} points · {available ? "Evidence available" : "No activity evidence"}</p>
                </div>
              </div>
              <span className={"text-xs font-semibold " + (available ? "text-accent-sage" : "text-ink-muted")}>
                {available ? "Included" : "Excluded"}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 border-l-2 border-accent-steel bg-accent-steel-subtle/50 px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-steel" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-ink-secondary">
            Technical skill record coverage: <strong className="font-semibold text-ink-primary tabular-nums">{Math.round(skillAssessmentCoverage)}%</strong> of technical competencies have a stored timestamp. Basic (L2) starting records can be initialized automatically; a timestamp alone does not confirm an explicit self-assessment.
          </p>
        </div>
        <p className="shrink-0 text-[11px] text-ink-muted sm:text-right">Review each recorded level</p>
      </div>

      {/* Portfolio Evidence Grounding Diagnostic */}
      <div className="border-t border-border-hairline pt-4" data-testid="readiness-evidence-diagnostic">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-micro text-ink-muted">PORTFOLIO EVIDENCE GROUNDING</p>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Supporting projects, repositories and credentials linked to your technical competencies.
            </p>
          </div>
          <Link
            href="/evidence"
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-accent-steel hover:underline"
          >
            <span>Open Evidence Library</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-md border border-border-hairline bg-surface-subtle/50 p-2.5">
            <p className="font-micro text-ink-muted">ASSESSED SKILLS</p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-ink-primary">
              {totalSkillsCount}
            </p>
          </div>
          <div className="rounded-md border border-border-hairline bg-surface-subtle/50 p-2.5">
            <p className="font-micro text-ink-muted">WITH EVIDENCE</p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-accent-sage">
              {skillsWithEvidenceCount}
            </p>
          </div>
          <div className="rounded-md border border-border-hairline bg-surface-subtle/50 p-2.5">
            <p className="font-micro text-ink-muted">WITHOUT EVIDENCE</p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-ink-secondary">
              {skillsWithoutEvidence}
            </p>
          </div>
          <div className="rounded-md border border-border-hairline bg-surface-subtle/50 p-2.5">
            <p className="font-micro text-ink-muted">TOTAL EVIDENCE</p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-accent-steel">
              {evidenceCount}
            </p>
          </div>
        </div>

        <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
          Self-reported evidence diagnostic. Enhances interview transparency but does not modify algorithmic readiness scores or gate status.
        </p>
      </div>
    </section>
  );
}
