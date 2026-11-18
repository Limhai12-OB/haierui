"use client";

import { useState } from "react";
import { CopyButton } from "./copy-button";

const managers = {
  npm: "npm install",
  pnpm: "pnpm add",
  yarn: "yarn add",
  bun: "bun add",
} as const;

type Manager = keyof typeof managers;

export function InstallCommand({ packages }: { packages: string[] }) {
  const [manager, setManager] = useState<Manager>("npm");
  const command = `${managers[manager]} ${packages.join(" ")}`;

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 px-2 py-1.5">
        <div className="flex gap-1" role="tablist" aria-label="Package manager">
          {(Object.keys(managers) as Manager[]).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={m === manager}
              onClick={() => setManager(m)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
                m === manager ? "bg-zinc-900/[0.06] dark:bg-white/10 text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <CopyButton value={command} />
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] text-zinc-800 dark:text-zinc-200">
        <span className="select-none text-zinc-600">$ </span>
        {command}
      </pre>
    </div>
  );
}
