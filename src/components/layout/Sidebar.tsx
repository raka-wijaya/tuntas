import { useState, type FormEvent } from "react";
import {
  Calendar,
  CalendarClock,
  CheckCircle2,
  ListChecks,
  ListTodo,
  Plus,
  X,
} from "lucide-react";
import type { NavigationView, TaskCategory } from "../../types/task";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

interface SidebarProps {
  navView: NavigationView;
  onSelectNavView: (view: NavigationView) => void;
  navCounts: Record<NavigationView, number>;
  categories: TaskCategory[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onAddCategory: (name: string) => Promise<{ ok: boolean; error?: string }>;
  onNavigate?: () => void;
}

const NAV_ITEMS: {
  id: NavigationView;
  label: string;
  icon: typeof ListTodo;
}[] = [
  { id: "all", label: "Semua tugas", icon: ListTodo },
  { id: "today", label: "Hari ini", icon: Calendar },
  { id: "upcoming", label: "Akan datang", icon: CalendarClock },
  { id: "completed", label: "Selesai", icon: CheckCircle2 },
];

export function Sidebar({
  navView,
  onSelectNavView,
  navCounts,
  categories,
  selectedCategoryId,
  onSelectCategory,
  onAddCategory,
  onNavigate,
}: SidebarProps) {
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryError, setCategoryError] = useState<string | null>(null);

  const [isSavingCategory, setIsSavingCategory] = useState(false);

  const handleCategorySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSavingCategory) return;
    setIsSavingCategory(true);
    const result = await onAddCategory(newCategoryName);
    setIsSavingCategory(false);
    if (!result.ok) {
      setCategoryError(result.error ?? "Gagal menambah kategori.");
      return;
    }
    setNewCategoryName("");
    setCategoryError(null);
    setIsAddingCategory(false);
  };

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 px-4 py-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-sidebar-primary text-sidebar-primary-foreground">
          <ListChecks className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <span className="text-lg font-bold tracking-tight">Tuntas</span>
      </div>

      <nav aria-label="Navigasi utama" className="px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = navView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNavView(item.id);
                onNavigate?.();
              }}
              aria-current={isActive ? "page" : undefined}
              className={`flex w-full min-h-[44px] lg:min-h-0 lg:h-9 items-center justify-between rounded-[var(--radius)] px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring cursor-pointer ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/85 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-sidebar-primary" : "text-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">
                {navCounts[item.id]}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-sidebar-border px-3 pt-4 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between px-2 mb-2">
          <h2 className="text-[13px] font-semibold text-sidebar-foreground/80">
            Kategori
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setIsAddingCategory((prev) => !prev);
              setCategoryError(null);
            }}
            aria-label={isAddingCategory ? "Batal tambah kategori" : "Tambah kategori"}
            className="h-8 w-8 min-h-0 min-w-0 text-muted-foreground hover:text-sidebar-foreground"
          >
            {isAddingCategory ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>

        {isAddingCategory && (
          <form onSubmit={handleCategorySubmit} className="mb-3 px-1 space-y-1.5">
            <label htmlFor="new-category-input" className="sr-only">
              Nama kategori baru
            </label>
            <div className="flex gap-1.5">
              <Input
                id="new-category-input"
                value={newCategoryName}
                onChange={(e) => {
                  setNewCategoryName(e.target.value);
                  if (categoryError) setCategoryError(null);
                }}
                placeholder="Nama kategori..."
                maxLength={30}
                hasError={Boolean(categoryError)}
                className="h-8 text-xs"
                autoFocus
              />
              <Button
                type="submit"
                variant="secondary"
                size="sm"
                disabled={isSavingCategory}
                className="h-8 px-2.5 text-xs shrink-0"
              >
                {isSavingCategory ? "..." : "Tambah"}
              </Button>
            </div>
            {categoryError && (
              <p className="text-xs text-destructive" role="alert">
                {categoryError}
              </p>
            )}
          </form>
        )}

        <ul className="space-y-1" aria-label="Filter kategori">
          <li>
            <button
              type="button"
              onClick={() => {
                onSelectCategory(null);
                onNavigate?.();
              }}
              className={`flex w-full min-h-[44px] lg:min-h-0 lg:h-8.5 items-center gap-2.5 rounded-[var(--radius)] px-3 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring cursor-pointer ${
                selectedCategoryId === null
                  ? "bg-sidebar-accent/70 font-medium text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent/40"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full bg-muted-foreground/50 shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">Semua kategori</span>
            </button>
          </li>
          {categories.map((category) => {
            const isSelected = selectedCategoryId === category.id;
            return (
              <li key={category.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(isSelected ? null : category.id);
                    onNavigate?.();
                  }}
                  aria-pressed={isSelected}
                  className={`flex w-full min-h-[44px] lg:min-h-0 lg:h-8.5 items-center gap-2.5 rounded-[var(--radius)] px-3 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring cursor-pointer ${
                    isSelected
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/40"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: category.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{category.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
