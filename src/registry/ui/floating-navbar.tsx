"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState, type ReactNode, type RefObject } from "react";

type FloatingNavbarProps = {
  items: { label: string; href: string }[];
  /** Shown on the left, e.g. a logo. */
  brand?: ReactNode;
  /** Shown on the right, e.g. a sign-up button. */
  action?: ReactNode;
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Pin to the top of the viewport. Turn off to place it yourself, e.g. sticky inside a scroll box. */
  fixed?: boolean;
  className?: string;
};

/** A pill navbar that tucks away as you scroll down, comes back when you scroll up and tightens once you leave the top. */
export function FloatingNavbar({ items, brand, action, containerRef, fixed = true, className = "" }: FloatingNavbarProps) {
  const { scrollY } = useScroll({ container: containerRef });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    if (Math.abs(y - previous) < 4) return;
    setHidden(y > previous && y > 80);
  });

  return (
    <div className={`${fixed ? "fixed inset-x-0 top-4" : "sticky top-3"} z-50 flex justify-center px-4 ${className}`}>
      <motion.nav
        onFocusCapture={() => setHidden(false)}
        initial={false}
        animate={{ y: hidden ? "-150%" : 0, opacity: hidden ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
        className={`flex w-full items-center gap-2 rounded-full border py-1.5 pl-4 pr-1.5 transition-[max-width,background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? "max-w-md border-zinc-200 bg-white/80 shadow-lg shadow-zinc-900/5 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/80"
            : "max-w-xl border-transparent bg-transparent"
        }`}
      >
        {brand && <div className="mr-auto flex shrink-0 items-center text-sm font-semibold text-zinc-900 dark:text-white">{brand}</div>}
        <ul className={`flex items-center gap-1 ${brand ? "" : "mr-auto"}`}>
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3 py-1.5 text-sm text-zinc-600 outline-none transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {action}
      </motion.nav>
    </div>
  );
}
