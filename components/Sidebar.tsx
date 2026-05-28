"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  CheckSquare,
  StickyNote,
  Bot,
  Settings,
} from "lucide-react";

export default function Sidebar() {

  const pathname = usePathname();

  const links = [

    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
    },

    {
      name: "Tasks",
      href: "/tasks",
      icon: CheckSquare,
    },

    {
      name: "Notes",
      href: "/notes",
      icon: StickyNote,
    },

    {
      name: "AI Assistant",
      href: "/ai",
      icon: Bot,
    },

    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
    },

  ];

  return (
    <aside className="w-[280px] min-h-screen bg-zinc-950 border-r border-white/10 p-6">

      {/* LOGO */}

      <div className="mb-12">

        <h1 className="text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          FocusFlow
        </h1>

        <p className="text-zinc-500 mt-2">
          Productivity App 🚀
        </p>

      </div>

      {/* NAVIGATION */}

      <nav className="space-y-3">

        {links.map((link) => {

          const Icon = link.icon;

          const active = pathname === link.href;

          return (

            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
                active
                  ? "bg-blue-600 text-white"
                  : "hover:bg-zinc-900 text-zinc-300"
              }`}
            >

              <Icon size={24} />

              <span className="text-lg font-medium">
                {link.name}
              </span>

            </Link>

          );
        })}

      </nav>

      {/* BOTTOM CARD */}

      <div className="mt-16 bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-3xl">

        <h2 className="text-2xl font-bold mb-3">
          Upgrade 🚀
        </h2>

        <p className="text-white/80 mb-5">
          Unlock premium productivity tools.
        </p>

        <button className="bg-white text-black px-5 py-3 rounded-2xl font-bold w-full">
          Go Premium
        </button>

      </div>

    </aside>
  );
}