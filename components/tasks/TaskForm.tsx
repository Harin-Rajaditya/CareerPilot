import React, { useState, useEffect } from "react";
import { X, Calendar, Clock, Compass, Plus, Save, AlertCircle } from "lucide-react";
import {
  PreparationTask,
  TaskCategory,
  TaskPriority,
  TaskStatus,
  RoadmapTemplate,
} from "@/types";
import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  getTodayDateString,
  getAvailableRoadmapNodes,
  validateTaskInput,
} from "@/lib/tasks";

interface TaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: {
    title: string;
    description?: string;
    category: TaskCategory;
    priority: TaskPriority;
    status?: TaskStatus;
    dueDate?: string;
    estimatedMinutes?: number;
    roadmapNodeId?: string;
  }) => void;
  initialTask?: PreparationTask | null;
  roadmapTemplate?: RoadmapTemplate | null;
}

export function TaskForm({
  isOpen,
  onClose,
  onSubmit,
  initialTask,
  roadmapTemplate,
}: TaskFormProps): React.JSX.Element | null {
  const isEditing = Boolean(initialTask);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TaskCategory>("DSA");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState<string>("");
  const [estimatedMinutes, setEstimatedMinutes] = useState<string>("");
  const [roadmapNodeId, setRoadmapNodeId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title || "");
      setDescription(initialTask.description || "");
      setCategory(initialTask.category || "DSA");
      setPriority(initialTask.priority || "medium");
      setDueDate(initialTask.dueDate || "");
      setEstimatedMinutes(
        initialTask.estimatedMinutes ? String(initialTask.estimatedMinutes) : ""
      );
      setRoadmapNodeId(initialTask.roadmapNodeId || "");
    } else {
      setTitle("");
      setDescription("");
      setCategory("DSA");
      setPriority("medium");
      setDueDate("");
      setEstimatedMinutes("");
      setRoadmapNodeId("");
    }
    setErrorMessage(null);
  }, [initialTask, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const todayStr = getTodayDateString();
  const yesterdayStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getTodayDateString(d);
  })();
  const tomorrowStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return getTodayDateString(d);
  })();
  const in3DaysStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return getTodayDateString(d);
  })();

  const availableNodes = getAvailableRoadmapNodes(roadmapTemplate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedMinutes = estimatedMinutes ? parseInt(estimatedMinutes, 10) : undefined;
    const validation = validateTaskInput({
      title,
      estimatedMinutes: parsedMinutes,
      dueDate: dueDate || undefined,
    });

    if (!validation.valid) {
      setErrorMessage(validation.error || "Please check your inputs.");
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      category,
      priority,
      status: initialTask?.status || "pending",
      dueDate: dueDate || undefined,
      estimatedMinutes: parsedMinutes && parsedMinutes > 0 ? parsedMinutes : undefined,
      roadmapNodeId: roadmapNodeId || undefined,
    });

    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <div className="relative w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-2xl animate-in zoom-in-95 duration-150 my-8">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <h2
                id="task-form-title"
                className="text-lg font-bold text-text-darkest"
              >
                {isEditing ? "Edit Preparation Task" : "Create Preparation Task"}
              </h2>
              <p className="mt-0.5 text-xs text-text-secondary">
                {isEditing
                  ? "Update task details, effort estimates, or roadmap link."
                  : "Define an actionable preparation item to complete."}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close form"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-text-muted hover:bg-surface-secondary hover:text-text-darkest transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Validation Alert */}
            {errorMessage && (
              <div className="flex items-center gap-2 rounded-xl border border-danger/30 bg-danger-lightest p-3 text-xs text-danger">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Task Title */}
            <div>
              <label
                htmlFor="task-title"
                className="block text-xs font-semibold text-text-primary mb-1.5"
              >
                Task Title <span className="text-danger">*</span>
              </label>
              <input
                id="task-title"
                type="text"
                required
                maxLength={140}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="e.g. Solve 5 Array Problems on LeetCode"
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="task-desc"
                className="block text-xs font-semibold text-text-primary mb-1.5"
              >
                Description & Notes <span className="text-text-muted font-normal">(Optional)</span>
              </label>
              <textarea
                id="task-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Additional pattern notes, problem numbers, or reference URLs..."
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-none"
              />
            </div>

            {/* Category & Priority Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="task-category"
                  className="block text-xs font-semibold text-text-primary mb-1.5"
                >
                  Preparation Domain
                </label>
                <select
                  id="task-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TaskCategory)}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                >
                  {TASK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="task-priority"
                  className="block text-xs font-semibold text-text-primary mb-1.5"
                >
                  Priority Level
                </label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                >
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
            </div>

            {/* Due Date & Effort Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="task-duedate"
                  className="block text-xs font-semibold text-text-primary mb-1.5"
                >
                  Target Due Date
                </label>
                <input
                  id="task-duedate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                />
                <div className="mt-1.5 flex flex-wrap gap-1">
                  <button
                    type="button"
                    id="form-shortcut-yesterday"
                    onClick={() => setDueDate(yesterdayStr)}
                    className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-text-muted hover:text-accent cursor-pointer"
                  >
                    Yesterday
                  </button>
                  <button
                    type="button"
                    id="form-shortcut-today"
                    onClick={() => setDueDate(todayStr)}
                    className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-text-muted hover:text-accent cursor-pointer"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    id="form-shortcut-tomorrow"
                    onClick={() => setDueDate(tomorrowStr)}
                    className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-text-muted hover:text-accent cursor-pointer"
                  >
                    Tomorrow
                  </button>
                  <button
                    type="button"
                    onClick={() => setDueDate(in3DaysStr)}
                    className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-text-muted hover:text-accent cursor-pointer"
                  >
                    In 3 Days
                  </button>
                  {dueDate && (
                    <button
                      type="button"
                      onClick={() => setDueDate("")}
                      className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-danger hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="task-effort"
                  className="block text-xs font-semibold text-text-primary mb-1.5"
                >
                  Estimated Effort (Minutes)
                </label>
                <input
                  id="task-effort"
                  type="number"
                  min="0"
                  max="1440"
                  step="5"
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(e.target.value)}
                  placeholder="e.g. 45"
                  className="w-full rounded-xl border border-border bg-surface px-3 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {[30, 45, 60, 90].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setEstimatedMinutes(String(mins))}
                      className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-text-muted hover:text-accent cursor-pointer"
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Roadmap Association Dropdown */}
            {availableNodes.length > 0 && (
              <div>
                <label
                  htmlFor="task-roadmap"
                  className="block text-xs font-semibold text-text-primary mb-1.5"
                >
                  Roadmap Milestone Connection <span className="text-text-muted font-normal">(Optional)</span>
                </label>
                <select
                  id="task-roadmap"
                  value={roadmapNodeId}
                  onChange={(e) => setRoadmapNodeId(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                >
                  <option value="">No Roadmap Association</option>
                  {availableNodes.map((node) => (
                    <option key={node.id} value={node.id}>
                      Stage 0{node.stageNumber}: {node.stageTitle} → {node.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Submit / Cancel Actions */}
            <div className="pt-4 border-t border-border flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-surface-secondary transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2 text-xs font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-all cursor-pointer"
              >
                {isEditing ? (
                  <>
                    <Save className="h-3.5 w-3.5" />
                    <span>Save Changes</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    <span>Create Task</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
