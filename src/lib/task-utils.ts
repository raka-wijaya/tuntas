import type {
  NavigationView,
  SortOption,
  StatusFilter,
  Task,
  TaskPriority,
} from "../types/task";

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Rendah",
  medium: "Sedang",
  high: "Tinggi",
};

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const NAV_TITLES: Record<NavigationView, string> = {
  all: "Semua tugas",
  today: "Hari ini",
  upcoming: "Akan datang",
  completed: "Selesai",
};

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getOffsetDateString(offsetDays: number): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseCalendarDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatHeaderDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatDueDateLabel(dateStr: string): string {
  const today = getTodayDateString();
  const tomorrow = getOffsetDateString(1);
  const yesterday = getOffsetDateString(-1);

  if (dateStr === today) return "Hari ini";
  if (dateStr === tomorrow) return "Besok";
  if (dateStr === yesterday) return "Kemarin";

  const date = parseCalendarDate(dateStr);
  const currentYear = new Date().getFullYear();
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    ...(date.getFullYear() !== currentYear ? { year: "numeric" } : {}),
  }).format(date);
}

export function isTaskOverdue(dueDate: string | null, completed: boolean): boolean {
  if (!dueDate || completed) return false;
  return dueDate < getTodayDateString();
}

export interface FilterTasksParams {
  tasks: Task[];
  navView: NavigationView;
  selectedCategoryId: string | null;
  statusFilter: StatusFilter;
  searchQuery: string;
  sortBy: SortOption;
}

export function filterAndSortTasks({
  tasks,
  navView,
  selectedCategoryId,
  statusFilter,
  searchQuery,
  sortBy,
}: FilterTasksParams): Task[] {
  const today = getTodayDateString();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (navView === "today" && task.dueDate !== today) {
      return false;
    }
    if (
      navView === "upcoming" &&
      (task.completed || (task.dueDate !== null && task.dueDate <= today))
    ) {
      return false;
    }
    if (navView === "completed" && !task.completed) {
      return false;
    }

    if (selectedCategoryId && task.categoryId !== selectedCategoryId) {
      return false;
    }

    if (statusFilter === "active" && task.completed) {
      return false;
    }
    if (statusFilter === "completed" && !task.completed) {
      return false;
    }

    if (normalizedQuery) {
      const inTitle = task.title.toLowerCase().includes(normalizedQuery);
      const inDescription = task.description.toLowerCase().includes(normalizedQuery);
      if (!inTitle && !inDescription) {
        return false;
      }
    }

    return true;
  });

  return filtered.sort((a, b) => {
    if (sortBy === "dueDate") {
      if (a.dueDate && b.dueDate) {
        const cmp = a.dueDate.localeCompare(b.dueDate);
        if (cmp !== 0) return cmp;
      } else if (a.dueDate && !b.dueDate) {
        return -1;
      } else if (!a.dueDate && b.dueDate) {
        return 1;
      }
      return b.createdAt.localeCompare(a.createdAt);
    }

    if (sortBy === "priority") {
      const diff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (diff !== 0) return diff;
      if (a.dueDate && b.dueDate) {
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt.localeCompare(a.createdAt);
    }

    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
