 "use client";

import { useState, useEffect } from "react";
import { Bell, UserRound, CalendarDays } from "lucide-react";

export default function Header() {

  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  return (
    <div>

      <header className="flex items-center justify-between bg-white p-6 rounded-xl shadow-sm">

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Welcome to your workspace
          </p>
        </div>

        <div className="flex items-center gap-5">

          <button className="relative p-2 rounded-full hover:bg-gray-100 transition cursor-pointer">
            <Bell size={24} />

            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-3">

            <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
              <UserRound size={22} />
            </div>

            <div>
              <h3 className="font-semibold">User</h3>
              <p className="text-xs text-gray-500">Member</p>
            </div>

          </div>

        </div>

      </header>

      <div className="flex items-center gap-2 mt-5 text-gray-500">
        <CalendarDays size={18} />
        <span className="text-sm">{today}</span>
      </div>

    </div>
  );
}