"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

type RadialMenuItem = {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
};

type RadialMenuProps = {
  items: RadialMenuItem[];
  /** Distance of the items from the button, in pixels. */
  radius?: number;
  /** Angle of the first item in degrees (0 = right, -90 = up). */
  startAngle?: number;
  /** Total arc the items are spread over, in degrees. */
  spread?: number;
  className?: string;
};

export function RadialMenu({
  items,
  radius = 100,
  startAngle = -180,
  spread = 180,
  className = "",
}: RadialMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`relative grid place-items-center ${className}`}>
      <AnimatePresence>
        {open &&
          items.map((item, i) => {
            const step = items.length > 1 ? spread / (items.length - 1) : 0;
            const angle = ((startAngle + step * i) * Math.PI) / 180;
            return (
              <motion.button
                key={item.label}
                type="button"
                aria-label={item.label}
                title={item.label}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className="absolute grid size-11 place-items-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 shadow-lg transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-white [&>svg]:size-5"
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={{ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, scale: 1, opacity: 1 }}
                exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 22, delay: i * 0.04 }}
              >
                {item.icon}
              </motion.button>
            );
          })}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        animate={{ rotate: open ? 135 : 0 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="relative z-10 grid size-14 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg shadow-rose-500/30"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </motion.button>
    </div>
  );
}
