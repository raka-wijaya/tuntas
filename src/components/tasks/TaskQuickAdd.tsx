import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { getTodayDateString } from "../../lib/task-utils";
import type { NavigationView, TaskFormData } from "../../types/task";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

interface TaskQuickAddProps {
  navView: NavigationView;
  selectedCategoryId: string | null;
  onQuickAdd: (data: TaskFormData) => Promise<boolean>;
}

export function TaskQuickAdd({
  navView,
  selectedCategoryId,
  onQuickAdd,
}: TaskQuickAddProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Judul tugas tidak boleh kosong.");
      return;
    }
    if (trimmed.length > 120) {
      setError("Judul tugas maksimal 120 karakter.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    const ok = await onQuickAdd({
      title: trimmed,
      description: "",
      categoryId: selectedCategoryId,
      priority: "medium",
      dueDate: navView === "today" ? getTodayDateString() : null,
    });
    setIsSubmitting(false);

    if (ok) {
      setTitle("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-1.5" noValidate>
      <div className="flex items-center gap-2">
        <label htmlFor="quick-add-task" className="sr-only">
          Tambah cepat tugas
        </label>
        <Input
          id="quick-add-task"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Tambah cepat tugas lalu tekan Enter..."
          maxLength={125}
          hasError={Boolean(error)}
          disabled={isSubmitting}
          aria-describedby={error ? "quick-add-error" : undefined}
        />
        <Button
          type="submit"
          variant="secondary"
          disabled={isSubmitting || !title.trim()}
          className="shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">
            {isSubmitting ? "Menyimpan..." : "Tambah"}
          </span>
        </Button>
      </div>
      {error && (
        <p id="quick-add-error" className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
