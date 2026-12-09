"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

type SearchInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called on Enter. */
  onSearch?: (value: string) => void;
  placeholder?: string;
  /** Width when collapsed and expanded, in pixels. */
  width?: [number, number];
  /** Key that focuses the input from anywhere, used with ⌘ or Ctrl. Pass null to turn it off. */
  shortcut?: string | null;
  className?: string;
};

/** A compact search field that stretches open on focus, with a clear button and a ⌘K shortcut. */
export function SearchInput({
  value: controlled,
  defaultValue = "",
  onChange,
  onSearch,
  placeholder = "Search…",
  width = [180, 300],
  shortcut = "k",
  className = "",
}: SearchInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const value = controlled ?? internal;
  const open = focused || value.length > 0;

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === shortcut.toLowerCase()) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);

  function set(next: string) {
    setInternal(next);
    onChange?.(next);
  }

  return (
    <motion.div
      role="search"
      initial={false}
      animate={{ width: open ? width[1] : width[0] }}
      transition={{ type: "spring", stiffness: 400, damping: 32 }}
      className={`relative flex h-10 items-center rounded-full border bg-white text-sm transition-[border-color,box-shadow] dark:bg-zinc-900 ${
        focused
          ? "border-orange-400 shadow-[0_0_0_4px_rgb(249_115_22/0.15)]"
          : "border-zinc-200 dark:border-white/10"
      } ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <motion.svg
        viewBox="0 0 20 20"
        aria-hidden
        className="pointer-events-none ml-3.5 size-4 shrink-0 fill-none stroke-current text-zinc-400"
        animate={{ rotate: focused ? -12 : 0, scale: focused ? 1.1 : 1 }}
      >
        <circle cx="8.5" cy="8.5" r="5.5" strokeWidth={2} />
        <path d="m13 13 4 4" strokeWidth={2} strokeLinecap="round" />
      </motion.svg>
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={value}
        onChange={(e) => set(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSearch?.(value);
          if (e.key === "Escape") {
            if (value) set("");
            else inputRef.current?.blur();
          }
        }}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-white [&::-webkit-search-cancel-button]:appearance-none"
      />
      <div className="mr-1.5 grid shrink-0 place-items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          {value ? (
            <motion.button
              key="clear"
              type="button"
              aria-label="Clear search"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                set("");
                inputRef.current?.focus();
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="grid size-7 place-items-center rounded-full text-zinc-400 outline-none hover:bg-zinc-100 hover:text-zinc-700 focus-visible:ring-2 focus-visible:ring-orange-500 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <svg viewBox="0 0 16 16" className="size-3.5 stroke-current" aria-hidden>
                <path d="M4 4l8 8M12 4l-8 8" strokeWidth={2} strokeLinecap="round" />
              </svg>
            </motion.button>
          ) : (
            shortcut && (
              <motion.kbd
                key="kbd"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mr-1 rounded-md border border-zinc-200 px-1.5 py-0.5 font-sans text-[11px] text-zinc-400 dark:border-white/10"
              >
                ⌘{shortcut.toUpperCase()}
              </motion.kbd>
            )
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
