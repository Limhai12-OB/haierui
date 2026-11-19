"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

type SidebarItem = {
  label: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
};

type CollapsibleSidebarProps = {
  items: SidebarItem[];
  /** Brand or logo shown at the top. Receives the collapsed state. */
  header?: (collapsed: boolean) => ReactNode;
  defaultCollapsed?: boolean;
  defaultActive?: number;
  className?: string;
};

const spring = { type: "spring", stiffness: 300, damping: 30 } as const;

export function CollapsibleSidebar({
  items,
  header,
  defaultCollapsed = false,
  defaultActive = 0,
  className = "",
}: CollapsibleSidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [active, setActive] = useState(defaultActive);
  const pillId = useId();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 68 : 220 }}
      transition={spring}
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      {header && <div className="mb-3 flex h-10 items-center px-1">{header(collapsed)}</div>}

      <nav className="flex flex-1 flex-col gap-1">
        {items.map((item, i) => {
          const isActive = i === active;
          const content = (
            <>
              {isActive && (
                <motion.span
                  layoutId={pillId}
                  className="absolute inset-0 rounded-xl bg-zinc-900/[0.06] dark:bg-white/10"
                  transition={spring}
                />
              )}
              <span className="relative grid size-5 shrink-0 place-items-center [&>svg]:size-5">{item.icon}</span>
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    className="relative whitespace-nowrap"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.08 } }}
                    exit={{ opacity: 0, x: -6, transition: { duration: 0.1 } }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </>
          );
          const cls = `relative flex h-10 items-center gap-3 rounded-xl px-[11px] text-sm font-medium transition-colors ${
            isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          }`;
          const select = () => {
            setActive(i);
            item.onClick?.();
          };
          return item.href ? (
            <a key={item.label} href={item.href} onClick={select} title={collapsed ? item.label : undefined} aria-current={isActive ? "page" : undefined} className={cls}>
              {content}
            </a>
          ) : (
            <button key={item.label} type="button" onClick={select} title={collapsed ? item.label : undefined} aria-current={isActive ? "page" : undefined} className={cls}>
              {content}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        className="mt-2 flex h-10 items-center rounded-xl px-[11px] text-zinc-500 transition hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white"
      >
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={spring}
        >
          <path d="M15 18l-6-6 6-6" />
        </motion.svg>
      </button>
    </motion.aside>
  );
}
