"use client";

import { useState } from "react";

export default function AddTaskForm({ onAdd }) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const success = onAdd(inputValue);
    if (!success) {
      setError("Please enter a non-empty task.");
      return;
    }

    setInputValue("");
    setError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-slate-700/80 bg-slate-900/90 p-5 shadow-sm sm:p-6"
    >
      <label className="mb-3 block text-sm font-medium text-slate-300" htmlFor="task-input">
        Add a new task
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          id="task-input"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          placeholder="Enter a task, then press Add"
          aria-invalid={error ? "true" : "false"}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/60"
        >
          Add task
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
    </form>
  );
}
