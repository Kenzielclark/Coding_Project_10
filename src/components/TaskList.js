"use client";

import TaskCard from "./TaskCard";

export default function TaskList({ tasks, filter, onFilterChange, onToggle, onDelete }) {
  return (
    <div className="rounded-[2rem] border border-slate-700/80 bg-slate-900/90 p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-3">
          {[
            { label: "All", value: "all" },
            { label: "Active", value: "active" },
            { label: "Done", value: "done" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onFilterChange(option.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === option.value
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-400">
          Showing {tasks.length} {tasks.length === 1 ? "task" : "tasks"}.
        </p>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-700/80 p-8 text-center text-slate-400">
          <p className="text-lg font-medium">No tasks to display.</p>
          <p className="mt-2 text-sm text-slate-500">
            Add a task or choose another filter to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={() => onToggle(task.id)}
              onDelete={() => onDelete(task.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
