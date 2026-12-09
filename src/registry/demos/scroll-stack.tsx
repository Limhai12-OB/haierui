"use client";

import { useRef } from "react";
import { ScrollStack } from "@/registry/ui/scroll-stack";

const cards = [
  { title: "Plan", text: "Sketch the idea and agree on what done looks like.", color: "from-orange-400 to-pink-500" },
  { title: "Build", text: "Small commits, short reviews, previews for every branch.", color: "from-violet-500 to-indigo-600" },
  { title: "Test", text: "Click through it on a phone before anyone else does.", color: "from-emerald-400 to-teal-600" },
  { title: "Launch", text: "Ship it on a Tuesday morning and watch the numbers.", color: "from-amber-400 to-orange-600" },
];

export default function ScrollStackDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="relative h-80 w-full max-w-md overflow-y-auto rounded-2xl border border-zinc-200 bg-white px-6 dark:border-white/10 dark:bg-zinc-950"
    >
      <p className="py-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Scroll down</p>
      <ScrollStack
        containerRef={scroller}
        className="pb-32"
        items={cards.map((c, i) => (
          <div key={c.title} className={`flex h-48 flex-col justify-between rounded-2xl bg-gradient-to-br ${c.color} p-6 text-white shadow-xl`}>
            <span className="text-sm font-medium opacity-80">Step {i + 1}</span>
            <div>
              <h3 className="text-2xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm opacity-90">{c.text}</p>
            </div>
          </div>
        ))}
      />
    </div>
  );
}
