"use client";
import { forwardRef } from "react";

type TodoInputProps = {
  mode: "add" | "update";
  title: string;
  setTitle: (v: string) => void;
  onSubmit: () => void;
  onCancelUpdate: () => void;
};

const TodoInput = forwardRef<HTMLInputElement, TodoInputProps>(
  ({ mode, title, setTitle, onSubmit, onCancelUpdate }, inputRef) => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = title.trim();
      if (!trimmed) return;
      onSubmit();
    };

    const isUpdate = mode === "update";

    return (
      <form
        onSubmit={handleSubmit}
        className="flex w-full items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2 shadow-sm ring-1 ring-transparent transition focus-within:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:ring-zinc-700"
      >
        <input
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={isUpdate ? "Update selected task..." : "Add a new task..."}
          className="flex-1 rounded-lg bg-transparent px-3 py-2 text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100"
          aria-label={isUpdate ? "Update todo title" : "New todo title"}
        />
        {isUpdate ? (
          <>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-[0.99]"
            >
              Update
            </button>
            <button
              type="button"
              onClick={onCancelUpdate}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            type="submit"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 active:scale-[0.99] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Add
          </button>
        )}
      </form>
    );
  }
);

export default TodoInput;


