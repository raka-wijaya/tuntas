import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Flag,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  formatDueDateLabel,
  isTaskOverdue,
  PRIORITY_LABELS,
} from "../../lib/task-utils";
import type { Task, TaskCategory, TaskPriority } from "../../types/task";
import { Button } from "../ui/Button";
import { Checkbox } from "../ui/Checkbox";

interface TaskItemProps {
  task: Task;
  category: TaskCategory | undefined;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const PRIORITY_STYLE: Record<TaskPriority, string> = {
  high: "text-destructive bg-destructive/10 border-destructive/25",
  medium: "text-primary bg-primary/10 border-primary/25",
  low: "text-muted-foreground bg-muted border-border",
};

export function TaskItem({
  task,
  category,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const overdue = isTaskOverdue(task.dueDate, task.completed);

  return (
    <li
      className={`group flex items-start gap-3 px-3 py-3 sm:px-4 transition-colors duration-150 hover:bg-muted/45 ${
        task.completed ? "opacity-75" : ""
      }`}
    >
      <div className="pt-0.5 shrink-0">
        <Checkbox
          id={`task-check-${task.id}`}
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          ariaLabel={
            task.completed
              ? `Aktifkan kembali tugas "${task.title}"`
              : `Tandai tugas "${task.title}" selesai`
          }
        />
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span
            className={`text-[15px] font-medium leading-snug break-words ${
              task.completed
                ? "line-through decoration-1 text-muted-foreground"
                : "text-foreground"
            }`}
          >
            {task.title}
          </span>
        </div>

        {task.description && (
          <p
            className={`text-[13px] leading-relaxed break-words line-clamp-2 ${
              task.completed ? "text-muted-foreground/80" : "text-muted-foreground"
            }`}
          >
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
          {category && (
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-border bg-secondary/70 px-2 py-0.5 text-secondary-foreground">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: category.color }}
                aria-hidden="true"
              />
              <span>{category.name}</span>
            </span>
          )}

          <span
            className={`inline-flex items-center gap-1 rounded-[var(--radius)] border px-2 py-0.5 font-medium ${
              PRIORITY_STYLE[task.priority]
            }`}
          >
            <Flag className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Prioritas {PRIORITY_LABELS[task.priority]}</span>
          </span>

          {task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 text-xs ${
                overdue
                  ? "font-medium text-destructive"
                  : "text-muted-foreground"
              }`}
            >
              {overdue ? (
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {formatDueDateLabel(task.dueDate)}
                {overdue ? " (Terlambat)" : ""}
              </span>
            </span>
          )}
        </div>
      </div>

      <div ref={menuContainerRef} className="relative shrink-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={`Tindakan untuk "${task.title}"`}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="text-muted-foreground hover:text-foreground"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>

        {menuOpen && (
          <div
            role="menu"
            aria-label={`Menu tindakan ${task.title}`}
            className="absolute right-0 top-full z-20 mt-1 w-40 rounded-[var(--radius)] border border-border bg-popover p-1 text-popover-foreground shadow-md"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onEdit(task);
              }}
              className="flex w-full items-center gap-2 rounded-[calc(var(--radius)-4px)] px-2.5 py-2 text-left text-sm hover:bg-muted transition-colors duration-150 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onDelete(task);
              }}
              className="flex w-full items-center gap-2 rounded-[calc(var(--radius)-4px)] px-2.5 py-2 text-left text-sm text-destructive hover:bg-destructive/10 transition-colors duration-150 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hapus</span>
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
