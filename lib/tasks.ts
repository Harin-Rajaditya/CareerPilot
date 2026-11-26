import {
  PreparationTask,
  TaskCategory,
  TaskFilterTab,
  TaskSortOption,
  TaskStatistics,
  TaskStatus,
  RoadmapTemplate,
} from "@/types";

export const TASK_CATEGORIES: TaskCategory[] = [
  "Programming",
  "DSA",
  "Core CS",
  "Development",
  "Projects",
  "Aptitude",
  "Communication",
  "Resume",
  "Interview",
  "Other",
];

export const TASK_PRIORITIES = ["low", "medium", "high"] as const;

/**
 * Returns today's date formatted as YYYY-MM-DD in local time.
 */
export function getTodayDateString(d: Date = new Date()): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Human-friendly date representation (e.g., "Today", "Tomorrow", "Overdue (Yesterday)", "Oct 15, 2026")
 */
export function formatDueDate(
  dueDate?: string,
  todayStr: string = getTodayDateString()
): { label: string; isOverdue: boolean; isToday: boolean } {
  if (!dueDate) {
    return { label: "No due date", isOverdue: false, isToday: false };
  }

  if (dueDate === todayStr) {
    return { label: "Due Today", isOverdue: false, isToday: true };
  }

  // Calculate day difference
  const due = new Date(`${dueDate}T00:00:00`);
  const today = new Date(`${todayStr}T00:00:00`);
  const diffDays = Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { label: "Due Tomorrow", isOverdue: false, isToday: false };
  }
  if (diffDays === -1) {
    return { label: "Due Yesterday", isOverdue: true, isToday: false };
  }
  if (diffDays < -1) {
    return {
      label: `${Math.abs(diffDays)} days overdue`,
      isOverdue: true,
      isToday: false,
    };
  }

  return {
    label: due.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: due.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
    }),
    isOverdue: false,
    isToday: false,
  };
}

/**
 * Checks if a task is overdue:
 * Critical rule: Completed tasks are NEVER overdue even if completed after the due date.
 */
export function isTaskOverdue(
  dueDate?: string,
  status?: TaskStatus,
  todayStr: string = getTodayDateString()
): boolean {
  if (!dueDate || status === "completed") {
    return false;
  }
  return dueDate < todayStr;
}

/**
 * Checks if a task is due today.
 */
export function isTaskDueToday(
  dueDate?: string,
  todayStr: string = getTodayDateString()
): boolean {
  return Boolean(dueDate && dueDate === todayStr);
}

export const isTaskToday = isTaskDueToday;

/**
 * Checks if a task is upcoming (future due date and not completed).
 */
export function isTaskUpcoming(
  dueDate?: string,
  status?: TaskStatus,
  todayStr: string = getTodayDateString()
): boolean {
  if (!dueDate || status === "completed") {
    return false;
  }
  return dueDate > todayStr;
}

/**
 * Formats numeric minutes into readable display string (e.g. 45 -> "45 min", 60 -> "1 hr", 90 -> "1 hr 30 min", 120 -> "2 hrs")
 */
export function formatEstimatedMinutes(minutes?: number): string {
  if (!minutes || minutes <= 0) return "";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (remaining === 0) {
    return hours === 1 ? "1 hr" : `${hours} hrs`;
  }
  return `${hours} hr ${remaining} min`;
}

/**
 * Calculates derived task statistics.
 */
export function calculateTaskStatistics(
  tasks: PreparationTask[],
  todayStr: string = getTodayDateString()
): TaskStatistics {
  let completed = 0;
  let inProgress = 0;
  let highPriority = 0;
  let overdue = 0;
  let todayTotal = 0;
  let todayCompleted = 0;
  let totalEstimatedMinutes = 0;
  let completedMinutes = 0;

  for (const task of tasks) {
    const isComp = task.status === "completed";
    const isProg = task.status === "in-progress";

    if (task.estimatedMinutes && task.estimatedMinutes > 0) {
      totalEstimatedMinutes += task.estimatedMinutes;
      if (isComp) {
        completedMinutes += task.estimatedMinutes;
      }
    }

    if (isComp) {
      completed++;
    } else {
      if (isProg) inProgress++;
      if (task.priority === "high") highPriority++;
      if (isTaskOverdue(task.dueDate, task.status, todayStr)) overdue++;
    }

    if (task.dueDate === todayStr) {
      todayTotal++;
      if (isComp) {
        todayCompleted++;
      }
    }
  }

  const todayPercentage =
    todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0;

  return {
    total: tasks.length,
    completed,
    remaining: tasks.length - completed,
    inProgress,
    highPriority,
    overdue,
    todayTotal,
    todayCompleted,
    todayPercentage,
    totalEstimatedMinutes,
    completedMinutes,
  };
}

/**
 * Filters tasks according to active tab, category, priority, and search text.
 */
export function filterTasks(
  tasks: PreparationTask[],
  options: {
    tab: TaskFilterTab;
    category?: string;
    priority?: string;
    searchQuery?: string;
    todayStr?: string;
  }
): PreparationTask[] {
  const { tab, category, priority, searchQuery, todayStr = getTodayDateString() } = options;

  return tasks.filter((task) => {
    // 1. Tab filter
    if (tab === "today") {
      if (task.dueDate !== todayStr) return false;
    } else if (tab === "upcoming") {
      if (!isTaskUpcoming(task.dueDate, task.status, todayStr)) return false;
    } else if (tab === "overdue") {
      if (!isTaskOverdue(task.dueDate, task.status, todayStr)) return false;
    } else if (tab === "completed") {
      if (task.status !== "completed") return false;
    }

    // 2. Category filter
    if (category && category !== "all" && task.category !== category) {
      return false;
    }

    // 3. Priority filter
    if (priority && priority !== "all" && task.priority !== priority) {
      return false;
    }

    // 4. Search query
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = task.title.toLowerCase().includes(q);
      const matchDesc = Boolean(task.description && task.description.toLowerCase().includes(q));
      const matchCategory = task.category.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCategory) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Sorts tasks according to specified sorting criterion without mutating original array.
 */
export function sortTasks(
  tasks: PreparationTask[],
  sortOption: TaskSortOption
): PreparationTask[] {
  const copy = [...tasks];

  const priorityWeights: Record<string, number> = {
    high: 3,
    medium: 2,
    low: 1,
  };

  switch (sortOption) {
    case "priority-due": {
      return copy.sort((a, b) => {
        // Incomplete first, completed last
        const aCompleted = a.status === "completed" ? 1 : 0;
        const bCompleted = b.status === "completed" ? 1 : 0;
        if (aCompleted !== bCompleted) return aCompleted - bCompleted;

        // Higher priority first
        const weightDiff = (priorityWeights[b.priority] || 0) - (priorityWeights[a.priority] || 0);
        if (weightDiff !== 0) return weightDiff;

        // Earlier due date first (tasks with due dates appear before those without)
        if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        if (a.dueDate && !b.dueDate) return -1;
        if (!a.dueDate && b.dueDate) return 1;

        // Most recently created first
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    }

    case "due-date": {
      return copy.sort((a, b) => {
        if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        if (a.dueDate && !b.dueDate) return -1;
        if (!a.dueDate && b.dueDate) return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    }

    case "effort": {
      return copy.sort((a, b) => (b.estimatedMinutes || 0) - (a.estimatedMinutes || 0));
    }

    case "recent":
    default: {
      return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }
}

/**
 * Extracts all roadmap nodes from the active template for task association dropdowns.
 */
export function getAvailableRoadmapNodes(template?: RoadmapTemplate | null): {
  id: string;
  title: string;
  stageTitle: string;
  stageNumber: number;
}[] {
  if (!template || !template.stages) return [];

  const results: {
    id: string;
    title: string;
    stageTitle: string;
    stageNumber: number;
  }[] = [];

  for (const stage of template.stages) {
    for (const node of stage.nodes) {
      results.push({
        id: node.id,
        title: node.title,
        stageTitle: stage.title,
        stageNumber: stage.stageNumber,
      });
    }
  }

  return results;
}

/**
 * Looks up a roadmap node title and stage info given an ID.
 */
export function findRoadmapNodeById(
  nodeId?: string,
  template?: RoadmapTemplate | null
): { title: string; stageTitle: string; stageNumber: number } | null {
  if (!nodeId || !template || !template.stages) return null;

  for (const stage of template.stages) {
    for (const node of stage.nodes) {
      if (node.id === nodeId) {
        return {
          title: node.title,
          stageTitle: stage.title,
          stageNumber: stage.stageNumber,
        };
      }
    }
  }

  return null;
}

/**
 * Validates task creation / editing input.
 */
export function validateTaskInput(data: {
  title: string;
  estimatedMinutes?: number;
  dueDate?: string;
}): { valid: boolean; error?: string } {
  if (!data.title || !data.title.trim()) {
    return { valid: false, error: "Task title is required." };
  }

  if (data.title.trim().length > 140) {
    return { valid: false, error: "Task title must be under 140 characters." };
  }

  if (data.estimatedMinutes !== undefined && data.estimatedMinutes < 0) {
    return { valid: false, error: "Estimated effort cannot be negative." };
  }

  if (data.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.dueDate)) {
    return { valid: false, error: "Due date must be in YYYY-MM-DD format." };
  }

  return { valid: true };
}
