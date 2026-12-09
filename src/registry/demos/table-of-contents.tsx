"use client";

import { useRef } from "react";
import { TableOfContents } from "@/registry/ui/table-of-contents";

const sections = [
  { id: "toc-intro", label: "Introduction", level: 2 as const },
  { id: "toc-install", label: "Installation", level: 2 as const },
  { id: "toc-cli", label: "Using the CLI", level: 3 as const },
  { id: "toc-manual", label: "Copying by hand", level: 3 as const },
  { id: "toc-theming", label: "Theming", level: 2 as const },
  { id: "toc-faq", label: "FAQ", level: 2 as const },
];

export default function TableOfContentsDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div className="flex h-80 w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div ref={scroller} className="relative flex-1 overflow-y-auto px-6 pb-40">
        {sections.map((s) => (
          <section key={s.id} className="pt-6">
            <h3 id={s.id} className={`font-semibold text-zinc-900 dark:text-white ${s.level === 3 ? "text-sm" : "text-lg"}`}>
              {s.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Every component is a single file you own. Read it, tweak it and keep only what you need. The marker on the right follows
              along as you read.
            </p>
          </section>
        ))}
      </div>
      <TableOfContents items={sections} containerRef={scroller} offset={40} className="w-40 shrink-0 border-l border-zinc-200 p-5 sm:w-48 dark:border-white/10" />
    </div>
  );
}
