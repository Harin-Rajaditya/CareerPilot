"use client";

import React, { useState, useEffect, useMemo } from "react";
import { CheckCircle2, Sparkles, AlertCircle } from "lucide-react";
import {
  loadState,
  createTask,
  updateTask,
  deleteTask,
  startTask,
  completeTask,
  reopenTask,
} from "@/lib/storage";
import { getRoadmapTemplate } from "@/lib/roadmap";
import {
  calculateTaskStatistics,
  filterTasks,
  sortTasks,
  isTaskToday,
  isTaskUpcoming,
  isTaskOverdue,
} from "@/lib/tasks";
import {
  CareerPilotState,
  PreparationTask,
  TaskCategory,
  TaskFilterTab,
  TaskPriority,
  TaskSortOption,
  TaskStatus,
} from "@/types";
import { TaskHeader } from "@/components/tasks/TaskHeader";
import { TaskStats } from "@/components/tasks/TaskStats";
import { TaskFilters } from "@/components/tasks/TaskFilters";
import { TaskCard } from "@/components/tasks/TaskCard";
import { TaskForm } from "@/components/tasks/TaskForm";
import { TaskDetailDrawer } from "@/components/tasks/TaskDetailDrawer";
import { TaskEmptyState } from "@/components/tasks/TaskEmptyState";

export default function TasksPage(): React.JSX.Element {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [appState, setAppState] = useState<CareerPilotState | null>(null);

  // Filter & Search states
  const [currentTab, setCurrentTab] = useState<TaskFilterTab>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedPriority, setSelectedPriority] = useState<string>("");
  const [sortOption, setSortOption] = useState<TaskSortOption>("priority-due");

  // Interaction states
  const [selectedTask, setSelectedTask] = useState<PreparationTask | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<PreparationTask | null>(null);

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" } | null>(null);

  useEffect(() => {
    const loaded = loadState();
    setAppState(loaded);

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const taskIdParam = params.get("taskId") || params.get("highlight");
      const createForNode = params.get("createForNode");
      const titleParam = params.get("title");

      if (taskIdParam && loaded?.tasks) {
        const found = loaded.tasks.find((t) => t.id === taskIdParam);
        if (found) {
          setSelectedTask(found);
        }
      } else if (createForNode) {
        setEditingTask({
          id: "",
          title: titleParam ? `Practice: ${titleParam}` : "",
          category: "DSA",
          priority: "high",
          status: "pending",
          roadmapNodeId: createForNode,
          createdAt: new Date().toISOString(),
        } as any);
        setIsFormOpen(true);
      }
    }

    setIsMounted(true);
  }, []);

  const showToast = (message: string, type: "success" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Derive target role and roadmap template
  const studentProfile = appState?.profile;
  const careerGoal = appState?.careerGoal;
  const onboardingProfile = appState?.onboardingProfile;

  const targetRole =
    careerGoal?.roleName ||
    studentProfile?.targetRole ||
    onboardingProfile?.careerGoal?.targetRole ||
    "Software Development Engineer (SDE)";

  const roadmapTemplate = useMemo(() => {
    return getRoadmapTemplate(careerGoal?.roleId, targetRole);
  }, [careerGoal?.roleId, targetRole]);

  const tasks = appState?.tasks || [];

  // Compute derived statistics
  const stats = useMemo(() => {
    return calculateTaskStatistics(tasks);
  }, [tasks]);

  // Tab counts
  const counts = useMemo(() => {
    return {
      all: tasks.length,
      today: tasks.filter((t) => isTaskToday(t.dueDate)).length,
      upcoming: tasks.filter((t) => isTaskUpcoming(t.dueDate, t.status)).length,
      overdue: tasks.filter((t) => isTaskOverdue(t.dueDate, t.status)).length,
      completed: tasks.filter((t) => t.status === "completed").length,
    };
  }, [tasks]);

  // Filtered & sorted tasks
  const filteredTasks = useMemo(() => {
    return filterTasks(tasks, {
      tab: currentTab,
      category: selectedCategory || undefined,
      priority: selectedPriority || undefined,
      searchQuery,
    });
  }, [tasks, currentTab, selectedCategory, selectedPriority, searchQuery]);

  const sortedTasks = useMemo(() => {
    return sortTasks(filteredTasks, sortOption);
  }, [filteredTasks, sortOption]);

  // Handlers
  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (task: PreparationTask, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = (taskData: {
    title: string;
    description?: string;
    category: TaskCategory;
    priority: TaskPriority;
    status?: TaskStatus;
    dueDate?: string;
    estimatedMinutes?: number;
    roadmapNodeId?: string;
  }) => {
    if (editingTask) {
      // Update
      const updatedState = updateTask(editingTask.id, taskData);
      setAppState(updatedState);
      const updated = updatedState.tasks.find((t) => t.id === editingTask.id) || null;
      if (selectedTask?.id === editingTask.id) {
        setSelectedTask(updated);
      }
      showToast(`Updated "${taskData.title}".`, "success");
    } else {
      // Create
      const { state: updatedState, task: created } = createTask(taskData);
      setAppState(updatedState);
      showToast(`Added "${created.title}" to preparation tasks.`, "success");
    }
    handleCloseForm();
  };

  const handleDeleteTask = (task: PreparationTask, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updatedState = deleteTask(task.id);
    setAppState(updatedState);
    if (selectedTask?.id === task.id) {
      setSelectedTask(null);
    }
    showToast(`Deleted task "${task.title}".`, "info");
  };

  const handleStartTask = (task: PreparationTask, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updatedState = startTask(task.id);
    setAppState(updatedState);
    const updated = updatedState.tasks.find((t) => t.id === task.id) || null;
    if (selectedTask?.id === task.id) {
      setSelectedTask(updated);
    }
    showToast(`Started preparation for "${task.title}".`, "info");
  };

  const handleCompleteTask = (task: PreparationTask, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updatedState = completeTask(task.id);
    setAppState(updatedState);
    const updated = updatedState.tasks.find((t) => t.id === task.id) || null;
    if (selectedTask?.id === task.id) {
      setSelectedTask(updated);
    }
    showToast(`Completed "${task.title}"! Keep up the momentum.`, "success");
  };

  const handleReopenTask = (task: PreparationTask, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updatedState = reopenTask(task.id);
    setAppState(updatedState);
    const updated = updatedState.tasks.find((t) => t.id === task.id) || null;
    if (selectedTask?.id === task.id) {
      setSelectedTask(updated);
    }
    showToast(`Reopened "${task.title}" for review.`, "info");
  };

  // Sync selectedTask when state changes
  useEffect(() => {
    if (selectedTask && appState) {
      const current = appState.tasks.find((t) => t.id === selectedTask.id);
      if (current) {
        setSelectedTask(current);
      } else {
        setSelectedTask(null);
      }
    }
  }, [appState, selectedTask]);

  if (!isMounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-1/3 bg-surface-secondary rounded-lg" />
          <div className="h-32 w-full bg-surface-secondary rounded-xl" />
          <div className="h-12 w-full bg-surface-secondary rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="h-40 bg-surface-secondary rounded-xl" />
            <div className="h-40 bg-surface-secondary rounded-xl" />
            <div className="h-40 bg-surface-secondary rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm font-medium text-surface shadow-lg transition-all animate-in fade-in slide-in-from-bottom-4"
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          ) : (
            <Sparkles className="h-4 w-4 text-brand-purple-light shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Task Header */}
        <TaskHeader
          onOpenCreateModal={handleOpenCreateModal}
          targetRole={targetRole}
          totalTasksCount={tasks.length}
        />

        {/* Task Statistics */}
        <TaskStats stats={stats} />

        {/* Filters and Controls */}
        <TaskFilters
          currentTab={currentTab}
          onTabChange={setCurrentTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPriority={selectedPriority}
          onPriorityChange={setSelectedPriority}
          sortOption={sortOption}
          onSortChange={setSortOption}
          counts={counts}
        />

        {/* Tasks Section / Grid */}
        <div>
          {tasks.length === 0 ? (
            <TaskEmptyState
              variant="no-tasks"
              onAddTask={handleOpenCreateModal}
            />
          ) : searchQuery.trim() && sortedTasks.length === 0 ? (
            <TaskEmptyState
              variant="no-search-results"
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery("")}
            />
          ) : sortedTasks.length === 0 ? (
            <TaskEmptyState
              variant="no-filter-results"
              activeTab={currentTab}
              hasActiveFilters={Boolean(selectedCategory || selectedPriority)}
              onResetFilters={() => {
                setSelectedCategory("");
                setSelectedPriority("");
              }}
              onAddTask={handleOpenCreateModal}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  roadmapTemplate={roadmapTemplate}
                  onSelect={(t) => setSelectedTask(t)}
                  onComplete={(t, e) => handleCompleteTask(t, e)}
                  onReopen={(t, e) => handleReopenTask(t, e)}
                  onStart={(t, e) => handleStartTask(t, e)}
                  onEdit={(t, e) => handleOpenEditModal(t, e)}
                  onDelete={(t, e) => handleDeleteTask(t, e)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Task Creation / Edit Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        initialTask={editingTask}
        roadmapTemplate={roadmapTemplate}
      />

      {/* Task Detail Drawer */}
      <TaskDetailDrawer
        task={selectedTask}
        roadmapTemplate={roadmapTemplate}
        onClose={() => setSelectedTask(null)}
        onStart={handleStartTask}
        onComplete={handleCompleteTask}
        onReopen={handleReopenTask}
        onEdit={(t) => {
          setSelectedTask(null);
          handleOpenEditModal(t);
        }}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
