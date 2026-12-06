import { useState } from "react";
import type { Task } from "../../types/task";
import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";

interface TaskDeleteDialogProps {
  task: Task | null;
  onClose: () => void;
  onConfirm: (taskId: string) => Promise<boolean>;
}

export function TaskDeleteDialog({
  task,
  onClose,
  onConfirm,
}: TaskDeleteDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    if (!task) return;
    setIsDeleting(true);
    const ok = await onConfirm(task.id);
    setIsDeleting(false);
    if (ok) {
      onClose();
    }
  };

  return (
    <Dialog
      open={Boolean(task)}
      onClose={() => {
        if (!isDeleting) onClose();
      }}
      title="Hapus tugas?"
      maxWidthClass="md:max-w-[440px]"
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-foreground">
          Tugas{" "}
          <strong className="font-semibold">"{task?.title ?? ""}"</strong> akan
          dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.
        </p>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Batal
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? "Menghapus..." : "Hapus tugas"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
