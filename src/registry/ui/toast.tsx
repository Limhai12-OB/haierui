"use client";

import { AnimatePresence, animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

/* ---------------------------------------------------------------------------
 * Usage:
 *   1. Render <Toaster /> once, e.g. in your root layout.
 *   2. Call toast("Hello"), toast.success("Saved"), toast.promise(...) anywhere.
 * ------------------------------------------------------------------------- */

type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading";

type ToastOptions = {
  description?: ReactNode;
  /** Milliseconds before auto-dismiss. Infinity keeps it open. */
  duration?: number;
  action?: { label: string; onClick: () => void };
  /** Pass an existing id to update that toast instead of adding a new one. */
  id?: number;
};

type ToastData = ToastOptions & {
  id: number;
  title: ReactNode;
  type: ToastType;
  /** Bumped on every update so the auto-dismiss timer restarts. */
  version: number;
};

/* ---------- Tiny global store (no context or provider needed) ---------- */

let toasts: ToastData[] = [];
let nextId = 1;
let nextVersion = 1;
const listeners = new Set<() => void>();
const EMPTY: ToastData[] = [];

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function show(title: ReactNode, type: ToastType, options: ToastOptions = {}) {
  const id = options.id ?? nextId++;
  const data: ToastData = { ...options, id, title, type, version: nextVersion++ };
  toasts = toasts.some((t) => t.id === id)
    ? toasts.map((t) => (t.id === id ? data : t))
    : [data, ...toasts];
  emit();
  return id;
}

function dismiss(id?: number) {
  toasts = id === undefined ? [] : toasts.filter((t) => t.id !== id);
  emit();
}

type Message<T> = ReactNode | ((value: T) => ReactNode);

export const toast = Object.assign(
  (title: ReactNode, options?: ToastOptions) => show(title, "default", options),
  {
    success: (title: ReactNode, options?: ToastOptions) => show(title, "success", options),
    error: (title: ReactNode, options?: ToastOptions) => show(title, "error", options),
    warning: (title: ReactNode, options?: ToastOptions) => show(title, "warning", options),
    info: (title: ReactNode, options?: ToastOptions) => show(title, "info", options),
    loading: (title: ReactNode, options?: ToastOptions) => show(title, "loading", options),
    dismiss,
    promise<T>(
      promise: Promise<T>,
      messages: { loading: ReactNode; success: Message<T>; error: Message<unknown> },
    ) {
      const id = show(messages.loading, "loading");
      promise.then(
        (value) =>
          show(typeof messages.success === "function" ? messages.success(value) : messages.success, "success", { id }),
        (error) =>
          show(typeof messages.error === "function" ? messages.error(error) : messages.error, "error", { id }),
      );
      return promise;
    },
  },
);

/* ------------------------------- Toaster ------------------------------- */

type Position = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

type ToasterProps = {
  position?: Position;
  /** Toasts visible in the collapsed stack. */
  visibleToasts?: number;
  /** Default milliseconds before auto-dismiss. */
  duration?: number;
};

const GAP = 10;

export function Toaster({ position = "bottom-right", visibleToasts = 3, duration = 4000 }: ToasterProps) {
  const list = useSyncExternalStore(subscribe, () => toasts, () => EMPTY);
  const [expanded, setExpanded] = useState(false);
  const [heights, setHeights] = useState<Record<number, number>>({});
  const isTop = position.startsWith("top");

  const horizontal = position.endsWith("left")
    ? "left-4 sm:left-6"
    : position.endsWith("right")
      ? "right-4 sm:right-6"
      : "left-1/2 -translate-x-1/2";

  const frontHeight = heights[list[0]?.id] ?? 64;
  // Each toast's distance from the edge when expanded = heights of the toasts before it.
  const sizes = list.map((t) => (heights[t.id] ?? 64) + GAP);
  const offsets = sizes.map((_, i) => sizes.slice(0, i).reduce((sum, h) => sum + h, 0));
  const stackHeight = sizes.reduce((sum, h) => sum + h, 0) - GAP;
  const isExpanded = expanded && list.length > 0;

  return (
    <ol
      aria-live="polite"
      aria-label="Notifications"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={`fixed z-[100] w-[356px] max-w-[calc(100vw-2rem)] ${horizontal} ${isTop ? "top-4 sm:top-6" : "bottom-4 sm:bottom-6"}`}
      style={{ height: isExpanded ? stackHeight : list.length ? frontHeight : 0 }}
    >
      <AnimatePresence>
        {list.map((t, index) => (
          <ToastItem
            key={t.id}
            toast={t}
            index={index}
            isTop={isTop}
            expanded={isExpanded}
            hidden={index >= visibleToasts && !isExpanded}
            offset={offsets[index]}
            frontHeight={frontHeight}
            defaultDuration={duration}
            total={list.length}
            onHeight={(h) => setHeights((prev) => (prev[t.id] === h ? prev : { ...prev, [t.id]: h }))}
          />
        ))}
      </AnimatePresence>
    </ol>
  );
}

/* ------------------------------ ToastItem ------------------------------ */

function ToastItem({
  toast: t,
  index,
  isTop,
  expanded,
  hidden,
  offset,
  frontHeight,
  defaultDuration,
  total,
  onHeight,
}: {
  toast: ToastData;
  index: number;
  isTop: boolean;
  expanded: boolean;
  hidden: boolean;
  offset: number;
  frontHeight: number;
  defaultDuration: number;
  total: number;
  onHeight: (height: number) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const remaining = useRef(0);
  const version = useRef(0);
  const dir = isTop ? 1 : -1;
  const lifetime = t.duration ?? (t.type === "loading" ? Infinity : defaultDuration);

  // Report our natural height so the stack can lay itself out.
  const onHeightRef = useRef(onHeight);
  useEffect(() => {
    onHeightRef.current = onHeight;
  });
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => onHeightRef.current(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-dismiss, paused while the stack is expanded (hovered).
  useEffect(() => {
    if (version.current !== t.version) {
      version.current = t.version;
      remaining.current = lifetime;
    }
    if (expanded || !Number.isFinite(remaining.current)) return;
    const start = Date.now();
    const timer = setTimeout(() => dismiss(t.id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - start;
    };
  }, [expanded, t.id, t.version, lifetime]);

  async function handleDragEnd(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) {
      await animate(x, Math.sign(info.offset.x || 1) * 420, { duration: 0.2 });
      dismiss(t.id);
    } else {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 35 });
    }
  }

  return (
    <motion.li
      className={`group absolute inset-x-0 cursor-grab touch-pan-y overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-zinc-900/95 shadow-xl shadow-zinc-900/10 dark:shadow-black/40 backdrop-blur active:cursor-grabbing ${
        isTop ? "top-0" : "bottom-0"
      }`}
      style={{
        x,
        zIndex: total - index,
        height: !expanded && index > 0 ? frontHeight : undefined,
        pointerEvents: hidden ? "none" : "auto",
      }}
      initial={{ opacity: 0, y: 60 * dir * -1, scale: 0.9 }}
      animate={{
        opacity: hidden ? 0 : 1,
        y: expanded ? offset * dir : index * 12 * dir,
        scale: expanded ? 1 : 1 - index * 0.05,
      }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      drag="x"
      dragMomentum={false}
      onDragEnd={handleDragEnd}
    >
      <div
        ref={contentRef}
        className={`flex items-start gap-3 p-4 transition-opacity ${!expanded && index > 0 ? "opacity-0" : "opacity-100"}`}
      >
        <ToastIcon type={t.type} />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium text-zinc-900 dark:text-white">{t.title}</div>
          {t.description && <div className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{t.description}</div>}
        </div>
        {t.action && (
          <button
            type="button"
            onClick={() => {
              t.action?.onClick();
              dismiss(t.id);
            }}
            className="shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold transition hover:bg-zinc-700 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            {t.action.label}
          </button>
        )}
        <button
          type="button"
          aria-label="Close"
          onClick={() => dismiss(t.id)}
          className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full text-zinc-500 opacity-0 transition hover:bg-zinc-900/10 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </motion.li>
  );
}

function ToastIcon({ type }: { type: ToastType }) {
  if (type === "default") return null;
  if (type === "loading") {
    return (
      <motion.svg
        className="mt-0.5 size-4 shrink-0 text-zinc-700 dark:text-zinc-300"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      >
        <path d="M12 3a9 9 0 1 0 9 9" />
      </motion.svg>
    );
  }
  const styles = {
    success: { color: "text-emerald-400", d: "M20 6 9 17l-5-5" },
    error: { color: "text-rose-400", d: "M18 6 6 18M6 6l12 12" },
    warning: { color: "text-amber-400", d: "M12 8v5M12 16.5v.5" },
    info: { color: "text-sky-400", d: "M12 11v6M12 7.5v.5" },
  }[type];
  return (
    <motion.svg
      className={`mt-0.5 size-4 shrink-0 ${styles.color}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.05 }}
    >
      <path d={styles.d} />
    </motion.svg>
  );
}
