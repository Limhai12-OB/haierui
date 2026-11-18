"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type MenuItem = { label: string; href?: string; onClick?: () => void };

type AnimatedMenuProps = {
  items: MenuItem[];
  /** Which side of the button the panel lines up with. */
  align?: "left" | "right";
  className?: string;
};

const line = "absolute left-1/2 top-1/2 -ml-2.5 -mt-px h-0.5 w-5 rounded-full bg-current";
const spring = { type: "spring", stiffness: 400, damping: 28 } as const;

export function AnimatedMenu({ items, align = "right", className = "" }: AnimatedMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on Escape or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="relative size-10 rounded-xl border border-zinc-200 bg-white text-zinc-900 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
      >
        <motion.span className={line} animate={open ? { y: 0, rotate: 45 } : { y: -6, rotate: 0 }} transition={spring} />
        <motion.span className={line} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }} transition={{ duration: 0.15 }} />
        <motion.span className={line} animate={open ? { y: 0, rotate: -45 } : { y: 6, rotate: 0 }} transition={spring} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            className={`absolute top-full z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-zinc-900/10 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/40 ${
              align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"
            }`}
            initial={{ opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -6, transition: { duration: 0.15 } }}
            transition={spring}
          >
            {items.map((item, i) => {
              const cls =
                "block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white";
              const close = () => {
                item.onClick?.();
                setOpen(false);
              };
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, ...spring }}
                >
                  {item.href ? (
                    <a href={item.href} onClick={close} className={cls}>
                      {item.label}
                    </a>
                  ) : (
                    <button type="button" onClick={close} className={cls}>
                      {item.label}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
