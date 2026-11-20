"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type DragEvent } from "react";

type FileDropzoneProps = {
  /** Same as the input's accept attribute, e.g. "image/*,.pdf". */
  accept?: string;
  /** Maximum number of files kept in the list. */
  maxFiles?: number;
  /** Called with the full list whenever it changes. Files stay on the device. */
  onFilesChange?: (files: File[]) => void;
  className?: string;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function FileDropzone({ accept, maxFiles = 5, onFilesChange, className = "" }: FileDropzoneProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0); // dragenter/leave fire for children too
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  function add(list: FileList | null) {
    if (!list?.length) return;
    const known = new Set(files.map((f) => `${f.name}:${f.size}`));
    const fresh = Array.from(list).filter((f) => !known.has(`${f.name}:${f.size}`));
    const next = [...files, ...fresh].slice(0, maxFiles);
    setFiles(next);
    onFilesChange?.(next);
  }

  function remove(file: File) {
    const next = files.filter((f) => f !== file);
    setFiles(next);
    onFilesChange?.(next);
  }

  const drag = {
    onDragEnter: (e: DragEvent) => {
      e.preventDefault();
      depth.current += 1;
      setDragging(true);
    },
    onDragOver: (e: DragEvent) => e.preventDefault(),
    onDragLeave: () => {
      depth.current -= 1;
      if (depth.current <= 0) setDragging(false);
    },
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      depth.current = 0;
      setDragging(false);
      add(e.dataTransfer.files);
    },
  };

  return (
    <div className={`w-full ${className}`}>
      <motion.label
        htmlFor={inputId}
        {...drag}
        animate={{ scale: dragging ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={`relative flex cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl px-6 py-7 text-center transition-colors focus-within:ring-2 focus-within:ring-orange-400 ${
          dragging ? "bg-orange-500/[0.07]" : "bg-zinc-50 hover:bg-zinc-100/70 dark:bg-zinc-900/60 dark:hover:bg-zinc-900"
        }`}
      >
        {/* Dashed border that marches while a file is dragged over. */}
        <svg className="pointer-events-none absolute inset-px size-[calc(100%-2px)] overflow-visible" aria-hidden>
          <rect
            width="100%"
            height="100%"
            rx="15"
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="7 6"
            className={`transition-colors ${dragging ? "animate-[dropzone-march_0.6s_linear_infinite] stroke-orange-500" : "stroke-zinc-300 dark:stroke-zinc-700"}`}
          />
        </svg>
        <style>{"@keyframes dropzone-march { to { stroke-dashoffset: -13; } }"}</style>

        <motion.span
          className="grid size-11 place-items-center rounded-full bg-white text-orange-500 shadow-sm dark:bg-zinc-800"
          animate={dragging ? { y: [0, -6, 0] } : { y: 0 }}
          transition={dragging ? { duration: 0.8, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4m0 0-4.5 4.5M12 4l4.5 4.5M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
          </svg>
        </motion.span>
        <span className="text-sm font-medium text-zinc-900 dark:text-white">{dragging ? "Drop to add" : "Drop files here"}</span>
        <span className="text-xs text-zinc-500">
          or <span className="font-medium text-orange-600 dark:text-orange-400">browse</span> · up to {maxFiles} files
        </span>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          multiple={maxFiles > 1}
          accept={accept}
          className="sr-only"
          onChange={(e) => {
            add(e.target.files);
            e.target.value = ""; // allow picking the same file again
          }}
        />
      </motion.label>

      <ul className="mt-2 space-y-1.5">
        <AnimatePresence initial={false}>
          {files.map((file) => (
            <motion.li
              key={`${file.name}:${file.size}`}
              layout
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-zinc-900">
                <span className="rounded bg-orange-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-orange-600 dark:text-orange-300">
                  {file.name.split(".").pop()?.slice(0, 4) || "file"}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-zinc-800 dark:text-zinc-200">{file.name}</span>
                <span className="text-xs tabular-nums text-zinc-500">{formatSize(file.size)}</span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => remove(file)}
                  className="grid size-6 place-items-center rounded-md text-zinc-400 transition hover:bg-zinc-900/[0.05] hover:text-zinc-800 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
