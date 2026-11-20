"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

type PaginationProps = {
  total: number;
  /** Controlled current page (1-based). */
  page?: number;
  /** Starting page when uncontrolled. */
  defaultPage?: number;
  onChange?: (page: number) => void;
  /** Pages shown on each side of the current one. */
  siblings?: number;
  className?: string;
};

type Slot = number | "start-gap" | "end-gap";

function pageSlots(page: number, total: number, siblings: number): Slot[] {
  const count = siblings * 2 + 5;
  const span = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (total <= count) return span(1, total);

  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, total);
  const edge = 3 + siblings * 2;

  if (left <= 3) return [...span(1, edge), "end-gap", total];
  if (right >= total - 2) return [1, "start-gap", ...span(total - edge + 1, total)];
  return [1, "start-gap", ...span(left, right), "end-gap", total];
}

const spring = { type: "spring", stiffness: 450, damping: 34 } as const;

export function Pagination({ total, page, defaultPage = 1, onChange, siblings = 1, className = "" }: PaginationProps) {
  const [internal, setInternal] = useState(defaultPage);
  const current = Math.min(Math.max(page ?? internal, 1), total);
  const id = useId();

  function go(next: number) {
    const clamped = Math.min(Math.max(next, 1), total);
    if (clamped === current) return;
    setInternal(clamped);
    onChange?.(clamped);
  }

  const arrow =
    "grid size-9 place-items-center rounded-full text-zinc-600 transition hover:bg-zinc-900/[0.06] hover:text-zinc-900 disabled:pointer-events-none disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white";

  return (
    <nav aria-label="Pagination" className={className}>
      <ul className="flex items-center gap-1">
        <li>
          <motion.button type="button" whileTap={{ scale: 0.88 }} className={arrow} disabled={current === 1} onClick={() => go(current - 1)} aria-label="Previous page">
            <Chevron flip />
          </motion.button>
        </li>
        {pageSlots(current, total, siblings).map((slot) => (
          <motion.li key={slot} layout transition={spring}>
            {typeof slot === "number" ? (
              <button
                type="button"
                onClick={() => go(slot)}
                aria-current={slot === current ? "page" : undefined}
                className={`relative grid h-9 min-w-9 place-items-center rounded-full px-2 text-sm font-medium tabular-nums transition-colors ${
                  slot === current ? "text-white dark:text-zinc-950" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {slot === current && (
                  <motion.span layoutId={`${id}-active`} className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white" transition={spring} />
                )}
                <span className="relative">{slot}</span>
              </button>
            ) : (
              <span className="grid h-9 w-6 place-items-center text-zinc-400" aria-hidden>
                …
              </span>
            )}
          </motion.li>
        ))}
        <li>
          <motion.button type="button" whileTap={{ scale: 0.88 }} className={arrow} disabled={current === total} onClick={() => go(current + 1)} aria-label="Next page">
            <Chevron />
          </motion.button>
        </li>
      </ul>
    </nav>
  );
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={`size-4 ${flip ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
