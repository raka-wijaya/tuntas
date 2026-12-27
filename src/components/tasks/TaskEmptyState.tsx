import { ClipboardList, SearchX } from "lucide-react";
import { Button } from "../ui/Button";

interface TaskEmptyStateProps {
  variant: "empty" | "not-found";
  onAddTask: () => void;
  onResetFilters: () => void;
}

export function TaskEmptyState({
  variant,
  onAddTask,
  onResetFilters,
}: TaskEmptyStateProps) {
  if (variant === "not-found") {
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-border bg-card px-6 py-9 text-center">
        <SearchX
          className="h-9 w-9 text-muted-foreground/70 stroke-[1.5]"
          aria-hidden="true"
        />
        <h2 className="mt-3 text-base font-semibold text-foreground">
          Tugas tidak ditemukan
        </h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Tidak ada tugas yang sesuai dengan kata kunci pencarian atau filter yang aktif.
        </p>
        <Button
          variant="secondary"
          onClick={onResetFilters}
          className="mt-4"
        >
          Hapus pencarian & filter
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-border bg-card px-6 py-9 text-center">
      <ClipboardList
        className="h-9 w-9 text-muted-foreground/70 stroke-[1.5]"
        aria-hidden="true"
      />
      <h2 className="mt-3 text-base font-semibold text-foreground">
        Belum ada tugas
      </h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Tambahkan tugas pertamamu lewat kolom tambah cepat di atas atau tombol di bawah.
      </p>
      <Button variant="secondary" onClick={onAddTask} className="mt-4">
        Tambah tugas
      </Button>
    </div>
  );
}
