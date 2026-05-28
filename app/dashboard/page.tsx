"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import Sidebar from "@/components/Sidebar";

type Task = {
  text: string;
  completed: boolean;
  priority: string;
  deadline: string;
};

type Note = {
  title: string;
  content: string;
};

export default function DashboardPage() {

  const [tasks, setTasks] = useState<Task[]>([]);

  const [notes, setNotes] = useState<Note[]>([]);

  // LOAD DATA

  useEffect(() => {

    const loadData = () => {

      const savedTasks =
        localStorage.getItem("tasks");

      const savedNotes =
        localStorage.getItem("notes");

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        setTasks([]);
      }

      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      } else {
        setNotes([]);
      }

    };

    loadData();

    window.addEventListener(
      "storage",
      loadData
    );

    return () => {

      window.removeEventListener(
        "storage",
        loadData
      );

    };

  }, []);

  // STATS

  const completedTasks =
    tasks.filter(task => task.completed).length;

  const pendingTasks =
    tasks.length - completedTasks;

  return (
    <main className="min-h-screen bg-black text-white flex">

      <Sidebar />

      <div className="flex-1 p-10 overflow-y-auto">

        {/* TOP */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <p className="text-zinc-400 text-lg">
              Welcome Back 👋
            </p>

            <h1 className="text-6xl font-black mt-2">
              Dashboard 🚀
            </h1>

          </div>

          <div className="flex gap-4">

            <Link href="/tasks">

              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl font-bold">
                Tasks
              </button>

            </Link>

            <Link href="/notes">

              <button className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-2xl font-bold">
                Notes
              </button>

            </Link>

          </div>

        </div>

        {/* STATS */}

        <div className="grid lg:grid-cols-4 gap-6 mb-10">

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400 text-lg">
              Total Tasks
            </p>

            <h2 className="text-6xl font-black text-blue-400 mt-4">
              {tasks.length}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400 text-lg">
              Completed
            </p>

            <h2 className="text-6xl font-black text-green-400 mt-4">
              {completedTasks}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400 text-lg">
              Pending
            </p>

            <h2 className="text-6xl font-black text-yellow-400 mt-4">
              {pendingTasks}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400 text-lg">
              Notes
            </p>

            <h2 className="text-6xl font-black text-pink-400 mt-4">
              {notes.length}
            </h2>

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-2 gap-8">

          {/* TASKS */}

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-3xl font-bold">
                Daily Tasks
              </h2>

              <Link
                href="/tasks"
                className="text-blue-400"
              >
                View All
              </Link>

            </div>

            <div className="space-y-4">

              {tasks.length === 0 && (

                <div className="bg-black/30 p-5 rounded-2xl text-zinc-500">
                  No Tasks Yet
                </div>

              )}

              {tasks.slice(0, 5).map((task, index) => (

                <div
                  key={index}
                  className="bg-black/30 border border-white/10 p-5 rounded-2xl"
                >

                  <div className="flex items-center justify-between">

                    <div>

                      <h3
                        className={`text-xl font-semibold ${
                          task.completed
                            ? "line-through text-zinc-500"
                            : ""
                        }`}
                      >
                        {task.text}
                      </h3>

                      <div className="flex gap-3 mt-3">

                        <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                          {task.priority}
                        </span>

                        {task.deadline && (

                          <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">
                            {task.deadline}
                          </span>

                        )}

                      </div>

                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm ${
                        task.completed
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >

                      {task.completed
                        ? "Done"
                        : "Pending"}

                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* NOTES */}

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-3xl font-bold">
                Notes
              </h2>

              <Link
                href="/notes"
                className="text-pink-400"
              >
                View All
              </Link>

            </div>

            <div className="space-y-4">

              {notes.length === 0 && (

                <div className="bg-black/30 p-5 rounded-2xl text-zinc-500">
                  No Notes Yet
                </div>

              )}

              {notes.slice(0, 4).map((note, index) => (

                <div
                  key={index}
                  className="bg-black/30 border border-white/10 p-5 rounded-2xl"
                >

                  <h3 className="text-2xl font-bold mb-3">
                    {note.title}
                  </h3>

                  <p className="text-zinc-400 line-clamp-3">
                    {note.content}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}