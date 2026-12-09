"use client";

import { motion } from "motion/react";
import { useEffect, useState, type MouseEvent, type RefObject } from "react";

type TocItem = {
  /** Id of the heading element on the page. */
  id: string;
  label: string;
  /** 2 for a section, 3 for a subsection. */
  level?: 2 | 3;
};

type TableOfContentsProps = {
  items: TocItem[];
  /** Scrolling element the headings live in. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Distance from the top of the scroll area at which a heading becomes current, in pixels. */
  offset?: number;
  title?: string;
  className?: string;
};

/** An "On this page" list that tracks the section you're reading with a marker that slides along its rail. */
export function TableOfContents({ items, containerRef, offset = 80, title = "On this page", className = "" }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const scroller: HTMLElement | Window = containerRef?.current ?? window;

    const update = () => {
      const top = scroller instanceof Window ? 0 : scroller.getBoundingClientRect().top;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top - top <= offset) current = item.id;
      }
      // At the very bottom, the last heading may never reach the offset line.
      const atBottom =
        scroller instanceof Window
          ? window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
          : scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if (atBottom && items.length) current = items[items.length - 1].id;
      setActiveId(current);
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items, containerRef, offset]);

  function go(e: MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scroller = containerRef?.current;
    const behavior = reduceMotion ? "auto" : "smooth";
    if (scroller) {
      scroller.scrollTo({ top: el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - offset + 8, behavior });
    } else {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset + 8, behavior });
    }
    history.replaceState(null, "", `#${id}`);
  }

  const activeIndex = items.findIndex((item) => item.id === activeId);

  return (
    <nav aria-label={title} className={`text-sm ${className}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">{title}</p>
      <ul className="relative border-l border-zinc-200 dark:border-white/10">
        {activeIndex >= 0 && (
          <motion.span
            aria-hidden
            className="absolute -left-px w-0.5 rounded-full bg-orange-500"
            initial={false}
            animate={{ top: activeIndex * 32 + 6, height: 20 }}
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
          />
        )}
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className="h-8">
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={active ? "location" : undefined}
                className={`block truncate py-1.5 leading-5 outline-none transition-colors focus-visible:text-orange-500 ${item.level === 3 ? "pl-7" : "pl-4"} ${
                  active ? "font-medium text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
