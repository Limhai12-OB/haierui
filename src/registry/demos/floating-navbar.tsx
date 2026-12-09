"use client";

import { useRef } from "react";
import { FloatingNavbar } from "@/registry/ui/floating-navbar";

export default function FloatingNavbarDemo() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="relative h-80 w-full overflow-y-auto rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950"
    >
      <FloatingNavbar
        containerRef={scroller}
        fixed={false}
        brand={<span className="flex items-center gap-1.5"><span className="size-3 rounded-full bg-orange-500" />Haier</span>}
        items={[
          { label: "Docs", href: "#docs" },
          { label: "Pricing", href: "#pricing" },
        ]}
        action={
          <a href="#signup" className="rounded-full bg-zinc-900 px-3.5 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-zinc-900">
            Sign up
          </a>
        }
      />
      <div className="mx-auto max-w-md space-y-3 px-6 pb-10 pt-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Scroll down, then back up</p>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="h-16 rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-900" />
        ))}
      </div>
    </div>
  );
}
