import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";
import { AppShell } from "./components/layout/AppShell";
import { MobileNavigation } from "./components/layout/MobileNavigation";
import { PageHeader } from "./components/layout/PageHeader";
import { Sidebar } from "./components/layout/Sidebar";
import { TaskDeleteDialog } from "./components/tasks/TaskDeleteDialog";
import { TaskFormDialog } from "./components/tasks/TaskFormDialog";
import { TaskList } from "./components/tasks/TaskList";
import { TaskQuickAdd } from "./components/tasks/TaskQuickAdd";
import { TaskToolbar } from "./components/tasks/TaskToolbar";
import { useTasks } from "./hooks/useTasks";
import { loadTheme, saveTheme, type ThemeMode } from "./lib/storage";
import { getTodayDateString } from "./lib/task-utils";
import type { Task, TaskFormData } from "./types/task";

export function App() {
  const {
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
  } = useTasks();

  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId]
  );

  const openAddDialog = () => {
    setEditingTask(null);
    setFormDialogOpen(true);
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setFormDialogOpen(true);
  };

  const handleFormSubmit = async (
    data: TaskFormData,
    existingTaskId?: string
  ): Promise<boolean> => {
    if (existingTaskId) {
      return updateTask(existingTaskId, data);
    }
    return addTask(data);
  };

  return (
    <>
      <AppShell
        sidebar={
          <Sidebar
            navView={navView}
            onSelectNavView={setNavView}
            navCounts={navCounts}
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
            onAddCategory={addCategory}
          />
        }
        mobileNav={
          <MobileNavigation
            drawerOpen={drawerOpen}
            onOpenDrawer={() => setDrawerOpen(true)}
            onCloseDrawer={() => setDrawerOpen(false)}
            navView={navView}
            onSelectNavView={setNavView}
            navCounts={navCounts}
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
            onAddCategory={addCategory}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        }
      >
        <PageHeader
          navView={navView}
          selectedCategory={selectedCategory}
          onClearCategory={() => setSelectedCategoryId(null)}
          onAddTask={openAddDialog}
          theme={theme}
          onToggleTheme={toggleTheme}
          summary={summary}
        />

        <TaskQuickAdd
          navView={navView}
          selectedCategoryId={selectedCategoryId}
          onQuickAdd={addTask}
        />

        <TaskToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <TaskList
          tasks={filteredTasks}
          categories={categories}
          isLoading={isLoading}
          loadError={loadError}
          hasActiveFilters={hasActiveFilters}
          onRetry={reloadData}
          onToggleComplete={toggleTaskCompleted}
          onEdit={openEditDialog}
          onDelete={setDeletingTask}
          onAddTask={openAddDialog}
          onResetFilters={resetFilters}
        />
      </AppShell>

      <TaskFormDialog
        open={formDialogOpen}
        task={editingTask}
        categories={categories}
        defaultCategoryId={selectedCategoryId}
        defaultDueDate={navView === "today" ? getTodayDateString() : null}
        onClose={() => {
          setFormDialogOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleFormSubmit}
      />

      <TaskDeleteDialog
        task={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={deleteTask}
      />

      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-16 right-4 z-50 md:bottom-5 md:right-5"
      >
        {feedback && (
          <div
            role={feedback.type === "error" ? "alert" : "status"}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-[var(--radius)] border px-3.5 py-2.5 text-sm shadow-md ${
              feedback.type === "error"
                ? "border-destructive/40 bg-card text-destructive"
                : "border-border bg-card text-foreground"
            }`}
          >
            {feedback.type === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
            )}
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={clearFeedback}
              aria-label="Tutup pemberitahuan"
              className="ml-1 rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
