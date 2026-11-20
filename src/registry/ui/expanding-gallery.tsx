"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type GalleryItem = {
  title: string;
  subtitle?: string;
  /** Image URL. Without one, `className` (e.g. a gradient) is the background. */
  src?: string;
  /** Classes for the panel background. */
  className?: string;
};

type ExpandingGalleryProps = {
  items: GalleryItem[];
  /** Index that starts expanded. */
  defaultActive?: number;
  className?: string;
};

const spring = { type: "spring", stiffness: 260, damping: 30 } as const;

export function ExpandingGallery({ items, defaultActive = 0, className = "" }: ExpandingGalleryProps) {
  const [active, setActive] = useState(defaultActive);

  return (
    <div className={`flex h-64 w-full gap-2 ${className}`}>
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <motion.button
            key={item.title}
            type="button"
            aria-expanded={isActive}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`relative min-w-0 overflow-hidden rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${item.className ?? "bg-zinc-200 dark:bg-zinc-800"}`}
            initial={false}
            animate={{ flexGrow: isActive ? 5 : 1 }}
            style={{ flexBasis: 0 }}
            transition={spring}
          >
            {item.src && (
              <motion.img
                src={item.src}
                alt=""
                className="absolute inset-0 size-full object-cover"
                animate={{ scale: isActive ? 1 : 1.15 }}
                transition={spring}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            <AnimatePresence initial={false}>
              {isActive ? (
                <motion.div
                  key="text"
                  className="absolute inset-x-0 bottom-0 p-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { ...spring, delay: 0.12 } }}
                  exit={{ opacity: 0, y: 8, transition: { duration: 0.1 } }}
                >
                  <div className="truncate text-lg font-semibold text-white">{item.title}</div>
                  {item.subtitle && <div className="truncate text-sm text-white/75">{item.subtitle}</div>}
                </motion.div>
              ) : (
                <motion.span
                  key="index"
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-semibold tabular-nums text-white/80"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.15 } }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
