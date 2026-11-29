"use client";

import { motion, useReducedMotion, useScroll, useSpring, type MotionValue } from "motion/react";
import { useRef, type ReactNode, type RefObject } from "react";

type TimelineItem = {
  title: ReactNode;
  /** Short label above the title, e.g. a date. */
  date: ReactNode;
  description?: ReactNode;
};

type TimelineProps = {
  items: TimelineItem[];
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  className?: string;
};

function Rail({ progress }: { progress: MotionValue<number> }) {
  const scaleY = useSpring(progress, { stiffness: 200, damping: 30 });
  return (
    <div aria-hidden className="absolute bottom-2 left-[5px] top-2 w-0.5 rounded-full bg-zinc-200 dark:bg-white/10">
      <motion.div className="h-full origin-top rounded-full bg-gradient-to-b from-orange-500 to-pink-500" style={{ scaleY }} />
    </div>
  );
}

/** A vertical timeline whose rail fills in as you scroll and whose entries slide into view. */
export function Timeline({ items, containerRef, className = "" }: TimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, container: containerRef, offset: ["start 0.8", "end 0.6"] });

  return (
    <ol ref={ref} className={`relative space-y-8 pl-8 ${className}`}>
      <Rail progress={scrollYProgress} />
      {items.map((item, i) => (
        <motion.li
          key={i}
          className="relative"
          initial={reduceMotion ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6, root: containerRef }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            aria-hidden
            className="absolute -left-8 top-1 size-3 rounded-full border-2 border-orange-500 bg-white dark:bg-zinc-950"
            initial={reduceMotion ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.6, root: containerRef }}
            transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.1 }}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">{item.date}</p>
          <h3 className="mt-1 font-semibold text-zinc-900 dark:text-white">{item.title}</h3>
          {item.description && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.description}</p>}
        </motion.li>
      ))}
    </ol>
  );
}
