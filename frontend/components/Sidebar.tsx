"use client";

import {
  LayoutDashboard,
  ListTodo,
  CircleCheck,
  LogOut,
  SquareCheckBig
} from "lucide-react";

import Link from "next/link"

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6 flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <SquareCheckBig size={28} className="text-cyan-400" />

        <h1 className="text-xl font-extrabold italic text-cyan-400">
          Task Manager
        </h1>
      </div>

      <p className="mt-3 text-xs tracking-widest text-slate-400">
        PRODUCTIVITY WORKSPACE
      </p>

      {/* Navigation */}
      <nav className="mt-10 flex flex-col gap-4">

        <button className="flex items-center gap-3 bg-blue-600 p-3 rounded-lg cursor-pointer">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition cursor-pointer">
          <ListTodo size={20} />
          My Tasks
        </button>

        <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition cursor-pointer">
          <CircleCheck size={20} />
          Completed
        </button>

      </nav>

      {/* Logout */}
 <Link
  href="/login"
  className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-300"
>
  <LogOut size={20} />
  Logout
</Link>
    </aside>
  );
}