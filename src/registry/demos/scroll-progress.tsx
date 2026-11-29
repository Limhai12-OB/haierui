"use client";

import { useRef } from "react";
import { ScrollProgress } from "@/registry/ui/scroll-progress";

const paragraphs = [
  "Motion is a language. Used well, it explains where things came from and where they went.",
  "Start with the smallest change that tells the story. A fade says something appeared; a slide says where from.",
  "Springs feel alive because they react to how fast you move. Durations feel mechanical, which is sometimes exactly right.",
  "Respect people who turn animation off. Every effect should still make sense as a jump cut.",
  "And when in doubt, make it faster. Nobody ever complained that a menu opened too quickly.",
];

export default function ScrollProgressDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="h-72 w-full overflow-y-auto rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950"
    >
      <ScrollProgress containerRef={scroller} fixed={false} showPercentage className="bg-white/90 backdrop-blur dark:bg-zinc-950/90" />
      <article className="mx-auto max-w-md space-y-4 px-6 py-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">Notes on motion</h3>
        {[...paragraphs, ...paragraphs].map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>
    </div>
  );
}
