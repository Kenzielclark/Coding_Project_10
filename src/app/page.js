import TaskBoard from "../components/TaskBoard";

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <section className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-8 shadow-glow backdrop-blur-sm sm:p-10">
          <p className="mb-4 text-sm uppercase tracking-[0.32em] text-cyan-300/80">
            Module 10 · Coding Project
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            My Task Manager
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 sm:text-lg">
            Add tasks, toggle completion, delete items, filter the list, and keep the app persistent across refreshes.
          </p>
        </header>

        <TaskBoard />
      </section>
    </main>
  );
}
