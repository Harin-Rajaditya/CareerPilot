import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Compass,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Clock,
  Save,
  Check,
  BookOpen,
  ArrowRight,
  CheckSquare,
} from "lucide-react";
import { DerivedSkill, SkillLevel, PreparationTask, EvidenceRecord } from "@/types";
import { SkillStatusBadge } from "./SkillStatusBadge";
import { EVIDENCE_TYPE_CONFIG } from "@/lib/evidence";
import {
  SKILL_LEVELS,
  SKILL_LEVEL_NAMES,
  SKILL_LEVEL_DESCRIPTIONS,
  getSkillLevelName,
  getRelatedRoadmapNodes,
} from "@/lib/skills";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { FolderGit2, Plus, ExternalLink, ShieldCheck } from "lucide-react";

interface SkillDetailDrawerProps {
  skill: DerivedSkill | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveAssessment: (skillId: string, newLevel: SkillLevel, notes?: string) => void;
  tasks?: PreparationTask[];
  evidence?: EvidenceRecord[];
}

export function SkillDetailDrawer({
  skill,
  isOpen,
  onClose,
  onSaveAssessment,
  tasks = [],
  evidence = [],
}: SkillDetailDrawerProps): React.JSX.Element | null {
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel>(2);
  const [notes, setNotes] = useState<string>("");
  const [isSavedFeedback, setIsSavedFeedback] = useState<boolean>(false);

  useEffect(() => {
    if (skill) {
      setSelectedLevel(skill.currentLevel);
      setNotes(skill.notes || "");
      setIsSavedFeedback(false);
    }
  }, [skill]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !skill) return null;

  const currentLabel = getSkillLevelName(skill.currentLevel);
  const requiredLabel = getSkillLevelName(skill.requiredLevel);
  const relatedNodes = getRelatedRoadmapNodes(skill.roadmapNodeIds);
  const linkedEvidence = evidence.filter((e) => e.skillIds.includes(skill.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAssessment(skill.id, selectedLevel, notes.trim() || undefined);
    setIsSavedFeedback(true);
    setTimeout(() => {
      setIsSavedFeedback(false);
    }, 2000);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Drawer (Desktop right, Mobile bottom/full-screen) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-drawer-title"
        data-testid="skill-drawer"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-border-hairline bg-surface shadow-lg animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-hairline p-5 sm:p-6 bg-surface">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {skill.category}
              </span>
              <span className="text-border">•</span>
              <SkillStatusBadge status={skill.status} />
            </div>
            <h2
              id="skill-drawer-title"
              className="mt-1.5 text-lg sm:text-xl font-bold text-ink-primary leading-snug"
            >
              {skill.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border-hairline text-ink-muted hover:bg-surface-subtle hover:text-ink-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
              Competency Scope
            </h4>
            <p className="text-sm text-ink-secondary leading-relaxed rounded-md border border-border-hairline bg-surface-subtle/40 p-3.5">
              {skill.description}
            </p>
          </div>

          {/* Level & Gap Benchmark Comparison */}
          <div className="rounded-md border border-border-hairline bg-surface-subtle p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div>
                <span className="text-ink-muted">Current Proficiency:</span>{" "}
                <strong className="text-ink-primary font-bold">
                  Level {skill.currentLevel} ({currentLabel})
                </strong>
              </div>
              <div>
                <span className="text-ink-muted">Required Benchmark:</span>{" "}
                <strong className="text-ink-secondary font-bold">
                  Level {skill.requiredLevel} ({requiredLabel})
                </strong>
              </div>
            </div>

            <ProgressBar
              value={skill.percentage}
              size="md"
              color={
                skill.status === "strong"
                  ? "success"
                  : skill.status === "critical_gap"
                  ? "error"
                  : skill.status === "needs_improvement"
                  ? "warning"
                  : "accent"
              }
            />

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-ink-muted">
                Gap Difference:{" "}
                {skill.gap > 0 ? (
                  <strong className="text-accent-terracotta font-bold">
                    {skill.gap} {skill.gap === 1 ? "level gap" : "levels gap"}
                  </strong>
                ) : (
                  <strong className="text-accent-sage font-bold">
                    Benchmark satisfied
                  </strong>
                )}
              </span>

              {skill.lastAssessedAt && (
                <span className="flex items-center gap-1 text-[11px] text-ink-muted">
                  <Clock className="h-3 w-3" />
                  <span>
                    Record timestamp:{" "}
                    {new Date(skill.lastAssessedAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </span>
              )}
            </div>
          </div>

          {/* Assessment Form */}
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Update Self-Assessed Proficiency
                </label>
                <span className="text-xs font-semibold text-accent-steel">
                  Level {selectedLevel}: {SKILL_LEVEL_NAMES[selectedLevel]}
                </span>
              </div>

              {/* 5-Level Radio Cards */}
              <div className="space-y-2">
                {SKILL_LEVELS.map((lvl) => {
                  const isSelected = selectedLevel === lvl;
                  const isBenchmark = skill.requiredLevel === lvl;

                  return (
                    <label
                      key={lvl}
                      className={`flex items-start gap-3 rounded-md border p-3 cursor-pointer transition-all ${
                        isSelected
                          ? "border-ink-primary bg-accent-steel-subtle"
                          : "border-border-hairline bg-surface hover:border-ink-muted"
                      }`}
                    >
                      <input
                        type="radio"
                        name="skill-level"
                        value={lvl}
                        data-testid={`level-radio-${lvl}`}
                        checked={isSelected}
                        onChange={() => setSelectedLevel(lvl)}
                        className="mt-0.5 text-accent-steel focus:ring-ink-primary"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-ink-primary">
                            Level {lvl} — {SKILL_LEVEL_NAMES[lvl]}
                          </span>
                          {isBenchmark && (
                            <span className="rounded bg-accent-steel/10 px-1.5 py-0.5 text-[10px] font-semibold text-accent-steel">
                              Role Target
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-ink-secondary leading-normal">
                          {SKILL_LEVEL_DESCRIPTIONS[lvl]}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Notes Input */}
            <div>
              <label
                htmlFor="skill-notes"
                className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5"
              >
                Self-Assessment Notes & Context{" "}
                <span className="text-ink-muted font-normal lowercase">(optional)</span>
              </label>
              <textarea
                id="skill-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Practiced two-pointers on LeetCode; still need to review sliding window..."
                className="w-full rounded-md border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary placeholder:text-ink-muted focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-ink-primary resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                id="save-assessment-btn"
                data-testid="save-assessment-btn"
                className="w-full inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent-terracotta px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
              >
                {isSavedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Assessment Saved!</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Assessment</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Supporting Evidence (SKILLS -> EVIDENCE) */}
          <div className="rounded-lg border border-border-hairline bg-surface p-4 space-y-3" data-testid="skill-evidence-section">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                <FolderGit2 className="h-3.5 w-3.5 text-accent-steel" aria-hidden="true" />
                Supporting Evidence ({linkedEvidence.length})
              </h4>
              <Link
                href={`/evidence?skill=${skill.id}&action=add`}
                className="text-[11px] font-semibold text-accent-steel hover:underline inline-flex items-center gap-1"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                <span>Add Evidence</span>
              </Link>
            </div>

            {linkedEvidence.length > 0 ? (
              <div className="space-y-2">
                {linkedEvidence.map((ev) => {
                  const cfg = EVIDENCE_TYPE_CONFIG[ev.type] || EVIDENCE_TYPE_CONFIG.other;
                  return (
                    <div
                      key={ev.id}
                      className="rounded-md border border-border-hairline bg-surface-subtle/50 p-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={"inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold " + cfg.badgeTone}>
                          {cfg.label}
                        </span>
                        {ev.reviewStatus === "reviewed_by_student" ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-accent-sage">
                            <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                            Reviewed
                          </span>
                        ) : (
                          <span className="text-[10px] text-ink-muted">Self-assessed</span>
                        )}
                      </div>
                      <p className="font-semibold text-ink-primary">{ev.title}</p>
                      {ev.url && (
                        <a
                          href={ev.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-steel hover:underline"
                        >
                          <span>View reference link</span>
                          <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-border-hairline p-3 text-center text-xs text-ink-muted">
                <p>No supporting evidence records linked yet.</p>
                <Link
                  href={`/evidence?skill=${skill.id}&action=add`}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent-steel hover:underline"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>Link a project, repo or certificate</span>
                </Link>
              </div>
            )}
          </div>

          {/* Related Roadmap Topics (SKILLS -> ROADMAP) */}
          {relatedNodes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-accent-steel" />
                  Related Career Roadmap Milestones ({relatedNodes.length})
                </h4>
                <Link
                  href="/roadmap"
                  className="text-[11px] font-semibold text-accent-steel hover:underline flex items-center gap-1"
                >
                  <span>Open Roadmap</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="space-y-2">
                {relatedNodes.map((node) => {
                  const nodeTasks = tasks.filter((t) => t.roadmapNodeId === node.id);

                  return (
                    <div
                      key={node.id}
                      className="rounded-md border border-border-hairline bg-surface p-3.5 text-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <BookOpen className="h-4 w-4 text-accent-steel shrink-0 mt-0.5" />
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                              Stage 0{node.stageNumber}: {node.stageTitle}
                            </div>
                            <div className="font-bold text-ink-primary mt-0.5">
                              {node.title}
                            </div>
                          </div>
                        </div>

                        <Link
                          href={`/roadmap?node=${node.id}`}
                          className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-steel hover:underline"
                        >
                          <span>Explore Topic</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>

                      {/* Associated tasks for this node (SKILLS -> TASKS) */}
                      {nodeTasks.length > 0 && (
                        <div className="pt-2 border-t border-border-hairline/60">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-1.5 flex items-center gap-1">
                            <CheckSquare className="h-3 w-3 text-accent-steel" />
                            Connected Tasks ({nodeTasks.length})
                          </div>
                          <div className="space-y-1">
                            {nodeTasks.map((t) => (
                              <Link
                                key={t.id}
                                href={`/tasks?taskId=${t.id}`}
                                className="flex items-center justify-between p-1.5 rounded-lg bg-surface-subtle/70 hover:bg-surface-subtle text-[11px] text-ink-primary"
                              >
                                <span className={t.status === "completed" ? "line-through text-ink-muted" : "font-medium"}>
                                  {t.title}
                                </span>
                                <span className="text-[10px] uppercase font-bold text-ink-muted">
                                  {t.status}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
