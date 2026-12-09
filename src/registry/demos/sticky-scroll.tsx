"use client";

import { useRef } from "react";
import { StickyScroll } from "@/registry/ui/sticky-scroll";

const visual = (from: string, to: string, emoji: string) => (
  <div className={`grid size-full place-items-center bg-gradient-to-br ${from} ${to} text-6xl`}>{emoji}</div>
);

const sections = [
  { title: "Pick a component", description: "Browse by category and open any demo to see it in action, in light and dark.", visual: visual("from-orange-400", "to-pink-500", "🧩") },
  { title: "Copy the code", description: "One file, no wrapper library. Paste it into your project or install it with the CLI.", visual: visual("from-violet-500", "to-indigo-500", "📋") },
  { title: "Make it yours", description: "Change colors, timing and copy. It's your code now, so nothing breaks on the next update.", visual: visual("from-emerald-400", "to-cyan-500", "🎨") },
  { title: "Ship it", description: "Every component respects reduced motion and works with the keyboard out of the box.", visual: visual("from-amber-400", "to-orange-600", "🚀") },
];

export default function StickyScrollDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="relative h-96 w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white px-6 dark:border-white/10 dark:bg-zinc-950"
    >
      <StickyScroll sections={sections} containerRef={scroller} top={40} className="pb-24" />
    </div>
  );
}
