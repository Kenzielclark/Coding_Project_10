"use client";

export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <article className="task-card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4 sm:items-center">
        <button
          type="button"
          onClick={onToggle}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition ${
            task.done
              ? "border-cyan-500 bg-cyan-500/15 text-cyan-300"
              : "border-slate-700 bg-slate-950/80 text-slate-300 hover:border-cyan-400 hover:text-cyan-300"
          }`}
          aria-label={task.done ? "Mark task incomplete" : "Mark task complete"}
        >
          {task.done ? "✔" : "○"}
        </button>
        <div>
          <h3 className={`text-lg font-semibold ${task.done ? "text-slate-400 line-through" : "text-white"}`}>
            {task.text}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {task.done ? "Completed" : "Active"}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDelete}
        className="inline-flex items-center justify-center rounded-3xl bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/20"
      >
        Delete
      </button>
    </article>
  );
}
