import {
  RoadmapTemplate,
  RoadmapNodeTemplate,
  StudentRoadmapState,
  DerivedRoadmap,
  DerivedRoadmapStage,
  DerivedRoadmapNode,
  NodeStatus,
} from "@/types";
import {
  SOFTWARE_ENGINEER_ROADMAP_TEMPLATE,
  getFallbackTemplate,
} from "@/data/roadmap-templates";
import { classifyRole } from "@/lib/role-resolution";

/**
 * Resolves the appropriate roadmap template based on a student's chosen career role.
 * Only explicit approved Software Engineer / SDE aliases resolve to the primary Software Engineer template.
 * All other specialized or unmapped roles resolve to the General Placement Foundation fallback,
 * preserving the student's selected role name.
 */
export function getRoadmapTemplate(roleId?: string, roleName?: string): RoadmapTemplate {
  const classification = classifyRole(roleId, roleName);

  if (classification.isSoftwareEngineer) {
    return SOFTWARE_ENGINEER_ROADMAP_TEMPLATE;
  }

  return getFallbackTemplate(classification.displayRoleName);
}

/**
 * Determines a node's dynamic status given the student's completed and in-progress node sets.
 */
export function deriveNodeStatus(
  node: RoadmapNodeTemplate,
  completedIds: Set<string>,
  inProgressIds: Set<string>
): { status: NodeStatus; unmetPrerequisites: string[] } {
  if (completedIds.has(node.id)) {
    return { status: "completed", unmetPrerequisites: [] };
  }

  const unmet = node.prerequisites.filter((prereqId) => !completedIds.has(prereqId));

  if (unmet.length > 0) {
    return { status: "locked", unmetPrerequisites: unmet };
  }

  if (inProgressIds.has(node.id)) {
    return { status: "in-progress", unmetPrerequisites: [] };
  }

  return { status: "available", unmetPrerequisites: [] };
}

/**
 * Maps prerequisite IDs to user-readable titles and their completion status.
 */
export function getPrerequisiteDetails(
  template: RoadmapTemplate,
  prerequisiteIds: string[],
  completedIds: Set<string>
): { id: string; title: string; completed: boolean }[] {
  const nodeMap = new Map<string, RoadmapNodeTemplate>();
  for (const stage of template.stages) {
    for (const node of stage.nodes) {
      nodeMap.set(node.id, node);
    }
  }

  return prerequisiteIds.map((id) => {
    const found = nodeMap.get(id);
    return {
      id,
      title: found ? found.title : id,
      completed: completedIds.has(id),
    };
  });
}

/**
 * Computes the full derived roadmap view by combining an immutable roadmap template
 * with the student's personal progress state from LocalStorage.
 */
export function calculateDerivedRoadmap(
  template: RoadmapTemplate,
  state?: StudentRoadmapState | null
): DerivedRoadmap {
  const completedIds = new Set<string>(state?.completedNodeIds || []);
  const inProgressIds = new Set<string>(state?.inProgressNodeIds || []);
  const startedAtMap = state?.startedAt || {};
  const completedAtMap = state?.completedAt || {};

  let totalNodes = 0;
  let completedCount = 0;
  let inProgressCount = 0;
  let availableCount = 0;
  let lockedCount = 0;
  let completedHours = 0;

  const derivedStages: DerivedRoadmapStage[] = template.stages.map((stage) => {
    let stageCompleted = 0;
    const stageNodes: DerivedRoadmapNode[] = stage.nodes.map((node) => {
      totalNodes++;
      const { status, unmetPrerequisites } = deriveNodeStatus(
        node,
        completedIds,
        inProgressIds
      );

      if (status === "completed") {
        completedCount++;
        stageCompleted++;
        completedHours += node.estimatedHours;
      } else if (status === "in-progress") {
        inProgressCount++;
      } else if (status === "available") {
        availableCount++;
      } else {
        lockedCount++;
      }

      return {
        ...node,
        status,
        isCompleted: status === "completed",
        isInProgress: status === "in-progress",
        isAvailable: status === "available",
        isLocked: status === "locked",
        unmetPrerequisites,
        startedAt: startedAtMap[node.id],
        completedAt: completedAtMap[node.id],
      };
    });

    const stageProgress =
      stage.nodes.length > 0
        ? Math.round((stageCompleted / stage.nodes.length) * 100)
        : 0;

    return {
      id: stage.id,
      stageNumber: stage.stageNumber,
      title: stage.title,
      description: stage.description,
      estimatedHours: stage.estimatedHours,
      nodes: stageNodes,
      progress: stageProgress,
      completedCount: stageCompleted,
      totalCount: stage.nodes.length,
    };
  });

  const overallProgress =
    totalNodes > 0 ? Math.round((completedCount / totalNodes) * 100) : 0;

  return {
    template,
    stages: derivedStages,
    overallProgress,
    totalNodes,
    completedNodesCount: completedCount,
    inProgressNodesCount: inProgressCount,
    availableNodesCount: availableCount,
    lockedNodesCount: lockedCount,
    totalEstimatedHours: template.totalEstimatedHours,
    completedHours,
  };
}

/**
 * Filter helper for roadmap nodes across stages
 */
export function filterStageNodes(
  nodes: DerivedRoadmapNode[],
  filter: "all" | "in-progress" | "available" | "completed" | "locked"
): DerivedRoadmapNode[] {
  if (filter === "all") return nodes;
  return nodes.filter((node) => node.status === filter);
}
