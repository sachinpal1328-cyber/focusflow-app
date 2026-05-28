import Sidebar from "@/components/Sidebar";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-bold mb-6">
          Settings ⚙️
        </h1>

        <div className="bg-zinc-900 rounded-3xl p-6">
          <p className="text-gray-400">
            App settings will appear here.
          </p>
        </div>

      </div>

    </main>
  );
}