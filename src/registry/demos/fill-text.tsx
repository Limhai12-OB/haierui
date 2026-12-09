"use client";

import { useRef } from "react";
import { FillText } from "@/registry/ui/fill-text";

export default function FillTextDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="relative h-72 w-full overflow-y-auto rounded-2xl border border-zinc-200 bg-white px-6 dark:border-white/10 dark:bg-zinc-950"
    >
      <p className="pt-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Scroll down</p>
      <div className="space-y-6 pb-56 pt-40">
        <FillText containerRef={scroller} text="Make it bold." className="text-5xl font-black tracking-tight" />
        <FillText containerRef={scroller} text="Make it move." color="#ec4899" className="text-5xl font-black tracking-tight" />
        <FillText containerRef={scroller} text="Ship it." color="#8b5cf6" className="text-5xl font-black tracking-tight" />
      </div>
    </div>
  );
}
