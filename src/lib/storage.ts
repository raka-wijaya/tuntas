import type { Task, TaskCategory } from "../types/task";

const TASKS_STORAGE_KEY = "tuntas_tasks_v1";
const CATEGORIES_STORAGE_KEY = "tuntas_categories_v1";
const THEME_STORAGE_KEY = "tuntas_theme_v1";

export const DEFAULT_CATEGORIES: TaskCategory[] = [
  { id: "pribadi", name: "Pribadi", color: "#6d28d9" },
  { id: "kuliah", name: "Kuliah", color: "#0284c7" },
  { id: "pekerjaan", name: "Pekerjaan", color: "#059669" },
];

export const CATEGORY_COLOR_PALETTE = [
  "#6d28d9",
  "#0284c7",
  "#059669",
  "#d97706",
  "#dc2626",
  "#4f46e5",
];

export type ThemeMode = "light" | "dark";

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error("Format data tugas tidak valid.");
    }
    return parsed as Task[];
  } catch {
    throw new Error("Gagal membaca daftar tugas dari penyimpanan lokal.");
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    throw new Error(
      "Gagal menyimpan perubahan ke penyimpanan lokal. Periksa kapasitas penyimpanan peramban."
    );
  }
}

export function loadCategories(): TaskCategory[] {
  try {
    const raw = window.localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) return DEFAULT_CATEGORIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_CATEGORIES;
    return parsed as TaskCategory[];
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export function saveCategories(categories: TaskCategory[]): void {
  try {
    window.localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  } catch {
    throw new Error("Gagal menyimpan kategori ke penyimpanan lokal.");
  }
}

export function loadTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // Ignore storage read errors for theme preference
  }
  return "light";
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors for theme preference
  }
}
