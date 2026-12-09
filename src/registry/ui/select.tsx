"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Option = { value: string; label: string; icon?: ReactNode };

type SelectProps = {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Visible label above the trigger. */
  label?: string;
  className?: string;
};

/** A custom dropdown with a springy list, a sliding hover highlight and full keyboard support. */
export function Select({ options, value: controlled, defaultValue, onChange, placeholder = "Select…", label, className = "" }: SelectProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: "", time: 0 });
  const id = useId();
  const value = controlled ?? internal;
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-opt-${highlighted}`)?.scrollIntoView({ block: "nearest" });
  }, [open, highlighted, id]);

  function openList() {
    setHighlighted(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  }

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    setInternal(option.value);
    onChange?.(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onListKey(e: KeyboardEvent) {
    const last = options.length - 1;
    if (e.key === "ArrowDown") setHighlighted((i) => Math.min(last, i + 1));
    else if (e.key === "ArrowUp") setHighlighted((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setHighlighted(0);
    else if (e.key === "End") setHighlighted(last);
    else if (e.key === "Enter" || e.key === " ") choose(highlighted);
    else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
      if (e.key === "Escape") buttonRef.current?.focus();
      return;
    } else if (e.key.length === 1) {
      // Type to jump to an option.
      const now = e.timeStamp;
      const t = typeahead.current;
      t.text = now - t.time > 600 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
      t.time = now;
      const match = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
      if (match >= 0) setHighlighted(match);
    } else return;
    e.preventDefault();
  }

  return (
    <div ref={rootRef} className={`relative w-64 text-sm ${className}`}>
      {label && (
        <span id={`${id}-label`} className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
          {label}
        </span>
      )}
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={label ? `${id}-label ${id}-button` : undefined}
        id={`${id}-button`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openList();
          }
        }}
        className={`flex h-10 w-full items-center gap-2 rounded-xl border bg-white px-3 text-left outline-none transition-[border-color,box-shadow] dark:bg-zinc-900 ${
          open ? "border-orange-400 shadow-[0_0_0_4px_rgb(249_115_22/0.15)]" : "border-zinc-200 hover:border-zinc-300 focus-visible:border-orange-400 dark:border-white/10 dark:hover:border-white/20"
        }`}
      >
        {selected?.icon}
        <span className={`flex-1 truncate ${selected ? "text-zinc-900 dark:text-white" : "text-zinc-400"}`}>{selected?.label ?? placeholder}</span>
        <motion.svg viewBox="0 0 16 16" aria-hidden className="size-4 shrink-0 fill-none stroke-zinc-400" animate={{ rotate: open ? 180 : 0 }}>
          <path d="m4 6 4 4 4-4" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={label ? `${id}-label` : `${id}-button`}
            aria-activedescendant={`${id}-opt-${highlighted}`}
            onKeyDown={onListKey}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            style={{ transformOrigin: "top" }}
            className="absolute inset-x-0 top-full z-50 mt-2 max-h-64 overflow-auto rounded-xl border border-zinc-200 bg-white p-1 shadow-xl shadow-zinc-900/10 outline-none dark:border-white/10 dark:bg-zinc-900"
          >
            {options.map((option, i) => {
              const isSelected = option.value === value;
              return (
                <li
                  key={option.value}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={isSelected}
                  onPointerEnter={() => setHighlighted(i)}
                  onClick={() => choose(i)}
                  className="relative flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-zinc-700 dark:text-zinc-300"
                >
                  {highlighted === i && (
                    <motion.span
                      layoutId={`${id}-highlight`}
                      aria-hidden
                      className="absolute inset-0 rounded-lg bg-zinc-100 dark:bg-white/10"
                      transition={{ type: "spring", stiffness: 600, damping: 40 }}
                    />
                  )}
                  <span className="relative flex flex-1 items-center gap-2">
                    {option.icon}
                    {option.label}
                  </span>
                  {isSelected && (
                    <svg viewBox="0 0 16 16" aria-hidden className="relative size-4 fill-none stroke-orange-500">
                      <path d="M3.5 8.5l3 3 6-6.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
