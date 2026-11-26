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
  Target,
  CheckSquare,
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
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-surface shadow-2xl border-l border-border animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5 sm:p-6 bg-surface">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                {currentStage ? `Stage 0${currentStage.stageNumber}` : "Roadmap Milestone"}
              </span>
              <span className="text-border">•</span>
              <span className="text-xs font-medium text-text-secondary">
                {node.category}
              </span>
            </div>
            <h2
              id="drawer-title"
              className="mt-1 text-lg sm:text-xl font-bold text-text-darkest"
            >
              {node.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close milestone details"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-muted hover:bg-surface-secondary hover:text-text-darkest transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Status & Timing Banner */}
          <div className="rounded-xl border border-border bg-surface-secondary p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {node.isCompleted && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-success-lightest px-2.5 py-1 text-xs font-semibold text-success-foreground border border-success/30">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    <span>Completed Milestone</span>
                  </span>
                )}
                {node.isInProgress && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-muted px-2.5 py-1 text-xs font-semibold text-accent border border-accent/30">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    <span>Currently In Progress</span>
                  </span>
                )}
                {node.isAvailable && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-info-lightest px-2.5 py-1 text-xs font-semibold text-info-foreground border border-info/30">
                    <Unlock className="h-3.5 w-3.5 text-info" />
                    <span>Available to Prepare</span>
                  </span>
                )}
                {node.isLocked && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-muted px-2.5 py-1 text-xs font-semibold text-text-muted border border-border">
                    <Lock className="h-3.5 w-3.5 text-text-muted" />
                    <span>Locked by Prerequisites</span>
                  </span>
                )}
              </div>

              <span className="flex items-center gap-1 text-xs font-medium text-text-secondary">
                <Clock className="h-3.5 w-3.5 text-text-muted" />
                <span>{node.estimatedHours} hours effort</span>
              </span>
            </div>

            {/* Timestamps */}
            {(node.startedAt || node.completedAt) && (
              <div className="mt-3 flex flex-wrap gap-4 pt-3 border-t border-border-light text-[11px] text-text-muted">
                {node.startedAt && (
                  <div>
                    Started:{" "}
                    <span className="font-medium text-text-secondary">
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
                    <span className="font-medium text-success">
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
              Milestone Scope & Objectives
            </h4>
            <p className="text-sm text-text-primary leading-relaxed">
              {node.description}
            </p>
          </div>

          {/* Key Topics List */}
          {node.keyTopics && node.keyTopics.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2.5">
                Key Topics You Will Cover
              </h4>
              <div className="rounded-xl border border-border bg-surface p-3.5 space-y-2">
                {node.keyTopics.map((topic, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-text-primary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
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
                <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-accent" />
                  Related Skill Competencies ({relatedSkills.length})
                </h4>
                <Link
                  href="/skills"
                  className="text-[11px] font-semibold text-accent hover:underline flex items-center gap-1"
                >
                  <span>Skill gap view</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="space-y-2">
                {relatedSkills.map((sk) => (
                  <div
                    key={sk.id}
                    className="rounded-xl border border-border bg-surface p-3.5 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-text-darkest">{sk.name}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          sk.status === "strong"
                            ? "bg-success-lightest text-success border border-success/30"
                            : sk.status === "on_track"
                            ? "bg-info-lightest text-info border border-info/30"
                            : sk.status === "needs_improvement"
                            ? "bg-warning-lightest text-warning-foreground border border-warning/30"
                            : "bg-danger-lightest text-danger border border-danger/30"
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

                    <div className="grid grid-cols-3 gap-2 text-[11px] bg-surface-secondary rounded-lg p-2">
                      <div>
                        <span className="text-text-muted block text-[10px]">Required</span>
                        <span className="font-bold text-text-primary">
                          L{sk.requiredLevel} ({SKILL_LEVEL_NAMES[sk.requiredLevel]})
                        </span>
                      </div>
                      <div>
                        <span className="text-text-muted block text-[10px]">Current</span>
                        <span className="font-bold text-text-primary">
                          L{sk.currentLevel} ({SKILL_LEVEL_NAMES[sk.currentLevel]})
                        </span>
                      </div>
                      <div>
                        <span className="text-text-muted block text-[10px]">Skill Gap</span>
                        <span className={`font-bold ${sk.gap > 0 ? "text-warning" : "text-success"}`}>
                          {sk.gap > 0 ? `${sk.gap} Level${sk.gap > 1 ? "s" : ""}` : "None (Met)"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-1 flex justify-end">
                      <Link
                        href={`/skills?skill=${sk.id}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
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
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                <CheckSquare className="h-3.5 w-3.5 text-accent" />
                Preparation Tasks ({relatedTasks.length})
              </h4>
              <Link
                href={`/tasks?createForNode=${node.id}&title=${encodeURIComponent(node.title)}`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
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
                    className="flex items-center justify-between rounded-xl border border-border bg-surface p-3 text-xs hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          t.status === "completed"
                            ? "bg-success"
                            : t.status === "in-progress"
                            ? "bg-accent"
                            : "bg-border-dark"
                        }`}
                      />
                      <span
                        className={`font-semibold ${
                          t.status === "completed" ? "text-text-muted line-through" : "text-text-darkest"
                        }`}
                      >
                        {t.title}
                      </span>
                    </div>
                    <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider">
                      {t.status}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border bg-surface p-3 text-center">
                <p className="text-[11px] text-text-muted mb-1.5">
                  No preparation tasks linked to this milestone yet.
                </p>
                <Link
                  href={`/tasks?createForNode=${node.id}&title=${encodeURIComponent(node.title)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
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
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2.5">
                Prerequisites ({prereqDetails.filter((p) => p.completed).length} / {prereqDetails.length} met)
              </h4>

              {node.isLocked && (
                <div className="mb-3 rounded-lg border border-warning/30 bg-warning-lightest p-3 text-xs text-warning-foreground leading-normal">
                  <strong>Notice:</strong> This milestone is locked because one or more prerequisite topics have not yet been marked completed. Complete the required foundations below to unlock this topic.
                </div>
              )}

              <div className="space-y-2">
                {prereqDetails.map((prereq) => (
                  <div
                    key={prereq.id}
                    onClick={() => onSelectNodeById && onSelectNodeById(prereq.id)}
                    className={`flex items-center justify-between rounded-xl border p-3 text-xs transition-colors ${
                      prereq.completed
                        ? "border-success/30 bg-success-lightest/40 text-text-primary"
                        : "border-border bg-surface-secondary text-text-secondary hover:border-accent/40 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {prereq.completed ? (
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                      ) : (
                        <Lock className="h-4 w-4 text-warning shrink-0" />
                      )}
                      <span className="font-semibold text-text-darkest">
                        {prereq.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[11px] font-medium ${
                          prereq.completed ? "text-success" : "text-text-muted"
                        }`}
                      >
                        {prereq.completed ? "Done" : "Pending"}
                      </span>
                      {onSelectNodeById && (
                        <ArrowRight className="h-3 w-3 text-text-muted" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* External Learning Resources */}
          {node.resources.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Curated Learning References ({node.resources.length})
                </h4>
                <span className="text-[11px] text-text-muted">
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
        <div className="border-t border-border p-5 sm:p-6 bg-surface flex flex-col sm:flex-row items-center justify-between gap-3">
          {node.isLocked ? (
            <div className="w-full flex items-center justify-center gap-2 rounded-xl bg-surface-secondary border border-border p-3 text-xs font-semibold text-text-muted">
              <Lock className="h-4 w-4 text-text-muted" />
              <span>Complete prerequisites to unlock this topic</span>
            </div>
          ) : node.isCompleted ? (
            <div className="w-full flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onReopenNode(node)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reopen for review</span>
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-success-lightest border border-success/30 px-4 py-2.5 text-xs font-bold text-success-foreground">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>Milestone Complete</span>
              </div>
            </div>
          ) : node.isInProgress ? (
            <div className="w-full flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-text-muted flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                In Progress
              </span>
              <button
                type="button"
                onClick={() => onCompleteNode(node)}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground shadow-sm hover:bg-accent-dark transition-all cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Mark as Complete</span>
              </button>
            </div>
          ) : (
            /* Available */
            <div className="w-full flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-text-muted flex items-center gap-1.5">
                <Unlock className="h-3.5 w-3.5 text-info" />
                Ready to begin
              </span>
              <button
                type="button"
                onClick={() => onStartNode(node)}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground shadow-sm hover:bg-accent-dark transition-all cursor-pointer"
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
