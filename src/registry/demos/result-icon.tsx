"use client";

import { useState } from "react";
import { ResultIcon } from "@/registry/ui/result-icon";

const variants = [
  { variant: "success", title: "Payment received", text: "A receipt is on its way to your inbox." },
  { variant: "error", title: "Upload failed", text: "The file is larger than 10 MB." },
  { variant: "warning", title: "Storage almost full", text: "You've used 92% of your space." },
  { variant: "info", title: "Update available", text: "Version 2.4 adds dark mode." },
] as const;

export default function ResultIconDemo() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const current = variants[index];

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex w-72 flex-col items-center rounded-2xl border border-zinc-200 bg-white p-6 text-center dark:border-white/10 dark:bg-zinc-900">
        <ResultIcon key={run} variant={current.variant} />
        <p className="mt-4 font-semibold text-zinc-900 dark:text-white">{current.title}</p>
        <p className="mt-1 text-sm text-zinc-500">{current.text}</p>
      </div>
      <div className="flex gap-1 rounded-full border border-zinc-200 bg-white p-1 dark:border-white/10 dark:bg-zinc-900">
        {variants.map((v, i) => (
          <button
            key={v.variant}
            type="button"
            onClick={() => {
              setIndex(i);
              setRun((r) => r + 1);
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
              i === index ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            {v.variant}
          </button>
        ))}
      </div>
    </div>
  );
}
