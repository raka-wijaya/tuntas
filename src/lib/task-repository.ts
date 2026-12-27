import {
  loadCategories,
  loadTasks,
  saveCategories,
  saveTasks,
} from "./storage";
import { isSupabaseConfigured, supabase } from "./supabase";
import type { Task, TaskCategory, TaskPriority } from "../types/task";

interface TaskRow {
  id: string;
  title: string;
  description: string;
  category_id: string | null;
  priority: TaskPriority;
  due_date: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

interface CategoryRow {
  id: string;
  name: string;
  color: string;
}

function mapRowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    categoryId: row.category_id,
    priority: row.priority,
    dueDate: row.due_date,
    completed: row.completed,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapTaskToRow(task: Task): TaskRow {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    category_id: task.categoryId,
    priority: task.priority,
    due_date: task.dueDate,
    completed: task.completed,
    created_at: task.createdAt,
    updated_at: task.updatedAt,
  };
}

export async function fetchAllData(): Promise<{
  tasks: Task[];
  categories: TaskCategory[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      tasks: loadTasks(),
      categories: loadCategories(),
    };
  }

  const [tasksResult, categoriesResult] = await Promise.all([
    supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("categories")
      .select("id, name, color")
      .order("created_at", { ascending: true }),
  ]);

  if (tasksResult.error) {
    throw new Error(`Gagal memuat tugas dari Supabase: ${tasksResult.error.message}`);
  }
  if (categoriesResult.error) {
    throw new Error(
      `Gagal memuat kategori dari Supabase: ${categoriesResult.error.message}`
    );
  }

  return {
    tasks: (tasksResult.data as TaskRow[]).map(mapRowToTask),
    categories: categoriesResult.data as CategoryRow[],
  };
}

export async function createTaskRecord(
  task: Task,
  nextLocalTasks: Task[]
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    saveTasks(nextLocalTasks);
    return;
  }

  const { error } = await supabase.from("tasks").insert(mapTaskToRow(task));
  if (error) {
    throw new Error(`Gagal menyimpan tugas ke Supabase: ${error.message}`);
  }
}

export async function updateTaskRecord(
  task: Task,
  nextLocalTasks: Task[]
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    saveTasks(nextLocalTasks);
    return;
  }

  const { error } = await supabase
    .from("tasks")
    .update({
      title: task.title,
      description: task.description,
      category_id: task.categoryId,
      priority: task.priority,
      due_date: task.dueDate,
      completed: task.completed,
      updated_at: task.updatedAt,
    })
    .eq("id", task.id);

  if (error) {
    throw new Error(`Gagal memperbarui tugas di Supabase: ${error.message}`);
  }
}

export async function deleteTaskRecord(
  taskId: string,
  nextLocalTasks: Task[]
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    saveTasks(nextLocalTasks);
    return;
  }

  const { error } = await supabase.from("tasks").delete().eq("id", taskId);
  if (error) {
    throw new Error(`Gagal menghapus tugas dari Supabase: ${error.message}`);
  }
}

export async function createCategoryRecord(
  category: TaskCategory,
  nextLocalCategories: TaskCategory[]
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    saveCategories(nextLocalCategories);
    return;
  }

  const { error } = await supabase.from("categories").insert({
    id: category.id,
    name: category.name,
    color: category.color,
  });

  if (error) {
    throw new Error(`Gagal menyimpan kategori ke Supabase: ${error.message}`);
  }
}
