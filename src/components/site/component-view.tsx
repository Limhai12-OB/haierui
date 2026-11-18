"use client";

import { useState, type ReactNode } from "react";
import type { RegistryCode } from "@/registry/__generated__/code";
import { CodeBlock } from "./code-block";
import { ReplayIcon } from "./icons";

type Framework = "next" | "react";

export function ComponentView({ preview, code }: { preview: ReactNode; code: RegistryCode }) {
  const [view, setView] = useState<"preview" | "code">("preview");
  const [framework, setFramework] = useState<Framework>("next");
  const [replayKey, setReplayKey] = useState(0);
  const variant = code[framework];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-5 border-b border-zinc-200 dark:border-white/10" role="tablist">
          {(["preview", "code"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`-mb-px border-b-2 pb-2 text-sm font-medium capitalize transition ${
                view === v
                  ? "border-orange-400 text-zinc-900 dark:text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {view === "preview" ? (
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.04] dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition hover:bg-zinc-900/10 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white"
          >
            <ReplayIcon /> Replay
          </button>
        ) : (
          <div className="flex rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-0.5 text-xs font-medium">
            {(
              [
                ["next", "Next.js"],
                ["react", "React"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={framework === id}
                onClick={() => setFramework(id)}
                className={`rounded-md px-3 py-1 transition ${
                  framework === id ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {view === "preview" ? (
        <div
          key={replayKey}
          className="bg-dots flex min-h-[360px] items-center justify-center overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 p-8"
        >
          {preview}
        </div>
      ) : (
        <div>
          <CodeBlock code={variant.code} html={variant.html} title={`components/ui/${code.fileName}`} />
          <p className="mt-2 text-xs text-zinc-500">
            {framework === "next"
              ? code.next.code.startsWith('"use client"')
                ? 'Next.js App Router: keep the "use client" directive at the top.'
                : "Next.js App Router: no directive needed, this works as a Server Component."
              : "React (Vite, Remix, CRA…): same component without the \"use client\" directive."}
          </p>
        </div>
      )}
    </div>
  );
}
