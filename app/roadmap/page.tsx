"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  ArrowLeft,
  Sparkles,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import {
  loadState,
  startRoadmapNode,
  completeRoadmapNode,
  reopenRoadmapNode,
  resetRoadmapProgress,
} from "@/lib/storage";
import {
  getRoadmapTemplate,
  calculateDerivedRoadmap,
  filterStageNodes,
} from "@/lib/roadmap";
import { getSkillTemplate, deriveAllSkills } from "@/lib/skills";
import {
  CareerPilotState,
  DerivedRoadmapNode,
} from "@/types";
import { RoadmapHeader } from "@/components/roadmap/RoadmapHeader";
import { RoadmapFilters, FilterType } from "@/components/roadmap/RoadmapFilters";
import { RoadmapStage } from "@/components/roadmap/RoadmapStage";
import { RoadmapConnector } from "@/components/roadmap/RoadmapConnector";
import { NodeDetailDrawer } from "@/components/roadmap/NodeDetailDrawer";
import { RoadmapEmptyState } from "@/components/roadmap/RoadmapEmptyState";

export default function RoadmapPage(): React.JSX.Element {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [appState, setAppState] = useState<CareerPilotState | null>(null);
  const [previewMode, setPreviewMode] = useState<boolean>(false);
  const [currentFilter, setCurrentFilter] = useState<FilterType>("all");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [feedbackToast, setFeedbackToast] = useState<{ message: string; type: "success" | "info" } | null>(null);

  useEffect(() => {
    const loaded = loadState();
    setAppState(loaded);
    setIsMounted(true);

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const nodeParam = params.get("node");
      if (nodeParam) {
        setSelectedNodeId(nodeParam);
      }
    }
  }, []);

  const showToast = (message: string, type: "success" | "info" = "success") => {
    setFeedbackToast({ message, type });
    setTimeout(() => {
      setFeedbackToast(null);
    }, 3500);
  };

  // Determine role & profile availability
  const studentProfile = appState?.profile;
  const careerGoal = appState?.careerGoal;
  const onboardingProfile = appState?.onboardingProfile;

  const targetRole =
    careerGoal?.roleName ||
    studentProfile?.targetRole ||
    onboardingProfile?.careerGoal?.targetRole ||
    (previewMode ? "Software Development Engineer (SDE)" : "");

  const targetCareerPath =
    careerGoal?.careerPath ||
    studentProfile?.targetCareerPath ||
    onboardingProfile?.careerGoal?.careerPath ||
    "Software Engineering";

  const hasProfile = Boolean(targetRole);

  // Template & Derived Roadmap
  const template = useMemo(() => {
    return getRoadmapTemplate(careerGoal?.roleId, targetRole);
  }, [careerGoal?.roleId, targetRole]);

  const derivedRoadmap = useMemo(() => {
    return calculateDerivedRoadmap(template, appState?.roadmap);
  }, [template, appState?.roadmap]);

  // Selected Node for Drawer
  const selectedNode = useMemo<DerivedRoadmapNode | null>(() => {
    if (!selectedNodeId) return null;
    for (const stage of derivedRoadmap.stages) {
      for (const node of stage.nodes) {
        if (node.id === selectedNodeId) {
          return node;
        }
      }
    }
    return null;
  }, [selectedNodeId, derivedRoadmap]);

  // Cross-module integration: Derived skills and tasks associated with this node
  const skillTemplate = useMemo(() => {
    return getSkillTemplate(careerGoal?.roleId, targetRole);
  }, [careerGoal?.roleId, targetRole]);

  const derivedSkills = useMemo(() => {
    return deriveAllSkills(skillTemplate, appState?.skills || []);
  }, [skillTemplate, appState?.skills]);

  const relatedSkills = useMemo(() => {
    if (!selectedNode) return [];
    return derivedSkills.filter((s) => s.roadmapNodeIds?.includes(selectedNode.id));
  }, [selectedNode, derivedSkills]);

  const relatedTasks = useMemo(() => {
    if (!selectedNode) return [];
    return (appState?.tasks || []).filter((t) => t.roadmapNodeId === selectedNode.id);
  }, [selectedNode, appState?.tasks]);

  // Node Actions
  const handleStartNode = (node: DerivedRoadmapNode) => {
    const updated = startRoadmapNode(node.id, node.title, template.id);
    setAppState(updated);
    showToast(`Started preparation for "${node.title}"!`, "info");
  };

  const handleCompleteNode = (node: DerivedRoadmapNode) => {
    const updated = completeRoadmapNode(node.id, node.title, template.id);
    setAppState(updated);
    showToast(`Milestone completed: "${node.title}"! Dependent topics unlocked.`);
  };

  const handleReopenNode = (node: DerivedRoadmapNode) => {
    const updated = reopenRoadmapNode(node.id, node.title);
    setAppState(updated);
    showToast(`Reopened "${node.title}" for review.`, "info");
  };

  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset your roadmap progress for testing?")) {
      const updated = resetRoadmapProgress(template.id);
      setAppState(updated);
      showToast("Roadmap progress has been reset.", "info");
    }
  };

  // Filter counts
  const filterCounts = useMemo(() => {
    return {
      all: derivedRoadmap.totalNodes,
      inProgress: derivedRoadmap.inProgressNodesCount,
      available: derivedRoadmap.availableNodesCount,
      completed: derivedRoadmap.completedNodesCount,
      locked: derivedRoadmap.lockedNodesCount,
    };
  }, [derivedRoadmap]);

  // Check if any stage has visible nodes under current filter
  const totalFilteredCount = useMemo(() => {
    return derivedRoadmap.stages.reduce((acc, stage) => {
      return acc + filterStageNodes(stage.nodes, currentFilter).length;
    }, 0);
  }, [derivedRoadmap, currentFilter]);

  if (!isMounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-8">
          <div className="h-40 rounded-2xl bg-surface-secondary" />
          <div className="h-10 w-96 rounded-lg bg-surface-secondary" />
          <div className="space-y-4">
            <div className="h-48 rounded-2xl bg-surface-secondary" />
            <div className="h-48 rounded-2xl bg-surface-secondary" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Toast Notification */}
      {feedbackToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-accent/20 bg-surface px-4 py-3 text-xs font-semibold text-text-darkest shadow-lg animate-in slide-in-from-bottom duration-200">
          <div
            className={`flex h-6 w-6 items-center justify-center rounded-full ${
              feedbackToast.type === "success"
                ? "bg-success-lightest text-success"
                : "bg-accent-muted text-accent"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <span>{feedbackToast.message}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb / Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Landing Page</span>
          </Link>

          <div className="flex items-center gap-3">
            {hasProfile && derivedRoadmap.completedNodesCount > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-[11px] font-semibold text-text-muted hover:text-text-primary hover:bg-surface-secondary transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Progress (QA)</span>
              </button>
            )}

            <Link
              href="/profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-primary hover:bg-surface-secondary transition-colors"
            >
              <span>View Student Profile</span>
            </Link>
          </div>
        </div>

        {/* Content Section: Empty state or Roadmap view */}
        {!hasProfile ? (
          <RoadmapEmptyState
            type="no-profile"
            onPreviewDefault={() => setPreviewMode(true)}
          />
        ) : (
          <div className="space-y-8">
            {/* Header */}
            <RoadmapHeader
              roadmap={derivedRoadmap}
              roleName={targetRole}
              careerPath={targetCareerPath}
              isCustomRole={Boolean(template.isFallback)}
            />

            {/* Filter segmented controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <RoadmapFilters
                currentFilter={currentFilter}
                onFilterChange={setCurrentFilter}
                counts={filterCounts}
              />

              <div className="text-xs text-text-muted font-medium">
                Showing <strong className="text-text-primary">{totalFilteredCount}</strong>{" "}
                milestones across 6 preparation stages
              </div>
            </div>

            {/* Stages Stack */}
            {totalFilteredCount === 0 ? (
              <RoadmapEmptyState
                type="no-filter-results"
                filterLabel={currentFilter}
                onResetFilter={() => setCurrentFilter("all")}
              />
            ) : (
              <div className="space-y-4">
                {derivedRoadmap.stages.map((stage, index) => {
                  const filteredNodes = filterStageNodes(stage.nodes, currentFilter);
                  const isStageComplete =
                    stage.totalCount > 0 && stage.completedCount === stage.totalCount;

                  return (
                    <React.Fragment key={stage.id}>
                      <RoadmapStage
                        stage={stage}
                        filteredNodes={filteredNodes}
                        selectedNodeId={selectedNodeId || undefined}
                        onSelectNode={(node) => setSelectedNodeId(node.id)}
                        onQuickComplete={(node) => handleCompleteNode(node)}
                        onQuickStart={(node) => handleStartNode(node)}
                        defaultExpanded={index === 0 || stage.progress > 0}
                      />

                      {index < derivedRoadmap.stages.length - 1 && (
                        <RoadmapConnector
                          isCompleted={isStageComplete}
                          stageNumber={stage.stageNumber}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Detail Slide-over Drawer */}
      {selectedNode && (
        <NodeDetailDrawer
          node={selectedNode}
          roadmap={derivedRoadmap}
          onClose={() => setSelectedNodeId(null)}
          onStartNode={handleStartNode}
          onCompleteNode={handleCompleteNode}
          onReopenNode={handleReopenNode}
          onSelectNodeById={(id) => setSelectedNodeId(id)}
          relatedSkills={relatedSkills}
          relatedTasks={relatedTasks}
        />
      )}
    </div>
  );
}
