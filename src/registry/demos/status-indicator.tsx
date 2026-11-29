"use client";

import { useState } from "react";
import { StatusIndicator } from "@/registry/ui/status-indicator";

const statuses = ["online", "away", "busy", "offline"] as const;

export default function StatusIndicatorDemo() {
  const [status, setStatus] = useState<(typeof statuses)[number]>("online");

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white py-3 pl-3 pr-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-sm font-semibold text-white">
          SC
        </span>
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">Sophea Chan</p>
          <StatusIndicator status={status} className="text-xs" />
        </div>
      </div>
      <div className="flex gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-white/5">
        {statuses.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            aria-pressed={status === s}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
              status === s ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
