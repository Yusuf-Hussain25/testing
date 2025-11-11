"use client";
import type { TodoItem } from "./TodoTypes";

type TodoItemRowProps = {
  item: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEditRequest: (id: string) => void;
};

export default function TodoItemRow({
  item,
  onToggle,
  onDelete,
  onEditRequest,
}: TodoItemRowProps) {
  return (
    <li className="group flex items-center gap-3 rounded-lg border border-transparent px-2 py-2 transition hover:border-zinc-200 dark:hover:border-zinc-800">
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
        className="size-5 cursor-pointer rounded border-zinc-300 text-zinc-900 focus:ring-zinc-400 dark:border-zinc-700 dark:text-zinc-100"
        aria-label={`Mark ${item.title} as ${item.completed ? "active" : "completed"}`}
      />
      <div
        className={`flex-1 text-left text-sm transition ${
          item.completed ? "text-zinc-400 line-through" : "text-zinc-900 dark:text-zinc-100"
        }`}
        title={item.title}
      >
        {item.title}
      </div>
      <button
        onClick={() => onEditRequest(item.id)}
        className="rounded-md px-2 py-1 text-xs text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(item.id)}
        className="rounded-md px-2 py-1 text-xs text-red-600 transition hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950"
      >
        Delete
      </button>
    </li>
  );
}


