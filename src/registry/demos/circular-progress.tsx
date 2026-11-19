"use client";

import { useState } from "react";
import { CircularProgress } from "@/registry/ui/circular-progress";

export default function CircularProgressDemo() {
  const [value, setValue] = useState(68);

  return (
    <div className="flex flex-col items-center gap-5">
      <CircularProgress value={value} />
      <div className="flex gap-2">
        {[0, 25, 68, 100].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setValue(v)}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm tabular-nums text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}
