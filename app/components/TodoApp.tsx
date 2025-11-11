 "use client";
import { useEffect, useMemo, useState } from "react";
import TodoInput from "./TodoInput";
import TodoItemRow from "./TodoItemRow";
import TodoFilters from "./TodoFilters";
import type { TodoFilter, TodoItem } from "./TodoTypes";
import { useLocalStorage } from "./useLocalStorage";
import { useRef } from "react";

const STORAGE_KEY = "todo-app-items-v1";

export default function TodoApp() {
  const { readValue, writeValue } = useLocalStorage<TodoItem[]>(STORAGE_KEY, []);
  const [items, setItems] = useState<TodoItem[]>([]);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [query, setQuery] = useState("");
  const [showList, setShowList] = useState(true);
  const [mode, setMode] = useState<"add" | "update">("add");
  const [inputTitle, setInputTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setItems(readValue());
    // listen to cross-tab updates
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setItems(readValue());
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  useEffect(() => {
    writeValue(items);
  }, [items, writeValue]);

  const addItem = (title: string) => {
    const now = Date.now();
    const newItem: TodoItem = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    setItems((prev) => [newItem, ...prev]);
  };

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? { ...it, completed: !it.completed, updatedAt: Date.now() }
          : it
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const renameItem = (id: string, title: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, title, updatedAt: Date.now() } : it))
    );
  };

  const clearCompleted = () => {
    setItems((prev) => prev.filter((it) => !it.completed));
  };

  const toggleAll = () => {
    const allCompleted = items.every((it) => it.completed);
    setItems((prev) => prev.map((it) => ({ ...it, completed: !allCompleted })));
  };

  const startEdit = (id: string) => {
    const target = items.find((i) => i.id === id);
    if (!target) return;
    setMode("update");
    setEditingId(id);
    setInputTitle(target.title);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const cancelUpdate = () => {
    setMode("add");
    setEditingId(null);
    setInputTitle("");
  };

  const submitFromInput = () => {
    const trimmed = inputTitle.trim();
    if (!trimmed) return;
    if (mode === "add") {
      addItem(trimmed);
      setInputTitle("");
    } else if (mode === "update" && editingId) {
      renameItem(editingId, trimmed);
      cancelUpdate();
    }
  };

  const counts = useMemo(() => {
    const all = items.length;
    const completed = items.filter((i) => i.completed).length;
    const active = all - completed;
    return { all, active, completed };
  }, [items]);

  const filtered = useMemo(() => {
    const byFilter =
      filter === "all"
        ? items
        : filter === "active"
          ? items.filter((i) => !i.completed)
          : items.filter((i) => i.completed);
    if (!query.trim()) return byFilter;
    const q = query.trim().toLowerCase();
    return byFilter.filter((i) => i.title.toLowerCase().includes(q));
  }, [items, filter, query]);

  return (
    <section className="mx-auto w-full max-w-2xl space-y-4">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Tasks
        </h1>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2 shadow-sm ring-1 ring-transparent transition focus-within:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:ring-zinc-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5 text-zinc-400"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M10.5 3.75a6.75 6.75 0 1 0 4.16 12.05l4.27 4.27a.75.75 0 1 0 1.06-1.06l-4.27-4.27A6.75 6.75 0 0 0 10.5 3.75ZM5.25 10.5a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z"
                clipRule="evenodd"
              />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tasks..."
              className="flex-1 rounded-lg bg-transparent px-2 py-2 text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100"
              aria-label="Search tasks"
            />
          </div>
          <button
            onClick={toggleAll}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            title="Toggle all"
          >
            {items.every((i) => i.completed) ? "Uncheck all" : "Check all"}
          </button>
          <button
            onClick={() => setShowList((v) => !v)}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            title="Show data"
          >
            {showList ? "Hide Data" : "Show Data"}
          </button>
        </div>
        <TodoInput
          ref={inputRef}
          mode={mode}
          title={inputTitle}
          setTitle={setInputTitle}
          onSubmit={submitFromInput}
          onCancelUpdate={cancelUpdate}
        />
      </header>

      <TodoFilters
        activeFilter={filter}
        counts={counts}
        onChange={setFilter}
        onClearCompleted={clearCompleted}
      />

      {showList && (
        <ul className="divide-y divide-zinc-100 rounded-xl border border-zinc-200 bg-white p-1 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No tasks found.
            </li>
          ) : (
            filtered.map((item) => (
              <TodoItemRow
                key={item.id}
                item={item}
                onToggle={toggleItem}
                onDelete={deleteItem}
                onEditRequest={startEdit}
              />
            ))
          )}
        </ul>
      )}

      <footer className="flex flex-col items-start justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center">
        <span>
          {counts.active} active • {counts.completed} completed • {counts.all} total
        </span>
        <span>Data persists in your browser (localStorage)</span>
      </footer>
    </section>
  );
}


