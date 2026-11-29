"use client";

import { useRef } from "react";
import { ScrollRevealText } from "@/registry/ui/scroll-reveal-text";

export default function ScrollRevealTextDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="relative h-72 w-full overflow-y-auto rounded-2xl border border-zinc-200 bg-white px-6 dark:border-white/10 dark:bg-zinc-950"
    >
      <p className="pt-24 text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Scroll down</p>
      <ScrollRevealText
        containerRef={scroller}
        className="mx-auto max-w-md py-40 text-2xl font-semibold leading-snug text-zinc-900 dark:text-white"
        text="Good interfaces don't shout. They guide your eye, one idea at a time, until the whole picture comes into focus."
      />
    </div>
  );
}
