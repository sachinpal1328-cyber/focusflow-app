"use client";

import { useEffect, useMemo, useState } from "react";

import Sidebar from "@/components/Sidebar";

type Task = {
  text: string;
  completed: boolean;
  priority: string;
  deadline: string;
};

export default function TasksPage() {

  const [taskInput, setTaskInput] =
    useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [deadline, setDeadline] =
    useState("");

  const [tasks, setTasks] =
    useState<Task[]>([]);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  // LOAD TASKS

  useEffect(() => {

    const savedTasks =
      localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

  }, []);

  // SAVE TASKS

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  // ADD TASK

  const addTask = () => {

    if (!taskInput.trim()) return;

    const newTask = {
      text: taskInput,
      completed: false,
      priority,
      deadline,
    };

    const updatedTasks =
      [newTask, ...tasks];

    setTasks(updatedTasks);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    );

    setTaskInput("");

    setPriority("Medium");

    setDeadline("");
  };

  // TOGGLE TASK

  const toggleTask = (index: number) => {

    const updated = [...tasks];

    updated[index].completed =
      !updated[index].completed;

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );
  };

  // DELETE TASK

  const deleteTask = (index: number) => {

    const updated =
      tasks.filter((_, i) => i !== index);

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );
  };

  // FILTERED TASKS

  const filteredTasks = useMemo(() => {

    return tasks.filter((task) => {

      const matchesSearch =
        task.text
          .toLowerCase()
          .includes(search.toLowerCase());

      if (filter === "Completed") {
        return matchesSearch &&
          task.completed;
      }

      if (filter === "Pending") {
        return matchesSearch &&
          !task.completed;
      }

      return matchesSearch;
    });

  }, [tasks, search, filter]);

  // STATS

  const completedTasks =
    tasks.filter(task =>
      task.completed
    ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  // PRIORITY COLOR

  const priorityColor =
    (value: string) => {

    if (value === "High") {
      return "bg-red-500/20 text-red-400";
    }

    if (value === "Low") {
      return "bg-green-500/20 text-green-400";
    }

    return "bg-yellow-500/20 text-yellow-400";
  };

  return (
    <main className="min-h-screen bg-black text-white flex">

      <Sidebar />

      <div className="flex-1 p-10 overflow-y-auto">

        {/* TOP */}

        <div className="mb-10">

          <p className="text-zinc-400 text-lg">
            Organize your day 🚀
          </p>

          <h1 className="text-6xl font-black mt-2">
            Tasks ✅
          </h1>

        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400">
              Total Tasks
            </p>

            <h2 className="text-6xl font-black text-blue-400 mt-4">
              {tasks.length}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400">
              Completed
            </p>

            <h2 className="text-6xl font-black text-green-400 mt-4">
              {completedTasks}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl">

            <p className="text-zinc-400">
              Pending
            </p>

            <h2 className="text-6xl font-black text-yellow-400 mt-4">
              {pendingTasks}
            </h2>

          </div>

        </div>

        {/* ADD TASK */}

        <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl mb-10">

          <div className="grid md:grid-cols-3 gap-5">

            <input
              type="text"
              placeholder="Task title..."
              value={taskInput}
              onChange={(e) =>
                setTaskInput(
                  e.target.value
                )
              }
              className="bg-black/40 border border-white/10 p-4 rounded-2xl outline-none"
            />

            <select
              value={priority}
              onChange={(e) =>
                setPriority(
                  e.target.value
                )
              }
              className="bg-black/40 border border-white/10 p-4 rounded-2xl outline-none"
            >

              <option>
                High
              </option>

              <option>
                Medium
              </option>

              <option>
                Low
              </option>

            </select>

            <input
              type="date"
              value={deadline}
              onChange={(e) =>
                setDeadline(
                  e.target.value
                )
              }
              className="bg-black/40 border border-white/10 p-4 rounded-2xl outline-none"
            />

          </div>

          <button
            onClick={addTask}
            className="mt-6 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-bold"
          >
            Add Task
          </button>

        </div>

        {/* SEARCH + FILTER */}

        <div className="flex flex-col md:flex-row gap-5 mb-10">

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="flex-1 bg-zinc-900 border border-white/10 p-4 rounded-2xl outline-none"
          />

          <select
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
            className="bg-zinc-900 border border-white/10 p-4 rounded-2xl outline-none"
          >

            <option>
              All
            </option>

            <option>
              Completed
            </option>

            <option>
              Pending
            </option>

          </select>

        </div>

        {/* TASKS */}

        <div className="space-y-5">

          {filteredTasks.length === 0 && (

            <div className="bg-zinc-900 border border-white/10 p-6 rounded-3xl text-zinc-500">
              No Tasks Found
            </div>

          )}

          {filteredTasks.map((task, index) => (

            <div
              key={index}
              className="bg-zinc-900 border border-white/10 p-6 rounded-3xl"
            >

              <div className="flex items-start justify-between gap-5">

                <div className="flex items-start gap-5">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      toggleTask(index)
                    }
                    className="mt-2 w-5 h-5"
                  />

                  <div>

                    <h2
                      className={`text-2xl font-bold ${
                        task.completed
                          ? "line-through text-zinc-500"
                          : ""
                      }`}
                    >
                      {task.text}
                    </h2>

                    <div className="flex gap-3 mt-4 flex-wrap">

                      <span
                        className={`px-4 py-2 rounded-full text-sm ${priorityColor(task.priority)}`}
                      >
                        {task.priority}
                      </span>

                      {task.deadline && (

                        <span className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm">
                          {task.deadline}
                        </span>

                      )}

                    </div>

                  </div>

                </div>

                <button
                  onClick={() =>
                    deleteTask(index)
                  }
                  className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-2xl font-semibold"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}