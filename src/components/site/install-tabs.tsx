"use client";

import { useState, type ReactNode } from "react";

/** Switches the Installation section between the CLI and manual steps. */
export function InstallTabs({ cli, manual }: { cli: ReactNode; manual: ReactNode }) {
  const [tab, setTab] = useState<"cli" | "manual">("cli");

  return (
    <div>
      <div className="mt-4 flex gap-5 border-b border-zinc-200 dark:border-white/10" role="tablist" aria-label="Installation method">
        {(
          [
            ["cli", "CLI"],
            ["manual", "Manual"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 pb-2 text-sm font-medium transition ${
              tab === id
                ? "border-orange-400 text-zinc-900 dark:text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6">{tab === "cli" ? cli : manual}</div>
    </div>
  );
}
