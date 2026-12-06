import { useEffect, useState, type FormEvent } from "react";
import type {
  Task,
  TaskCategory,
  TaskFormData,
  TaskPriority,
} from "../../types/task";
import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";
import { Input, Textarea } from "../ui/Input";
import { Select } from "../ui/Select";

interface TaskFormDialogProps {
  open: boolean;
  task: Task | null;
  categories: TaskCategory[];
  defaultCategoryId?: string | null;
  defaultDueDate?: string | null;
  onClose: () => void;
  onSubmit: (data: TaskFormData, existingTaskId?: string) => Promise<boolean>;
}

export function TaskFormDialog({
  open,
  task,
  categories,
  defaultCategoryId = null,
  defaultDueDate = null,
  onClose,
  onSubmit,
}: TaskFormDialogProps) {
  const isEditing = Boolean(task);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState<string>("");

  const [titleError, setTitleError] = useState<string | null>(null);
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showDiscardWarning, setShowDiscardWarning] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCategoryId(task.categoryId ?? "");
      setPriority(task.priority);
      setDueDate(task.dueDate ?? "");
    } else {
      setTitle("");
      setDescription("");
      setCategoryId(defaultCategoryId ?? "");
      setPriority("medium");
      setDueDate(defaultDueDate ?? "");
    }
    setTitleError(null);
    setDescriptionError(null);
    setIsSaving(false);
    setShowDiscardWarning(false);
  }, [open, task, defaultCategoryId, defaultDueDate]);

  const initialValues = {
    title: task ? task.title : "",
    description: task ? task.description : "",
    categoryId: task ? (task.categoryId ?? "") : (defaultCategoryId ?? ""),
    priority: task ? task.priority : "medium",
    dueDate: task ? (task.dueDate ?? "") : (defaultDueDate ?? ""),
  };

  const hasUnsavedChanges =
    title !== initialValues.title ||
    description !== initialValues.description ||
    categoryId !== initialValues.categoryId ||
    priority !== initialValues.priority ||
    dueDate !== initialValues.dueDate;

  const requestClose = () => {
    if (isSaving) return;
    if (hasUnsavedChanges && !showDiscardWarning) {
      setShowDiscardWarning(true);
      return;
    }
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();

    let valid = true;
    if (!trimmedTitle) {
      setTitleError("Judul tugas wajib diisi.");
      valid = false;
    } else if (trimmedTitle.length > 120) {
      setTitleError("Judul tugas maksimal 120 karakter.");
      valid = false;
    } else {
      setTitleError(null);
    }

    if (trimmedDesc.length > 1000) {
      setDescriptionError("Deskripsi maksimal 1.000 karakter.");
      valid = false;
    } else {
      setDescriptionError(null);
    }

    if (!valid) return;

    setIsSaving(true);
    const ok = await onSubmit(
      {
        title: trimmedTitle,
        description: trimmedDesc,
        categoryId: categoryId || null,
        priority,
        dueDate: dueDate || null,
      },
      task?.id
    );
    setIsSaving(false);

    if (ok) {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={requestClose}
      title={isEditing ? "Edit tugas" : "Tambah tugas"}
      description={
        isEditing
          ? "Ubah detail tugas lalu simpan perubahan."
          : "Isi judul tugas dan detail pendukung bila diperlukan."
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {showDiscardWarning && (
          <div
            role="alert"
            className="rounded-[var(--radius)] border border-destructive/40 bg-destructive/10 p-3 text-sm"
          >
            <p className="font-medium text-foreground">
              Ada perubahan yang belum disimpan. Yakin ingin menutup formulir?
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={onClose}
              >
                Buang perubahan
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowDiscardWarning(false)}
              >
                Lanjut mengedit
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="task-title" className="text-sm font-medium">
              Judul <span className="text-destructive">*</span>
            </label>
            <span className="text-xs tabular-nums text-muted-foreground">
              {title.trim().length}/120
            </span>
          </div>
          <Input
            id="task-title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (titleError) setTitleError(null);
            }}
            placeholder="Contoh: Kumpulkan laporan praktikum"
            maxLength={125}
            hasError={Boolean(titleError)}
            disabled={isSaving}
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? "task-title-error" : undefined}
          />
          {titleError && (
            <p id="task-title-error" className="text-xs text-destructive" role="alert">
              {titleError}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="task-description" className="text-sm font-medium">
              Deskripsi
            </label>
            <span className="text-xs tabular-nums text-muted-foreground">
              {description.length}/1000
            </span>
          </div>
          <Textarea
            id="task-description"
            rows={3}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (descriptionError) setDescriptionError(null);
            }}
            placeholder="Catatan tambahan (opsional)"
            maxLength={1005}
            hasError={Boolean(descriptionError)}
            disabled={isSaving}
            aria-invalid={Boolean(descriptionError)}
            aria-describedby={
              descriptionError ? "task-description-error" : undefined
            }
          />
          {descriptionError && (
            <p
              id="task-description-error"
              className="text-xs text-destructive"
              role="alert"
            >
              {descriptionError}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="task-category" className="text-sm font-medium">
              Kategori
            </label>
            <Select
              id="task-category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              disabled={isSaving}
            >
              <option value="">Tanpa kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="task-priority" className="text-sm font-medium">
              Prioritas
            </label>
            <Select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              disabled={isSaving}
            >
              <option value="low">Rendah</option>
              <option value="medium">Sedang</option>
              <option value="high">Tinggi</option>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="task-due-date" className="text-sm font-medium">
              Tenggat
            </label>
            {dueDate && (
              <button
                type="button"
                onClick={() => setDueDate("")}
                className="text-xs text-primary hover:underline cursor-pointer"
              >
                Hapus tanggal
              </button>
            )}
          </div>
          <Input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            disabled={isSaving}
          />
        </div>

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            onClick={requestClose}
            disabled={isSaving}
          >
            Batal
          </Button>
          <Button type="submit" variant="primary" disabled={isSaving}>
            {isSaving
              ? "Menyimpan..."
              : isEditing
              ? "Simpan perubahan"
              : "Simpan tugas"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
