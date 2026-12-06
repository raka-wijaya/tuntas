import { Moon, Plus, Sun } from "lucide-react";
import type { ThemeMode } from "../../lib/storage";
import { formatHeaderDate, NAV_TITLES } from "../../lib/task-utils";
import type { NavigationView, TaskCategory } from "../../types/task";
import { Button } from "../ui/Button";

interface PageHeaderProps {
  navView: NavigationView;
  selectedCategory: TaskCategory | null;
  onClearCategory: () => void;
  onAddTask: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  summary: {
    activeCount: number;
    completedCount: number;
    dueTodayCount: number;
  };
}

export function PageHeader({
  navView,
  selectedCategory,
  onClearCategory,
  onAddTask,
  theme,
  onToggleTheme,
  summary,
}: PageHeaderProps) {
  const title = NAV_TITLES[navView];
  const todayLabel = formatHeaderDate();

  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight leading-tight text-foreground">
              {title}
            </h1>
            {selectedCategory && (
              <button
                type="button"
                onClick={onClearCategory}
                title="Klik untuk menghapus filter kategori"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:bg-muted transition-colors duration-150 cursor-pointer"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: selectedCategory.color }}
                  aria-hidden="true"
                />
                <span>{selectedCategory.name}</span>
                <span aria-hidden="true" className="text-muted-foreground">
                  ×
                </span>
              </button>
            )}
          </div>
          <p className="mt-1 text-[13px] text-muted-foreground capitalize">
            {todayLabel}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            className="hidden lg:inline-flex"
          >
            {theme === "dark" ? (
              <Sun className="h-4.5 w-4.5" />
            ) : (
              <Moon className="h-4.5 w-4.5" />
            )}
          </Button>
          <Button variant="primary" onClick={onAddTask}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah tugas</span>
          </Button>
        </div>
      </div>

      <div
        aria-label="Ringkasan tugas"
        className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-y border-border/80 py-2.5 text-[13px] text-muted-foreground"
      >
        <span>
          <strong className="font-semibold tabular-nums text-foreground">
            {summary.activeCount}
          </strong>{" "}
          aktif
        </span>
        <span aria-hidden="true" className="text-border">
          •
        </span>
        <span>
          <strong className="font-semibold tabular-nums text-foreground">
            {summary.dueTodayCount}
          </strong>{" "}
          tenggat hari ini
        </span>
        <span aria-hidden="true" className="text-border">
          •
        </span>
        <span>
          <strong className="font-semibold tabular-nums text-foreground">
            {summary.completedCount}
          </strong>{" "}
          selesai
        </span>
      </div>
    </header>
  );
}
