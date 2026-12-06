import { AlertTriangle, Loader2 } from "lucide-react";
import type { Task, TaskCategory } from "../../types/task";
import { Button } from "../ui/Button";
import { TaskEmptyState } from "./TaskEmptyState";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  categories: TaskCategory[];
  isLoading: boolean;
  loadError: string | null;
  hasActiveFilters: boolean;
  onRetry: () => void;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onAddTask: () => void;
  onResetFilters: () => void;
}

export function TaskList({
  tasks,
  categories,
  isLoading,
  loadError,
  hasActiveFilters,
  onRetry,
  onToggleComplete,
  onEdit,
  onDelete,
  onAddTask,
  onResetFilters,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center justify-center gap-2.5 rounded-[var(--radius)] border border-border bg-card px-6 py-10 text-sm text-muted-foreground"
      >
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        <span>Memuat daftar tugas...</span>
      </div>
    );
  }

  if (loadError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center rounded-[var(--radius)] border border-destructive/40 bg-card px-6 py-10 text-center"
      >
        <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
        <p className="mt-2.5 text-sm font-medium text-foreground">{loadError}</p>
        <Button variant="secondary" onClick={onRetry} className="mt-4">
          Coba lagi
        </Button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <TaskEmptyState
        variant={hasActiveFilters ? "not-found" : "empty"}
        onAddTask={onAddTask}
        onResetFilters={onResetFilters}
      />
    );
  }

  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  return (
    <section aria-label="Daftar tugas">
      <ul className="divide-y divide-border rounded-[var(--radius)] border border-border bg-card">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            category={task.categoryId ? categoryMap.get(task.categoryId) : undefined}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}
