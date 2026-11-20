"use client";

import { useState } from "react";
import { NotificationBell } from "@/registry/ui/notification-bell";

export default function NotificationBellDemo() {
  const [count, setCount] = useState(3);

  return (
    <div className="flex flex-col items-center gap-5">
      <NotificationBell count={count} onClick={() => setCount(0)} />
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          New notification
        </button>
        <span className="text-xs text-zinc-500">Click the bell to mark all as read.</span>
      </div>
    </div>
  );
}
