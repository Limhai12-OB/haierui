"use client";

import { Reorder, useDragControls } from "motion/react";
import { useState, type KeyboardEvent } from "react";

type ReorderItem = {
  id: string;
  label: string;
  description?: string;
};

type ReorderListProps = {
  items: ReorderItem[];
  /** Called with the new order after every move. */
  onReorder?: (items: ReorderItem[]) => void;
  className?: string;
};

export function ReorderList({ items: initial, onReorder, className = "" }: ReorderListProps) {
  const [items, setItems] = useState(initial);

  function update(next: ReorderItem[]) {
    setItems(next);
    onReorder?.(next);
  }

  // Keyboard support: arrow keys on a handle move that item.
  function move(index: number, by: number) {
    const target = index + by;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    update(next);
  }

  return (
    <Reorder.Group axis="y" values={items} onReorder={update} className={`flex w-full flex-col gap-2 ${className}`}>
      {items.map((item, i) => (
        <Row key={item.id} item={item} position={i + 1} onMove={(by) => move(i, by)} />
      ))}
    </Reorder.Group>
  );
}

function Row({ item, position, onMove }: { item: ReorderItem; position: number; onMove: (by: number) => void }) {
  const controls = useDragControls();

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      onMove(e.key === "ArrowUp" ? -1 : 1);
    }
  }

  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      className="relative flex select-none items-center gap-3 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-zinc-900"
      whileDrag={{ scale: 1.03, boxShadow: "0 12px 30px -8px rgba(0,0,0,0.25)", zIndex: 10 }}
      transition={{ type: "spring", stiffness: 500, damping: 35 }}
    >
      <button
        type="button"
        aria-label={`Move ${item.label}. Use arrow keys.`}
        onPointerDown={(e) => {
          e.preventDefault();
          controls.start(e);
        }}
        onKeyDown={onKeyDown}
        className="grid size-7 shrink-0 cursor-grab touch-none place-items-center rounded-md text-zinc-400 transition hover:bg-zinc-900/[0.05] hover:text-zinc-700 focus-visible:outline-2 focus-visible:outline-orange-400 active:cursor-grabbing dark:hover:bg-white/10 dark:hover:text-zinc-200"
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
          {[6, 12, 18].map((y) => (
            <g key={y}>
              <circle cx="9" cy={y} r="1.6" />
              <circle cx="15" cy={y} r="1.6" />
            </g>
          ))}
        </svg>
      </button>
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-orange-500/10 text-xs font-semibold tabular-nums text-orange-600 dark:bg-orange-400/15 dark:text-orange-300">
        {position}
      </span>
      <div className="min-w-0">
        <div className="truncate text-sm font-medium text-zinc-900 dark:text-white">{item.label}</div>
        {item.description && <div className="truncate text-xs text-zinc-500">{item.description}</div>}
      </div>
    </Reorder.Item>
  );
}
