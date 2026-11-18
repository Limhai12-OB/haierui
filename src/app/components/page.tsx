import type { Metadata } from "next";
import { ComponentGrid } from "@/components/site/component-grid";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">Components</h1>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Every component is a single file built with React, Tailwind CSS and Motion. Pick one, copy
        it into <code className="rounded bg-zinc-900/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-sm text-zinc-800 dark:text-zinc-200">components/ui</code>,
        and you&apos;re done.
      </p>
      <div className="mt-10">
        <ComponentGrid />
      </div>
    </div>
  );
}
