import { Search, X } from "lucide-react";
import type { SortOption, StatusFilter } from "../../types/task";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

interface TaskToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
}

export function TaskToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
}: TaskToolbarProps) {
  return (
    <div
      role="search"
      aria-label="Pencarian dan filter tugas"
      className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="relative flex-1 min-w-0">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <label htmlFor="task-search-input" className="sr-only">
          Cari tugas berdasarkan judul atau deskripsi
        </label>
        <Input
          id="task-search-input"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari judul atau deskripsi..."
          className="pl-9 pr-9"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Hapus kata kunci pencarian"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-[var(--radius)] text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <div className="flex-1 sm:flex-initial min-w-[130px]">
          <label htmlFor="status-filter-select" className="sr-only">
            Filter status
          </label>
          <Select
            id="status-filter-select"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as StatusFilter)}
          >
            <option value="all">Status: Semua</option>
            <option value="active">Status: Belum selesai</option>
            <option value="completed">Status: Selesai</option>
          </Select>
        </div>

        <div className="flex-1 sm:flex-initial min-w-[155px]">
          <label htmlFor="sort-by-select" className="sr-only">
            Urutkan tugas
          </label>
          <Select
            id="sort-by-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          >
            <option value="dueDate">Urut: Tenggat terdekat</option>
            <option value="priority">Urut: Prioritas</option>
            <option value="createdAt">Urut: Terbaru dibuat</option>
          </Select>
        </div>
      </div>
    </div>
  );
}
