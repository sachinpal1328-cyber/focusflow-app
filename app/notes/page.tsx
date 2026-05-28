"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";

type Note = {
  title: string;
  content: string;
};

export default function NotesPage() {

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [notes, setNotes] = useState<Note[]>([]);

  // LOAD NOTES

  useEffect(() => {

    const savedNotes =
      localStorage.getItem("notes");

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }

  }, []);

  // SAVE NOTES

  useEffect(() => {

    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );

  }, [notes]);

  // ADD NOTE

  const addNote = () => {

    if (!title.trim() || !content.trim())
      return;

    const newNote = {
      title,
      content,
    };

    const updatedNotes =
      [newNote, ...notes];

    setNotes(updatedNotes);

    localStorage.setItem(
      "notes",
      JSON.stringify(updatedNotes)
    );

    setTitle("");

    setContent("");
  };

  // DELETE NOTE

  const deleteNote = (index: number) => {

    const updated =
      notes.filter((_, i) => i !== index);

    setNotes(updated);

    localStorage.setItem(
      "notes",
      JSON.stringify(updated)
    );
  };

  return (
    <main className="min-h-screen bg-black text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <div className="mb-10">

          <p className="text-zinc-400 text-lg">
            Save your ideas ✍️
          </p>

          <h1 className="text-6xl font-black mt-2">
            Notes 📝
          </h1>

        </div>

        {/* INPUT */}

        <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl mb-10">

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Note title..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full bg-black/40 border border-white/10 p-4 rounded-2xl outline-none"
            />

            <textarea
              placeholder="Write your note..."
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              rows={6}
              className="w-full bg-black/40 border border-white/10 p-4 rounded-2xl outline-none resize-none"
            />

            <button
              onClick={addNote}
              className="bg-pink-600 hover:bg-pink-700 px-8 py-4 rounded-2xl font-bold text-lg"
            >
              Save Note
            </button>

          </div>

        </div>

        {/* NOTES */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {notes.length === 0 && (

            <div className="bg-zinc-900 border border-white/10 p-6 rounded-3xl text-zinc-500">
              No Notes Yet
            </div>

          )}

          {notes.map((note, index) => (

            <div
              key={index}
              className="bg-zinc-900 border border-white/10 p-6 rounded-3xl flex flex-col justify-between"
            >

              <div>

                <h2 className="text-3xl font-bold mb-4 break-words">
                  {note.title}
                </h2>

                <p className="text-zinc-400 leading-relaxed whitespace-pre-wrap break-words">
                  {note.content}
                </p>

              </div>

              <button
                onClick={() =>
                  deleteNote(index)
                }
                className="mt-8 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-2xl font-semibold"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}