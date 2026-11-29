"use client";

import { useRef } from "react";
import { Timeline } from "@/registry/ui/timeline";

const items = [
  { date: "Jan 2026", title: "First commit", description: "Three components and a very empty README." },
  { date: "Apr 2026", title: "Public launch", description: "Shared the site and hit 1,000 visitors on day one." },
  { date: "Jul 2026", title: "CLI released", description: "Install any component with a single command." },
  { date: "Oct 2026", title: "100 components", description: "Every category filled out, each with a live demo." },
  { date: "Next", title: "Themes", description: "Swap the accent color across every component at once." },
];

export default function TimelineDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="h-80 w-full max-w-md overflow-y-auto rounded-2xl border border-zinc-200 bg-white px-6 dark:border-white/10 dark:bg-zinc-950"
    >
      <p className="pt-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Scroll down</p>
      <Timeline items={items} containerRef={scroller} className="pb-40 pt-16" />
    </div>
  );
}
