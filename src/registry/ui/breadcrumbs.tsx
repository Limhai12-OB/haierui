"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Crumb = { label: string; href?: string };

type BreadcrumbsProps = {
  items: Crumb[];
  /** Items shown before the middle collapses into "…". Must be at least 2. */
  maxVisible?: number;
  className?: string;
};

function Separator() {
  return (
    <svg aria-hidden className="size-3.5 shrink-0 text-zinc-400 dark:text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** A breadcrumb trail whose hidden middle unfolds when you click the ellipsis. */
export function Breadcrumbs({ items, maxVisible = 3, className = "" }: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  const keep = Math.max(2, maxVisible);
  const collapsible = !expanded && items.length > keep;
  // Show the first item and the last (keep - 1) items.
  const hiddenEnd = items.length - (keep - 1);

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1 text-sm" onMouseLeave={() => setHovered(null)}>
        <AnimatePresence initial={false}>
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            const hidden = collapsible && i > 0 && i < hiddenEnd;
            if (hidden && i !== 1) return null;

            const key = hidden ? "ellipsis" : `${i}-${item.label}`;
            return [
              i > 0 && (
                <motion.li
                  key={`sep-${key}`}
                  layout
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex"
                >
                  <Separator />
                </motion.li>
              ),
              <motion.li
                key={key}
                layout
                initial={{ opacity: 0, x: -8, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(4px)" }}
                transition={{ type: "spring", stiffness: 400, damping: 32, delay: expanded && i > 0 && i < hiddenEnd ? (i - 1) * 0.05 : 0 }}
                className="relative"
                onMouseEnter={() => setHovered(i)}
              >
                {hovered === i && !isLast && (
                  <motion.span
                    layoutId="breadcrumb-hover"
                    className="absolute inset-0 rounded-lg bg-zinc-100 dark:bg-white/10"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                {hidden ? (
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    aria-label={`Show ${hiddenEnd - 1} more`}
                    className="relative rounded-lg px-2 py-1 text-zinc-500 outline-none hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-zinc-400 dark:hover:text-white"
                  >
                    …
                  </button>
                ) : isLast ? (
                  <span aria-current="page" className="relative block px-2 py-1 font-medium text-zinc-900 dark:text-white">
                    {item.label}
                  </span>
                ) : (
                  <a
                    href={item.href ?? "#"}
                    className="relative block rounded-lg px-2 py-1 text-zinc-500 outline-none transition-colors hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-zinc-400 dark:hover:text-white"
                  >
                    {item.label}
                  </a>
                )}
              </motion.li>,
            ];
          })}
        </AnimatePresence>
      </ol>
    </nav>
  );
}
