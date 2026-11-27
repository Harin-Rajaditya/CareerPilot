import React, { useEffect } from "react";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  BookOpen,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Plus,
} from "lucide-react";
import { DerivedRoadmapNode, DerivedRoadmap, DerivedSkill, PreparationTask } from "@/types";
import { ResourceLink } from "./ResourceLink";
import { getPrerequisiteDetails } from "@/lib/roadmap";
import { SKILL_LEVEL_NAMES } from "@/lib/skills";

interface NodeDetailDrawerProps {
  node: DerivedRoadmapNode | null;
  roadmap: DerivedRoadmap;
  onClose: () => void;
  onStartNode: (node: DerivedRoadmapNode) => void;
  onCompleteNode: (node: DerivedRoadmapNode) => void;
  onReopenNode: (node: DerivedRoadmapNode) => void;
  onSelectNodeById?: (nodeId: string) => void;
  relatedSkills?: DerivedSkill[];
  relatedTasks?: PreparationTask[];
}

export function NodeDetailDrawer({
  node,
  roadmap,
  onClose,
  onStartNode,
  onCompleteNode,
  onReopenNode,
  onSelectNodeById,
  relatedSkills = [],
  relatedTasks = [],
}: NodeDetailDrawerProps): React.JSX.Element | null {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!node) return null;

  // Prerequisite details
  const completedIds = new Set(
    roadmap.stages
      .flatMap((s) => s.nodes)
      .filter((n) => n.isCompleted)
      .map((n) => n.id)
  );

  const prereqDetails = getPrerequisiteDetails(
    roadmap.template,
    node.prerequisites,
    completedIds
  );

  const currentStage = roadmap.stages.find((s) => s.id === node.stageId);

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-surface shadow-lg border-l border-border-hairline animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-hairline p-5 sm:p-6 bg-surface">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {currentStage ? `Stage 0${currentStage.stageNumber}` : "Roadmap Milestone"}
              </span>
              <span className="text-border">•</span>
              <span className="text-xs font-medium text-ink-secondary">
                {node.category}
              </span>
            </div>
            <h2
              id="drawer-title"
              className="mt-1 text-lg sm:text-xl font-bold text-ink-primary"
            >
              {node.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close milestone details"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-hairline text-ink-muted hover:bg-surface-subtle hover:text-ink-primary transition-colors cursor-pointer sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Status & Timing Banner */}
          <div className="rounded-md border border-border-hairline bg-surface-subtle p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {node.isCompleted && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-sage-subtle px-2.5 py-1 text-xs font-semibold text-accent-sage border border-accent-sage/30">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-sage" />
                    <span>Completed Milestone</span>
                  </span>
                )}
                {node.isInProgress && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-steel-subtle px-2.5 py-1 text-xs font-semibold text-accent-steel border border-accent-steel/30">
                    <span className="inline-flex h-2 w-2 rounded-full bg-accent-steel" aria-hidden="true" />
                    <span>Currently In Progress</span>
                  </span>
                )}
                {node.isAvailable && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-steel-subtle px-2.5 py-1 text-xs font-semibold text-accent-steel border border-accent-steel/30">
                    <Unlock className="h-3.5 w-3.5 text-accent-steel" />
                    <span>Available to Prepare</span>
                  </span>
                )}
                {node.isLocked && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-ink-muted border border-border-hairline">
                    <Lock className="h-3.5 w-3.5 text-ink-muted" />
                    <span>Locked by Prerequisites</span>
                  </span>
                )}
              </div>

              <span className="flex items-center gap-1 text-xs font-medium text-ink-secondary">
                <Clock className="h-3.5 w-3.5 text-ink-muted" />
                <span>{node.estimatedHours} hours effort</span>
              </span>
            </div>

            {/* Timestamps */}
            {(node.startedAt || node.completedAt) && (
              <div className="mt-3 flex flex-wrap gap-4 pt-3 border-t border-border-hairline text-[11px] text-ink-muted">
                {node.startedAt && (
                  <div>
                    Started:{" "}
                    <span className="font-medium text-ink-secondary">
                      {new Date(node.startedAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                )}
                {node.completedAt && (
                  <div>
                    Completed:{" "}
                    <span className="font-medium text-accent-sage">
                      {new Date(node.completedAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
              Milestone Scope & Objectives
            </h4>
            <p className="text-sm text-ink-primary leading-relaxed">
              {node.description}
            </p>
          </div>

          {/* Key Topics List */}
          {node.keyTopics && node.keyTopics.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                Key Topics You Will Cover
              </h4>
              <div className="rounded-md border border-border-hairline bg-surface p-3.5 space-y-2">
                {node.keyTopics.map((topic, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-ink-primary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-steel shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Skill Competencies (ROADMAP -> SKILLS) */}
          {relatedSkills.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Related Skill Competencies ({relatedSkills.length})
                </h4>
                <Link
                  href="/skills"
                  className="text-[11px] font-semibold text-accent-steel hover:underline flex items-center gap-1"
                >
                  <span>Skill gap view</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="space-y-2">
                {relatedSkills.map((sk) => (
                  <div
                    key={sk.id}
                    className="rounded-md border border-border-hairline bg-surface p-3.5 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-ink-primary">{sk.name}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          sk.status === "strong"
                            ? "bg-accent-sage-subtle text-accent-sage border border-accent-sage/30"
                            : sk.status === "on_track"
                            ? "bg-accent-steel-subtle text-accent-steel border border-accent-steel/30"
                            : sk.status === "needs_improvement"
                            ? "bg-warning-lightest text-warning-foreground border border-warning/30"
                            : "bg-accent-terracotta/10 text-accent-terracotta border border-accent-terracotta/30"
                        }`}
                      >
                        {sk.status === "strong"
                          ? "Strong (Met)"
                          : sk.status === "on_track"
                          ? "On Track"
                          : sk.status === "needs_improvement"
                          ? "Needs Improvement"
                          : "Critical Gap"}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[11px] bg-surface-subtle rounded-lg p-2">
                      <div>
                        <span className="text-ink-muted block text-[10px]">Required</span>
                        <span className="font-bold text-ink-primary">
                          L{sk.requiredLevel} ({SKILL_LEVEL_NAMES[sk.requiredLevel]})
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-muted block text-[10px]">Current</span>
                        <span className="font-bold text-ink-primary">
                          L{sk.currentLevel} ({SKILL_LEVEL_NAMES[sk.currentLevel]})
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-muted block text-[10px]">Skill Gap</span>
                        <span className={`font-bold ${sk.gap > 0 ? "text-warning" : "text-accent-sage"}`}>
                          {sk.gap > 0 ? `${sk.gap} Level${sk.gap > 1 ? "s" : ""}` : "None (Met)"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-1 flex justify-end">
                      <Link
                        href={`/skills?skill=${sk.id}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-steel hover:underline"
                      >
                        <span>Assess & Practice Skill</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Associated Preparation Tasks (ROADMAP -> TASKS) */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                Preparation Tasks ({relatedTasks.length})
              </h4>
              <Link
                href={`/tasks?createForNode=${node.id}&title=${encodeURIComponent(node.title)}`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-steel hover:underline"
              >
                <Plus className="h-3 w-3" />
                <span>Add Task for Topic</span>
              </Link>
            </div>

            {relatedTasks.length > 0 ? (
              <div className="space-y-2">
                {relatedTasks.map((t) => (
                  <Link
                    key={t.id}
                    href={`/tasks?taskId=${t.id}`}
                    className="flex items-center justify-between rounded-md border border-border-hairline bg-surface p-3 text-xs hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          t.status === "completed"
                            ? "bg-accent-sage"
                            : t.status === "in-progress"
                            ? "bg-accent-steel"
                            : "bg-border-dark"
                        }`}
                      />
                      <span
                        className={`font-semibold ${
                          t.status === "completed" ? "text-ink-muted line-through" : "text-ink-primary"
                        }`}
                      >
                        {t.title}
                      </span>
                    </div>
                    <span className="text-[10px] text-ink-muted uppercase font-bold tracking-wider">
                      {t.status}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-border-hairline bg-surface p-3 text-center">
                <p className="text-[11px] text-ink-muted mb-1.5">
                  No preparation tasks linked to this milestone yet.
                </p>
                <Link
                  href={`/tasks?createForNode=${node.id}&title=${encodeURIComponent(node.title)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-steel hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create First Task for this Milestone</span>
                </Link>
              </div>
            )}
          </div>

          {/* Prerequisites Section */}
          {prereqDetails.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                Prerequisites ({prereqDetails.filter((p) => p.completed).length} / {prereqDetails.length} met)
              </h4>

              {node.isLocked && (
                <div className="mb-3 rounded-md border border-accent-terracotta/30 bg-accent-terracotta/10 p-3 text-xs text-accent-terracotta leading-normal">
                  <strong>Notice:</strong> This milestone is locked because one or more prerequisite topics have not yet been marked completed. Complete the required foundations below to unlock this topic.
                </div>
              )}

              <div className="space-y-2">
                {prereqDetails.map((prereq) => (
                  <button
                    key={prereq.id}
                    type="button"
                    onClick={() => onSelectNodeById && onSelectNodeById(prereq.id)}
                    className={`flex w-full items-center justify-between rounded-md border p-3 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary ${
                      prereq.completed
                        ? "border-accent-sage/30 bg-accent-sage-subtle/40 text-ink-primary"
                        : "border-border-hairline bg-surface-subtle text-ink-secondary hover:border-accent-steel/40"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {prereq.completed ? (
                        <CheckCircle2 className="h-4 w-4 text-accent-sage shrink-0" />
                      ) : (
                        <Lock className="h-4 w-4 text-accent-terracotta shrink-0" />
                      )}
                      <span className="font-semibold text-ink-primary">
                        {prereq.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[11px] font-medium ${
                          prereq.completed ? "text-accent-sage" : "text-ink-muted"
                        }`}
                      >
                        {prereq.completed ? "Done" : "Pending"}
                      </span>
                      {onSelectNodeById && (
                        <ArrowRight className="h-3 w-3 text-ink-muted" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* External Learning Resources */}
          {node.resources.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Curated Learning References ({node.resources.length})
                </h4>
                <span className="text-[11px] text-ink-muted">
                  External links open in new tab
                </span>
              </div>
              <div className="space-y-2.5">
                {node.resources.map((resource) => (
                  <ResourceLink key={resource.id} resource={resource} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-border-hairline p-5 sm:p-6 bg-surface flex flex-col sm:flex-row items-center justify-between gap-3">
          {node.isLocked ? (
            <div className="w-full flex items-center justify-center gap-2 rounded-md bg-surface-subtle border border-border-hairline p-3 text-xs font-semibold text-ink-muted">
              <Lock className="h-4 w-4 text-ink-muted" />
              <span>Complete prerequisites to unlock this topic</span>
            </div>
          ) : node.isCompleted ? (
            <div className="w-full flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onReopenNode(node)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reopen for review</span>
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-md bg-accent-sage-subtle border border-accent-sage/30 px-4 py-2.5 text-xs font-bold text-accent-sage">
                <CheckCircle2 className="h-4 w-4 text-accent-sage" />
                <span>Milestone Complete</span>
              </div>
            </div>
          ) : node.isInProgress ? (
            <div className="w-full flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-ink-muted flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent-steel" />
                In Progress
              </span>
              <button
                type="button"
                onClick={() => onCompleteNode(node)}
                className="inline-flex items-center gap-2 rounded-md bg-accent-terracotta px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Mark as Complete</span>
              </button>
            </div>
          ) : (
            /* Available */
            <div className="w-full flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-ink-muted flex items-center gap-1.5">
                <Unlock className="h-3.5 w-3.5 text-accent-steel" />
                Ready to begin
              </span>
              <button
                type="button"
                onClick={() => onStartNode(node)}
                className="inline-flex items-center gap-2 rounded-md bg-accent-terracotta px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary focus-visible:ring-offset-2"
              >
                <span>Start Preparation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
