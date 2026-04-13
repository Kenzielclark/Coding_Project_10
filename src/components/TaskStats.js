"use client";

export default function TaskStats({ total, active, done, onClearCompleted, hasCompleted }) {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-700/80 bg-slate-950/95 p-5 text-slate-100 shadow-sm sm:p-6 sm:w-80">
      <div className="space-y-3">
        <div className="rounded-3xl bg-slate-900/80 p-4">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Task totals</p>
          <p className="mt-2 text-3xl font-semibold text-white">{total}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-900/80 p-4 text-center">
            <p className="text-slate-400">Active</p>
            <p className="mt-2 text-xl font-semibold text-cyan-300">{active}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-4 text-center">
            <p className="text-slate-400">Done</p>
            <p className="mt-2 text-xl font-semibold text-emerald-300">{done}</p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={!hasCompleted}
        className="rounded-3xl bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Clear completed
      </button>
    </div>
  );
}
