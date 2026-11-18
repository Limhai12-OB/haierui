"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState, type ReactNode } from "react";

type ExpandableItem = {
  id: string;
  title: string;
  subtitle?: string;
  /** Any CSS background: a color, gradient or url(...). */
  cover: string;
  content: ReactNode;
};

type ExpandableCardsProps = {
  items: ExpandableItem[];
  className?: string;
};

export function ExpandableCards({ items, className = "" }: ExpandableCardsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = items.find((item) => item.id === activeId);
  const uid = useId();
  const id = (part: string, itemId: string) => `${uid}-${part}-${itemId}`;

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActiveId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <ul className={`grid w-full gap-3 sm:grid-cols-2 ${className}`}>
        {items.map((item) => (
          <li key={item.id}>
            <motion.button
              type="button"
              layoutId={id("card", item.id)}
              onClick={() => setActiveId(item.id)}
              className="block w-full overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-left"
              style={{ borderRadius: 16 }}
            >
              <motion.div layoutId={id("cover", item.id)} className="h-20" style={{ background: item.cover }} />
              <div className="p-3">
                <motion.h3 layoutId={id("title", item.id)} className="text-sm font-medium text-zinc-900 dark:text-white">
                  {item.title}
                </motion.h3>
                {item.subtitle && (
                  <motion.p layoutId={id("subtitle", item.id)} className="text-xs text-zinc-600 dark:text-zinc-400">
                    {item.subtitle}
                  </motion.p>
                )}
              </div>
            </motion.button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div key="overlay" className="fixed inset-0 z-50 grid place-items-center p-4">
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveId(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={id("title", active.id)}
              layoutId={id("card", active.id)}
              className="relative w-full max-w-md overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900"
              style={{ borderRadius: 16 }}
            >
              <motion.div layoutId={id("cover", active.id)} className="h-48" style={{ background: active.cover }} />
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close"
                className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60"
              >
                ✕
              </button>
              <div className="p-5">
                <motion.h3 id={id("title", active.id)} layoutId={id("title", active.id)} className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {active.title}
                </motion.h3>
                {active.subtitle && (
                  <motion.p layoutId={id("subtitle", active.id)} className="text-sm text-zinc-600 dark:text-zinc-400">
                    {active.subtitle}
                  </motion.p>
                )}
                <motion.div
                  className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                >
                  {active.content}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
