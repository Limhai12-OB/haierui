"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

type Tab = { id: string; label: string };

type AnimatedTabsProps = {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (id: string) => void;
  className?: string;
};

export function AnimatedTabs({
  tabs,
  defaultTab,
  onChange,
  className = "",
}: AnimatedTabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  // Unique per instance so several tab bars on one page don't share a pill.
  const pillId = useId();

  return (
    <div
      role="tablist"
      className={`inline-flex items-center gap-1 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80 p-1 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              setActive(tab.id);
              onChange?.(tab.id);
            }}
            className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
              isActive ? "text-white dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
