"use client";

import { useRef, type ComponentProps, type PointerEvent } from "react";

type SpotlightCardProps = ComponentProps<"div"> & {
  /** Color at the center of the spotlight. */
  spotlightColor?: string;
  /** Diameter of the spotlight in pixels. */
  size?: number;
};

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(251, 146, 60, 0.18)",
  size = 360,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/70 p-6 ${className}`}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(${size}px circle at var(--spot-x) var(--spot-y), ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
