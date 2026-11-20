"use client";

import { AnimatePresence, animate, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

type TagInputProps = {
  /** Controlled tags. */
  value?: string[];
  /** Starting tags when uncontrolled. */
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  /** Maximum number of tags. */
  max?: number;
  label?: string;
  className?: string;
};

export function TagInput({
  value,
  defaultValue = [],
  onChange,
  placeholder = "Add a tag…",
  max = Infinity,
  label,
  className = "",
}: TagInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [draft, setDraft] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const tags = value ?? internal;
  const inputId = useId();

  function update(next: string[]) {
    setInternal(next);
    onChange?.(next);
  }

  function shake() {
    if (boxRef.current) animate(boxRef.current, { x: [0, -7, 7, -4, 4, 0] }, { duration: 0.35 });
  }

  function commit() {
    const tag = draft.trim().replace(/,$/, "");
    if (!tag) return;
    if (tags.some((t) => t.toLowerCase() === tag.toLowerCase()) || tags.length >= max) return shake();
    update([...tags, tag]);
    setDraft("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit();
    } else if (e.key === "Backspace" && !draft && tags.length) {
      update(tags.slice(0, -1));
    }
  }

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
      )}
      <div
        ref={boxRef}
        onClick={() => inputRef.current?.focus()}
        className="flex min-h-11 w-full cursor-text flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2 py-1.5 transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-400/15 dark:border-white/10 dark:bg-zinc-900"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {tags.map((tag) => (
            <motion.span
              key={tag}
              layout
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="inline-flex items-center gap-1 rounded-lg bg-orange-500/10 py-1 pl-2.5 pr-1 text-sm font-medium text-orange-700 dark:bg-orange-400/15 dark:text-orange-300"
            >
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={(e) => {
                  e.stopPropagation();
                  update(tags.filter((t) => t !== tag));
                }}
                className="grid size-4 place-items-center rounded-md transition hover:bg-orange-500/20"
              >
                <svg className="size-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        <motion.input
          layout
          ref={inputRef}
          id={inputId}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={commit}
          placeholder={tags.length ? "" : placeholder}
          className="min-w-24 flex-1 bg-transparent px-1 py-1 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-white"
        />
      </div>
    </div>
  );
}
