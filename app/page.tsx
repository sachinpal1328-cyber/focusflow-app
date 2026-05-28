import Link from "next/link";

export default function LandingPage() {

  return (
    <main className="min-h-screen bg-black text-white">

      {/* NAVBAR */}

      <nav className="flex items-center justify-between px-10 py-6 border-b border-white/10">

        <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          FocusFlow
        </h1>

        <div className="flex gap-6 text-lg">

          <Link
            href="/dashboard"
            className="hover:text-blue-400 transition-all"
          >
            Dashboard
          </Link>

          <Link
            href="/tasks"
            className="hover:text-blue-400 transition-all"
          >
            Tasks
          </Link>

          <Link
            href="/notes"
            className="hover:text-blue-400 transition-all"
          >
            Notes
          </Link>

        </div>

      </nav>

      {/* HERO */}

      <section className="flex flex-col items-center justify-center text-center px-6 py-28">

        <div className="bg-white/10 border border-white/10 px-5 py-2 rounded-full text-sm mb-8">
          🚀 All In One Productivity Platform
        </div>

        <h1 className="text-7xl font-black max-w-5xl leading-tight">

          Organize Your Work
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            {" "}Smarter
          </span>

        </h1>

        <p className="text-zinc-400 text-xl max-w-3xl mt-8 leading-relaxed">

          Manage daily tasks, save notes,
          track productivity and stay focused
          with a modern productivity dashboard.

        </p>

        <div className="flex gap-5 mt-12">

          <Link href="/dashboard">

            <button className="bg-blue-600 hover:bg-blue-700 transition-all px-8 py-4 rounded-2xl text-lg font-bold">
              Open Dashboard
            </button>

          </Link>

          <Link href="/tasks">

            <button className="border border-white/20 hover:bg-white/10 transition-all px-8 py-4 rounded-2xl text-lg font-bold">
              Start Managing Tasks
            </button>

          </Link>

        </div>

      </section>

      {/* FEATURES */}

      <section className="grid md:grid-cols-3 gap-8 px-10 pb-24">

        {/* CARD */}

        <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl hover:border-blue-500 transition-all">

          <div className="text-5xl mb-5">
            ✅
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Task Management
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed">
            Add tasks, set priorities,
            manage deadlines and track progress easily.
          </p>

        </div>

        {/* CARD */}

        <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl hover:border-pink-500 transition-all">

          <div className="text-5xl mb-5">
            📝
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Smart Notes
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed">
            Save important notes,
            ideas and information instantly.
          </p>

        </div>

        {/* CARD */}

        <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl hover:border-green-500 transition-all">

          <div className="text-5xl mb-5">
            🚀
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Productivity Boost
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed">
            Stay focused and improve
            your workflow using one platform.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="px-10 pb-24">

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-[40px] p-16 text-center">

          <h2 className="text-5xl font-black mb-6">
            Ready To Get Productive?
          </h2>

          <p className="text-xl text-white/80 max-w-2xl mx-auto">

            Start organizing your work
            and boost productivity today.

          </p>

          <Link href="/dashboard">

            <button className="mt-10 bg-white text-black px-8 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition-all">
              Launch App
            </button>

          </Link>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 py-8 text-center text-zinc-500">

        © 2026 FocusFlow. All Rights Reserved.

      </footer>

    </main>
  );
}