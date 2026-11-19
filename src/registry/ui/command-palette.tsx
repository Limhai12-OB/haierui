"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";

type Command = {
  id: string;
  label: string;
  group?: string;
  icon?: ReactNode;
  /** Shown on the right, e.g. "⌘N". */
  shortcut?: string;
  onSelect?: () => void;
};

type CommandPaletteProps = {
  commands: Command[];
  placeholder?: string;
  /** Open with ⌘K / Ctrl+K from anywhere on the page. */
  hotkey?: boolean;
  /** Render the built-in "Search…" trigger button. */
  showTrigger?: boolean;
};

export function CommandPalette({
  commands,
  placeholder = "Type a command or search…",
  hotkey = true,
  showTrigger = true,
}: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const pillId = useId();

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey]);

  const q = query.trim().toLowerCase();
  const results = commands.filter((c) => !q || c.label.toLowerCase().includes(q) || c.group?.toLowerCase().includes(q));
  const groups = [...new Set(results.map((c) => c.group ?? ""))];

  function close() {
    setOpen(false);
    setQuery("");
    setActive(0);
  }

  function run(command: Command | undefined) {
    if (!command) return;
    command.onSelect?.();
    close();
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      close();
    }
  }

  return (
    <>
      {showTrigger && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex w-64 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-500 shadow-sm transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white/20"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="flex-1 text-left">Search…</span>
          {hotkey && (
            <kbd className="rounded-md border border-zinc-200 px-1.5 py-0.5 font-sans text-[11px] dark:border-white/10">⌘K</kbd>
          )}
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div key="palette" className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-[15vh]">
            <motion.div
              className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/20 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/50"
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8, transition: { duration: 0.12 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            >
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={placeholder}
                aria-label="Search commands"
                className="w-full border-b border-zinc-200 bg-transparent px-4 py-3.5 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:border-white/10 dark:text-white"
              />
              <div className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 && <p className="px-3 py-8 text-center text-sm text-zinc-500">No results for “{query}”.</p>}
                {groups.map((group) => (
                  <div key={group || "default"} className="mb-1">
                    {group && <p className="px-3 pb-1 pt-2 text-xs font-medium text-zinc-400">{group}</p>}
                    {results
                      .filter((c) => (c.group ?? "") === group)
                      .map((command) => {
                        const index = results.indexOf(command);
                        const isActive = index === active;
                        return (
                          <button
                            key={command.id}
                            type="button"
                            onMouseMove={() => setActive(index)}
                            onClick={() => run(command)}
                            className={`relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                              isActive ? "text-zinc-900 dark:text-white" : "text-zinc-600 dark:text-zinc-400"
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId={pillId}
                                className="absolute inset-0 rounded-lg bg-zinc-900/[0.06] dark:bg-white/10"
                                transition={{ type: "spring", stiffness: 500, damping: 38 }}
                              />
                            )}
                            {command.icon && <span className="relative [&>svg]:size-4">{command.icon}</span>}
                            <span className="relative flex-1">{command.label}</span>
                            {command.shortcut && (
                              <kbd className="relative font-sans text-xs text-zinc-400">{command.shortcut}</kbd>
                            )}
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
