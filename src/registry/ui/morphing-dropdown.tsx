"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type DropdownItem = {
  label: string;
  /** What the panel shows while this item is active. */
  content: ReactNode;
};

type MorphingDropdownProps = {
  items: DropdownItem[];
  className?: string;
};

type Size = { width: number; height: number };

const spring = { type: "spring", stiffness: 380, damping: 32 } as const;

export function MorphingDropdown({ items, className = "" }: MorphingDropdownProps) {
  const [active, setActive] = useState<number | null>(null);
  // -1 / 1: which side the new content slides in from.
  const [direction, setDirection] = useState(0);
  const [sizes, setSizes] = useState<Record<number, Size>>({});
  const id = useId();

  function open(index: number) {
    if (index === active) return;
    setDirection(active === null ? 0 : index > active ? 1 : -1);
    setActive(index);
  }

  const size = active !== null ? sizes[active] : undefined;

  return (
    <nav
      className={`relative ${className}`}
      onMouseLeave={() => setActive(null)}
      onKeyDown={(e) => e.key === "Escape" && setActive(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
      }}
    >
      <ul className="flex gap-1 rounded-full border border-zinc-200 bg-white/80 p-1 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-900/80">
        {items.map((item, i) => (
          <li key={item.label}>
            <button
              type="button"
              aria-expanded={active === i}
              onMouseEnter={() => open(i)}
              onFocus={() => open(i)}
              onClick={() => (active === i ? setActive(null) : open(i))}
              className="relative flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium text-zinc-700 outline-none transition-colors hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-orange-400 dark:text-zinc-300 dark:hover:text-white"
            >
              {active === i && (
                <motion.span
                  layoutId={`${id}-pill`}
                  className="absolute inset-0 rounded-full bg-zinc-900/[0.06] dark:bg-white/10"
                  transition={spring}
                />
              )}
              <span className="relative">{item.label}</span>
              <motion.svg
                className="relative size-3 opacity-60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                animate={{ rotate: active === i ? 180 : 0 }}
              >
                <path d="m6 9 6 6 6-6" />
              </motion.svg>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="absolute left-1/2 top-full z-20 -translate-x-1/2 pt-2"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15 } }}
            transition={spring}
          >
            <motion.div
              className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-900/10 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/40"
              animate={size}
              transition={spring}
            >
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={active}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -48 }}
                  transition={spring}
                >
                  <Measure onSize={(s) => setSizes((prev) => (sameSize(prev[active], s) ? prev : { ...prev, [active]: s }))}>
                    {items[active].content}
                  </Measure>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function sameSize(a: Size | undefined, b: Size) {
  return a?.width === b.width && a?.height === b.height;
}

/** Reports its natural size so the panel can animate between contents. */
function Measure({ onSize, children }: { onSize: (size: Size) => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onSizeRef = useRef(onSize);
  useEffect(() => {
    onSizeRef.current = onSize;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => onSizeRef.current({ width: el.offsetWidth, height: el.offsetHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="w-max">
      {children}
    </div>
  );
}
