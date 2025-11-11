 "use client";
import type { TodoFilter } from "./TodoTypes";

type TodoFiltersProps = {
  activeFilter: TodoFilter;
  counts: { all: number; active: number; completed: number };
  onChange: (filter: TodoFilter) => void;
  onClearCompleted: () => void;
};

const FILTERS: { key: TodoFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

export default function TodoFilters({
  activeFilter,
  counts,
  onChange,
  onClearCompleted,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2">
        {FILTERS.map((f) => {
          const isActive = f.key === activeFilter;
          return (
            <button
              key={f.key}
              onClick={() => onChange(f.key)}
              className={`rounded-lg px-3 py-1.5 transition ${
                isActive
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              }`}
            >
              {f.label}
              <span className="ml-2 text-[11px] opacity-70">
                {counts[f.key]}
              </span>
            </button>
          );
        })}
      </div>
      <button
        onClick={onClearCompleted}
        className="rounded-lg px-3 py-1.5 text-red-600 transition hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950"
      >
        Clear completed
      </button>
    </div>
  );
}


