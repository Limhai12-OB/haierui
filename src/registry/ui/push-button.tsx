"use client";

import type { ComponentProps, CSSProperties } from "react";

type PushButtonProps = ComponentProps<"button"> & {
  /** Face color of the button. */
  color?: string;
  /** Color of the side you see under the face. Defaults to a darker shade of `color`. */
  edgeColor?: string;
  /** How far the face sits above its base, in pixels. */
  depth?: number;
};

/** A chunky 3D button whose face sinks into its base when pressed. */
export function PushButton({
  color = "#f97316",
  edgeColor,
  depth = 6,
  className = "",
  style,
  children,
  ...props
}: PushButtonProps) {
  const vars = {
    "--face": color,
    "--edge": edgeColor ?? `color-mix(in oklab, ${color}, black 30%)`,
    "--depth": `${depth}px`,
    ...style,
  } as CSSProperties;

  return (
    <button
      className={`group relative inline-flex rounded-xl pt-0 outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 focus-visible:ring-offset-4 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-zinc-950 ${className}`}
      style={{ ...vars, paddingBottom: "var(--depth)" }}
      {...props}
    >
      {/* The base: always in place, the face moves down onto it. */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 top-[var(--depth)] rounded-xl bg-[var(--edge)]" />
      <span className="relative inline-flex items-center gap-2 rounded-xl bg-[var(--face)] px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] transition-transform duration-150 ease-out [transform:translateY(0)] group-hover:[transform:translateY(-1px)] group-active:duration-75 group-active:[transform:translateY(var(--depth))] motion-reduce:transition-none">
        {children}
      </span>
    </button>
  );
}
