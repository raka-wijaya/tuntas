import { useCallback, useEffect, useMemo, useState } from "react";
import { CATEGORY_COLOR_PALETTE } from "../lib/storage";
import {
  createCategoryRecord,
  createTaskRecord,
  deleteTaskRecord,
  fetchAllData,
  updateTaskRecord,
} from "../lib/task-repository";
import {
  filterAndSortTasks,
  generateId,
  getTodayDateString,
} from "../lib/task-utils";
import type {
  NavigationView,
  SortOption,
  StatusFilter,
  Task,
  TaskCategory,
  TaskFormData,
} from "../types/task";

export interface FeedbackMessage {
  id: number;
  type: "success" | "error";
  text: string;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<TaskCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);

  const [navView, setNavView] = useState<NavigationView>("all");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("dueDate");

  const showFeedback = useCallback(
    (type: "success" | "error", text: string) => {
      setFeedback({ id: Date.now(), type, text });
    },
    []
  );

  const clearFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => {
      setFeedback(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const reloadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await fetchAllData();
      setTasks(data.tasks);
      setCategories(data.categories);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat memuat tugas."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadData();
  }, [reloadData]);

  const addTask = useCallback(
    async (data: TaskFormData): Promise<boolean> => {
      const now = new Date().toISOString();
      const newTask: Task = {
        id: generateId(),
        title: data.title.trim(),
        description: data.description.trim(),
        categoryId: data.categoryId,
        priority: data.priority,
        dueDate: data.dueDate || null,
        completed: false,
        createdAt: now,
        updatedAt: now,
      };

      const nextTasks = [newTask, ...tasks];
      try {
        await createTaskRecord(newTask, nextTasks);
        setTasks(nextTasks);
        showFeedback("success", "Tugas berhasil ditambahkan.");
        return true;
      } catch (err) {
        showFeedback(
          "error",
          err instanceof Error ? err.message : "Gagal menyimpan tugas."
        );
        return false;
      }
    },
    [tasks, showFeedback]
  );

  const updateTask = useCallback(
    async (taskId: string, data: TaskFormData): Promise<boolean> => {
      const existing = tasks.find((t) => t.id === taskId);
      if (!existing) {
        showFeedback("error", "Tugas tidak ditemukan.");
        return false;
      }

      const updatedTask: Task = {
        ...existing,
        title: data.title.trim(),
        description: data.description.trim(),
        categoryId: data.categoryId,
        priority: data.priority,
        dueDate: data.dueDate || null,
        updatedAt: new Date().toISOString(),
      };

      const nextTasks = tasks.map((task) =>
        task.id === taskId ? updatedTask : task
      );

      try {
        await updateTaskRecord(updatedTask, nextTasks);
        setTasks(nextTasks);
        showFeedback("success", "Perubahan tugas tersimpan.");
        return true;
      } catch (err) {
        showFeedback(
          "error",
          err instanceof Error ? err.message : "Gagal memperbarui tugas."
        );
        return false;
      }
    },
    [tasks, showFeedback]
  );

  const toggleTaskCompleted = useCallback(
    async (taskId: string) => {
      const target = tasks.find((t) => t.id === taskId);
      if (!target) return;

      const nextCompleted = !target.completed;
      const updatedTask: Task = {
        ...target,
        completed: nextCompleted,
        updatedAt: new Date().toISOString(),
      };

      const nextTasks = tasks.map((task) =>
        task.id === taskId ? updatedTask : task
      );

      try {
        await updateTaskRecord(updatedTask, nextTasks);
        setTasks(nextTasks);
        showFeedback(
          "success",
          nextCompleted
            ? `"${target.title}" ditandai selesai.`
            : `"${target.title}" diaktifkan kembali.`
        );
      } catch (err) {
        showFeedback(
          "error",
          err instanceof Error ? err.message : "Gagal mengubah status tugas."
        );
      }
    },
    [tasks, showFeedback]
  );

  const deleteTask = useCallback(
    async (taskId: string): Promise<boolean> => {
      const target = tasks.find((t) => t.id === taskId);
      if (!target) return false;

      const nextTasks = tasks.filter((task) => task.id !== taskId);
      try {
        await deleteTaskRecord(taskId, nextTasks);
        setTasks(nextTasks);
        showFeedback("success", `Tugas "${target.title}" telah dihapus.`);
        return true;
      } catch (err) {
        showFeedback(
          "error",
          err instanceof Error ? err.message : "Gagal menghapus tugas."
        );
        return false;
      }
    },
    [tasks, showFeedback]
  );

  const addCategory = useCallback(
    async (
      name: string
    ): Promise<{ ok: boolean; error?: string; category?: TaskCategory }> => {
      const trimmed = name.trim();
      if (!trimmed) {
        return { ok: false, error: "Nama kategori tidak boleh kosong." };
      }
      if (trimmed.length > 30) {
        return { ok: false, error: "Nama kategori maksimal 30 karakter." };
      }
      const duplicate = categories.some(
        (c) => c.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) {
        return { ok: false, error: "Kategori dengan nama tersebut sudah ada." };
      }

      const color =
        CATEGORY_COLOR_PALETTE[categories.length % CATEGORY_COLOR_PALETTE.length];
      const newCategory: TaskCategory = {
        id: generateId(),
        name: trimmed,
        color,
      };
      const nextCategories = [...categories, newCategory];
      try {
        await createCategoryRecord(newCategory, nextCategories);
        setCategories(nextCategories);
        showFeedback("success", `Kategori "${trimmed}" ditambahkan.`);
        return { ok: true, category: newCategory };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error ? err.message : "Gagal menyimpan kategori.",
        };
      }
    },
    [categories, showFeedback]
  );

  const filteredTasks = useMemo(
    () =>
      filterAndSortTasks({
        tasks,
        navView,
        selectedCategoryId,
        statusFilter,
        searchQuery,
        sortBy,
      }),
    [tasks, navView, selectedCategoryId, statusFilter, searchQuery, sortBy]
  );

  const summary = useMemo(() => {
    const today = getTodayDateString();
    let activeCount = 0;
    let completedCount = 0;
    let dueTodayCount = 0;

    for (const task of tasks) {
      if (task.completed) {
        completedCount += 1;
      } else {
        activeCount += 1;
        if (task.dueDate === today) {
          dueTodayCount += 1;
        }
      }
    }

    return {
      activeCount,
      completedCount,
      dueTodayCount,
      totalCount: tasks.length,
    };
  }, [tasks]);

  const navCounts = useMemo(() => {
    const today = getTodayDateString();
    return {
      all: tasks.length,
      today: tasks.filter((t) => t.dueDate === today).length,
      upcoming: tasks.filter(
        (t) => !t.completed && (t.dueDate === null || t.dueDate > today)
      ).length,
      completed: tasks.filter((t) => t.completed).length,
    };
  }, [tasks]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || statusFilter !== "all" || selectedCategoryId !== null
  );

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    setStatusFilter("all");
    setSelectedCategoryId(null);
  }, []);

  return {
    tasks,
    filteredTasks,
    categories,
    isLoading,
    loadError,
    feedback,
    clearFeedback,
    reloadData,
    navView,
    setNavView,
    selectedCategoryId,
    setSelectedCategoryId,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    summary,
    navCounts,
    hasActiveFilters,
    resetFilters,
    addTask,
    updateTask,
    toggleTaskCompleted,
    deleteTask,
    addCategory,
  };
}
