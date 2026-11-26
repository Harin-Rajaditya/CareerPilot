import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Compass,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Clock,
  Sparkles,
  Save,
  Check,
  BookOpen,
  ArrowRight,
  CheckSquare,
} from "lucide-react";
import { DerivedSkill, SkillLevel, PreparationTask } from "@/types";
import { SkillStatusBadge } from "./SkillStatusBadge";
import {
  SKILL_LEVELS,
  SKILL_LEVEL_NAMES,
  SKILL_LEVEL_DESCRIPTIONS,
  getSkillLevelName,
  getRelatedRoadmapNodes,
} from "@/lib/skills";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface SkillDetailDrawerProps {
  skill: DerivedSkill | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveAssessment: (skillId: string, newLevel: SkillLevel, notes?: string) => void;
  tasks?: PreparationTask[];
}

export function SkillDetailDrawer({
  skill,
  isOpen,
  onClose,
  onSaveAssessment,
  tasks = [],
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
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-border bg-surface shadow-2xl animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5 sm:p-6 bg-surface">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                {skill.category}
              </span>
              <span className="text-border">•</span>
              <SkillStatusBadge status={skill.status} />
            </div>
            <h2
              id="skill-drawer-title"
              className="mt-1.5 text-lg sm:text-xl font-bold text-text-darkest leading-snug"
            >
              {skill.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-muted hover:bg-surface-secondary hover:text-text-darkest transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
              Competency Scope
            </h4>
            <p className="text-sm text-text-secondary leading-relaxed rounded-xl border border-border bg-surface-secondary/40 p-3.5">
              {skill.description}
            </p>
          </div>

          {/* Level & Gap Benchmark Comparison */}
          <div className="rounded-xl border border-border bg-surface-secondary p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div>
                <span className="text-text-muted">Current Proficiency:</span>{" "}
                <strong className="text-text-primary font-bold">
                  Level {skill.currentLevel} ({currentLabel})
                </strong>
              </div>
              <div>
                <span className="text-text-muted">Required Benchmark:</span>{" "}
                <strong className="text-text-secondary font-bold">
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
              <span className="text-text-muted">
                Gap Difference:{" "}
                {skill.gap > 0 ? (
                  <strong className="text-danger font-bold">
                    {skill.gap} {skill.gap === 1 ? "level gap" : "levels gap"}
                  </strong>
                ) : (
                  <strong className="text-success font-bold">
                    Benchmark satisfied
                  </strong>
                )}
              </span>

              {skill.lastAssessedAt && (
                <span className="flex items-center gap-1 text-[11px] text-text-muted">
                  <Clock className="h-3 w-3" />
                  <span>
                    Last assessed:{" "}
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
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Update Self-Assessed Proficiency
                </label>
                <span className="text-xs font-semibold text-accent">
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
                      className={`flex items-start gap-3 rounded-xl border p-3 cursor-pointer transition-all ${
                        isSelected
                          ? "border-accent bg-accent-muted/10 shadow-2xs"
                          : "border-border bg-surface hover:border-border-dark"
                      }`}
                    >
                      <input
                        type="radio"
                        name="skill-level"
                        value={lvl}
                        data-testid={`level-radio-${lvl}`}
                        checked={isSelected}
                        onChange={() => setSelectedLevel(lvl)}
                        className="mt-0.5 text-accent focus:ring-accent"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-text-darkest">
                            Level {lvl} — {SKILL_LEVEL_NAMES[lvl]}
                          </span>
                          {isBenchmark && (
                            <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                              Role Target
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-text-secondary leading-normal">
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
                className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5"
              >
                Self-Assessment Notes & Context{" "}
                <span className="text-text-muted font-normal lowercase">(optional)</span>
              </label>
              <textarea
                id="skill-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Practiced two-pointers on LeetCode; still need to review sliding window..."
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                id="save-assessment-btn"
                data-testid="save-assessment-btn"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-accent-foreground shadow-sm hover:bg-accent-dark transition-all cursor-pointer"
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

          {/* Related Roadmap Topics (SKILLS -> ROADMAP) */}
          {relatedNodes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-info" />
                  Related Career Roadmap Milestones ({relatedNodes.length})
                </h4>
                <Link
                  href="/roadmap"
                  className="text-[11px] font-semibold text-accent hover:underline flex items-center gap-1"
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
                      className="rounded-xl border border-border bg-surface p-3.5 text-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <BookOpen className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                              Stage 0{node.stageNumber}: {node.stageTitle}
                            </div>
                            <div className="font-bold text-text-darkest mt-0.5">
                              {node.title}
                            </div>
                          </div>
                        </div>

                        <Link
                          href={`/roadmap?node=${node.id}`}
                          className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
                        >
                          <span>Explore Topic</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>

                      {/* Associated tasks for this node (SKILLS -> TASKS) */}
                      {nodeTasks.length > 0 && (
                        <div className="pt-2 border-t border-border/60">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 flex items-center gap-1">
                            <CheckSquare className="h-3 w-3 text-accent" />
                            Connected Tasks ({nodeTasks.length})
                          </div>
                          <div className="space-y-1">
                            {nodeTasks.map((t) => (
                              <Link
                                key={t.id}
                                href={`/tasks?taskId=${t.id}`}
                                className="flex items-center justify-between p-1.5 rounded-lg bg-surface-secondary/70 hover:bg-surface-secondary text-[11px] text-text-darkest"
                              >
                                <span className={t.status === "completed" ? "line-through text-text-muted" : "font-medium"}>
                                  {t.title}
                                </span>
                                <span className="text-[10px] uppercase font-bold text-text-muted">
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
