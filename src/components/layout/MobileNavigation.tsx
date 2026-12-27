import {
  Calendar,
  CalendarClock,
  CheckCircle2,
  ListChecks,
  ListTodo,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import type { ThemeMode } from "../../lib/storage";
import type { NavigationView, TaskCategory } from "../../types/task";
import { Button } from "../ui/Button";
import { Sidebar } from "./Sidebar";

interface MobileNavigationProps {
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  navView: NavigationView;
  onSelectNavView: (view: NavigationView) => void;
  navCounts: Record<NavigationView, number>;
  categories: TaskCategory[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onAddCategory: (name: string) => Promise<{ ok: boolean; error?: string }>;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const MOBILE_NAV_ITEMS: {
  id: NavigationView;
  label: string;
  icon: typeof ListTodo;
}[] = [
  { id: "all", label: "Semua", icon: ListTodo },
  { id: "today", label: "Hari ini", icon: Calendar },
  { id: "upcoming", label: "Akan datang", icon: CalendarClock },
  { id: "completed", label: "Selesai", icon: CheckCircle2 },
];

export function MobileNavigation({
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  navView,
  onSelectNavView,
  navCounts,
  categories,
  selectedCategoryId,
  onSelectCategory,
  onAddCategory,
  theme,
  onToggleTheme,
}: MobileNavigationProps) {
  return (
    <>
      <div className="flex items-center justify-between border-b border-border bg-sidebar px-4 py-2.5 lg:hidden">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenDrawer}
            aria-label="Buka menu navigasi"
            aria-expanded={drawerOpen}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-[var(--radius)] bg-primary text-primary-foreground">
              <ListChecks className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base font-bold tracking-tight">Tuntas</span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
          }
        >
          {theme === "dark" ? (
            <Sun className="h-4.5 w-4.5" />
          ) : (
            <Moon className="h-4.5 w-4.5" />
          )}
        </Button>
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <div
            className="fixed inset-0 bg-foreground/25 backdrop-blur-[2px]"
            onClick={onCloseDrawer}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-[264px] max-w-[82vw] flex-col border-r border-sidebar-border bg-sidebar shadow-lg">
            <div className="absolute right-2 top-3 z-20">
              <Button
                variant="ghost"
                size="icon"
                onClick={onCloseDrawer}
                aria-label="Tutup menu navigasi"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Sidebar
              navView={navView}
              onSelectNavView={onSelectNavView}
              navCounts={navCounts}
              categories={categories}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={onSelectCategory}
              onAddCategory={onAddCategory}
              onNavigate={onCloseDrawer}
            />
          </div>
        </div>
      )}

      <nav
        aria-label="Navigasi cepat ponsel"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border bg-card/95 backdrop-blur-xs px-2 py-1 md:hidden"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = navView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNavView(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-0.5 rounded-[var(--radius)] px-2 py-1 text-[11px] font-medium transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
