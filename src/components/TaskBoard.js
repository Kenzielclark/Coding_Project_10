"use client";

import { useEffect, useMemo, useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskStats from "./TaskStats";

const STORAGE_KEY = "project-10-task-manager-tasks";

export default function TaskBoard() {
  const [tasks, setTasks] = useState(() => {
    // Guard the lazy initializer against server-side rendering.
    if (typeof window === "undefined") {
      return [];
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Persist task state to localStorage whenever it changes.
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "active") return !task.done;
      if (filter === "done") return task.done;
      return true;
    });
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.done).length;
    return {
      total,
      done,
      active: total - done,
    };
  }, [tasks]);

  function addTask(text) {
    const cleanedText = text.trim();
    if (!cleanedText) {
      return false;
    }

    const nextTask = {
      id: crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      text: cleanedText,
      done: false,
    };

    setTasks((previousTasks) => [...previousTasks, nextTask]);
    return true;
  }

  function toggleTaskDone(taskId) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== taskId));
  }

  function clearCompleted() {
    setTasks((previousTasks) => previousTasks.filter((task) => !task.done));
  }

  return (
    <section className="rounded-[2rem] border border-slate-700/70 bg-slate-900/80 p-6 shadow-glow sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">
            ISM 3232 · Task manager
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Organize your day with a polished task list.
          </h2>
          <p className="mt-4 text-slate-300 sm:text-lg">
            Create tasks, mark them done, remove items, and keep everything available after refresh.
          </p>
        </div>

        <TaskStats
          total={stats.total}
          active={stats.active}
          done={stats.done}
          onClearCompleted={clearCompleted}
          hasCompleted={stats.done > 0}
        />
      </div>

      <div className="mt-8 space-y-7">
        <AddTaskForm onAdd={addTask} />
        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onFilterChange={setFilter}
          onToggle={toggleTaskDone}
          onDelete={deleteTask}
        />
      </div>
    </section>
  );
}
