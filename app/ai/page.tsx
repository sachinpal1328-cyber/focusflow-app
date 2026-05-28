import Sidebar from "@/components/Sidebar";

export default function AIPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-bold mb-6">
          AI Assistant 🤖
        </h1>

        <div className="bg-zinc-900 rounded-3xl p-6 h-[500px]">
          <p className="text-gray-400">
            AI Chat Coming Soon...
          </p>
        </div>

      </div>

    </main>
  );
}