"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

type NavItem = {
  label: string;
  icon: ReactNode;
};

type BottomNavigationProps = {
  items: NavItem[];
  /** Index that starts active. */
  defaultActive?: number;
  onChange?: (index: number) => void;
  className?: string;
};

const spring = { type: "spring", stiffness: 420, damping: 32 } as const;

export function BottomNavigation({ items, defaultActive = 0, onChange, className = "" }: BottomNavigationProps) {
  const [active, setActive] = useState(defaultActive);
  const id = useId();

  return (
    <nav
      aria-label="Main"
      className={`inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white p-1.5 shadow-lg shadow-zinc-900/5 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/30 ${className}`}
    >
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <motion.button
            key={item.label}
            type="button"
            layout
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              setActive(i);
              onChange?.(i);
            }}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            className={`relative flex h-11 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors ${
              isActive ? "text-orange-600 dark:text-orange-300" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            {isActive && (
              <motion.span layoutId={`${id}-active`} className="absolute inset-0 rounded-full bg-orange-500/10 dark:bg-orange-400/15" transition={spring} />
            )}
            <motion.span
              className="relative grid size-5 place-items-center [&>svg]:size-5"
              animate={isActive ? { y: [0, -4, 0], rotate: [0, -8, 0] } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.4 }}
            >
              {item.icon}
            </motion.span>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.span
                  className="relative overflow-hidden whitespace-nowrap"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={spring}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </nav>
  );
}
