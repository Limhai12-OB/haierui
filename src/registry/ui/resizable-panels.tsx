"use client";

import { motion } from "motion/react";
import { Children, Fragment, useRef, useState, type PointerEvent, type ReactNode } from "react";

type ResizablePanelsProps = {
  /** One child per panel. */
  children: ReactNode;
  /** Starting sizes in percent, one per panel. Defaults to equal sizes. */
  defaultSizes?: number[];
  /** Smallest a panel can get, in percent. */
  minSize?: number;
  direction?: "horizontal" | "vertical";
  onResize?: (sizes: number[]) => void;
  className?: string;
};

/** Panels split by handles you can drag, nudge with the arrow keys or double-click to reset. */
export function ResizablePanels({
  children,
  defaultSizes,
  minSize = 15,
  direction = "horizontal",
  onResize,
  className = "",
}: ResizablePanelsProps) {
  const panels = Children.toArray(children);
  const initial = defaultSizes?.length === panels.length ? defaultSizes : panels.map(() => 100 / panels.length);
  const [sizes, setSizes] = useState(initial);
  const [active, setActive] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ index: number; start: number; sizes: number[] } | null>(null);
  const horizontal = direction === "horizontal";

  function resize(index: number, startSizes: number[], delta: number) {
    const pair = startSizes[index] + startSizes[index + 1];
    const a = Math.min(pair - minSize, Math.max(minSize, startSizes[index] + delta));
    const next = [...startSizes];
    next[index] = a;
    next[index + 1] = pair - a;
    setSizes(next);
    onResize?.(next);
  }

  function onPointerDown(e: PointerEvent, index: number) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { index, start: horizontal ? e.clientX : e.clientY, sizes };
    setActive(index);
  }

  function onPointerMove(e: PointerEvent) {
    const drag = dragRef.current;
    const container = containerRef.current;
    if (!drag || !container) return;
    const total = horizontal ? container.clientWidth : container.clientHeight;
    const moved = (horizontal ? e.clientX : e.clientY) - drag.start;
    resize(drag.index, drag.sizes, (moved / total) * 100);
  }

  function onPointerUp() {
    dragRef.current = null;
    setActive(null);
  }

  return (
    <div
      ref={containerRef}
      className={`flex overflow-hidden ${horizontal ? "flex-row" : "flex-col"} ${active !== null ? "select-none" : ""} ${className}`}
    >
      {panels.map((panel, i) => (
        <Fragment key={i}>
          <div className="min-h-0 min-w-0 overflow-auto" style={{ flex: `${sizes[i]} 1 0px` }}>
            {panel}
          </div>
          {i < panels.length - 1 && (
            <div
              role="separator"
              tabIndex={0}
              aria-orientation={horizontal ? "vertical" : "horizontal"}
              aria-valuenow={Math.round(sizes[i])}
              aria-valuemin={minSize}
              aria-valuemax={Math.round(sizes[i] + sizes[i + 1] - minSize)}
              aria-label="Resize panels"
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onDoubleClick={() => {
                setSizes(initial);
                onResize?.(initial);
              }}
              onKeyDown={(e) => {
                const back = horizontal ? "ArrowLeft" : "ArrowUp";
                const forward = horizontal ? "ArrowRight" : "ArrowDown";
                if (e.key !== back && e.key !== forward) return;
                e.preventDefault();
                resize(i, sizes, (e.key === forward ? 1 : -1) * (e.shiftKey ? 10 : 2));
              }}
              className={`group relative flex flex-none touch-none items-center justify-center outline-none ${
                horizontal ? "w-3 cursor-col-resize" : "h-3 cursor-row-resize"
              }`}
            >
              <motion.span
                initial={false}
                animate={{ scale: active === i ? 1.4 : 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`rounded-full bg-zinc-300 transition-colors group-hover:bg-orange-400 group-focus-visible:bg-orange-500 dark:bg-zinc-700 ${
                  horizontal ? "h-8 w-1" : "h-1 w-8"
                } ${active === i ? "!bg-orange-500" : ""}`}
              />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
