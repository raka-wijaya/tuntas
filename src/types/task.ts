export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description: string;
  categoryId: string | null;
  priority: TaskPriority;
  dueDate: string | null; // Format YYYY-MM-DD
  completed: boolean;
  createdAt: string; // ISO date-time
  updatedAt: string; // ISO date-time
}

export interface TaskCategory {
  id: string;
  name: string;
  color: string;
}

export type NavigationView = "all" | "today" | "upcoming" | "completed";
export type StatusFilter = "all" | "active" | "completed";
export type SortOption = "dueDate" | "priority" | "createdAt";

export interface TaskFormData {
  title: string;
  description: string;
  categoryId: string | null;
  priority: TaskPriority;
  dueDate: string | null;
}
