"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type ReactNode } from "react";

type DockItem = {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
};

type DockProps = {
  items: DockItem[];
  /** Icon size in pixels at rest. */
  size?: number;
  /** Icon size in pixels right under the pointer. */
  magnification?: number;
  /** How far (px) from the pointer icons start to grow. */
  distance?: number;
  className?: string;
};

export function Dock({
  items,
  size = 44,
  magnification = 72,
  distance = 140,
  className = "",
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onPointerMove={(e) => mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      style={{ height: size + 18 }}
      className={`mx-auto flex items-end gap-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80 px-3 pb-2 backdrop-blur-md ${className}`}
    >
      {items.map((item) => (
        <DockIcon
          key={item.label}
          item={item}
          mouseX={mouseX}
          size={size}
          magnification={magnification}
          distance={distance}
        />
      ))}
    </div>
  );
}

function DockIcon({
  item,
  mouseX,
  size,
  magnification,
  distance,
}: {
  item: DockItem;
  mouseX: MotionValue<number>;
  size: number;
  magnification: number;
  distance: number;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const offset = useTransform(mouseX, (x) => {
    const rect = ref.current?.getBoundingClientRect();
    return rect ? x - rect.left - rect.width / 2 : Infinity;
  });
  const target = useTransform(offset, [-distance, 0, distance], [size, magnification, size]);
  const width = useSpring(target, { mass: 0.1, stiffness: 170, damping: 12 });

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={item.label}
      onClick={item.onClick}
      style={{ width, height: width }}
      className="group relative grid shrink-0 place-items-center rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 [&>svg]:size-1/2"
    >
      {item.icon}
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-2 py-1 text-xs text-zinc-900 dark:text-white opacity-0 transition-opacity group-hover:opacity-100">
        {item.label}
      </span>
    </motion.button>
  );
}
