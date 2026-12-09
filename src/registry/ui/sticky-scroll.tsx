"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode, type RefObject } from "react";

type Section = {
  title: string;
  description: ReactNode;
  /** Shown in the sticky panel while this section is in the middle of the view. */
  visual: ReactNode;
};

type StickyScrollProps = {
  sections: Section[];
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Distance from the top at which the panel sticks, in pixels. */
  top?: number;
  className?: string;
};

/** Text sections that scroll past a sticky panel, which swaps its visual to match the section you're reading. */
export function StickyScroll({ sections, containerRef, top = 24, className = "" }: StickyScrollProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={`grid gap-8 md:grid-cols-2 ${className}`}>
      <div>
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            className="flex min-h-[60vh] flex-col justify-center py-10 md:min-h-[24rem]"
            viewport={{ root: containerRef, margin: "-45% 0px -45% 0px" }}
            onViewportEnter={() => setActive(i)}
            animate={{ opacity: active === i ? 1 : 0.3 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-xs font-semibold tabular-nums text-orange-500">0{i + 1}</span>
            <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">{section.title}</h3>
            <div className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{section.description}</div>
            {/* On small screens the panel is hidden, so show each visual inline. */}
            <div className="mt-5 md:hidden">{section.visual}</div>
          </motion.div>
        ))}
      </div>
      <div className="hidden md:block">
        <div className="sticky" style={{ top }}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {sections[active]?.visual}
              </motion.div>
            </AnimatePresence>
          </div>
          <div aria-hidden className="mt-3 flex justify-center gap-1.5">
            {sections.map((section, i) => (
              <motion.span
                key={section.title}
                className={`h-1.5 rounded-full transition-colors ${active === i ? "bg-orange-500" : "bg-zinc-300 dark:bg-white/20"}`}
                animate={{ width: active === i ? 20 : 6 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
