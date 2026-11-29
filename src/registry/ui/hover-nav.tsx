"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

type NavItem = { label: string; href: string };

type HoverNavProps = {
  items: NavItem[];
  /** Href of the current page. It gets a small dot under its label. */
  activeHref?: string;
  className?: string;
};

/** A row of links with a soft highlight that glides to whichever link you point at or focus. */
export function HoverNav({ items, activeHref, className = "" }: HoverNavProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const layoutId = useId();

  return (
    <nav className={className}>
      <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
        {items.map((item, i) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href} className="relative">
              <a
                href={item.href}
                aria-current={active ? "page" : undefined}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors ${
                  active || hovered === i ? "text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                {item.label}
                {active && (
                  <span aria-hidden className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-orange-500" />
                )}
              </a>
              <AnimatePresence>
                {hovered === i && (
                  <motion.span
                    layoutId={layoutId}
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-zinc-100 dark:bg-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
