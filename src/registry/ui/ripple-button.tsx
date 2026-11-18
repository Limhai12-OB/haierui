"use client";

import { motion } from "motion/react";
import { useRef, useState, type ComponentProps, type PointerEvent } from "react";

type Ripple = { id: number; x: number; y: number; size: number };

type RippleButtonProps = ComponentProps<"button"> & {
  /** Color of the ripple wave. */
  rippleColor?: string;
};

export function RippleButton({
  children,
  className = "",
  rippleColor = "rgba(255, 255, 255, 0.35)",
  onPointerDown,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const ripple = {
      id: nextId.current++,
      x: event.clientX - rect.left - size / 2,
      y: event.clientY - rect.top - size / 2,
      size,
    };
    setRipples((prev) => [...prev, ripple]);
    onPointerDown?.(event);
  }

  return (
    <button
      onPointerDown={handlePointerDown}
      className={`relative overflow-hidden rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] ${className}`}
      {...props}
    >
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden
          className="pointer-events-none absolute rounded-full"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size, background: rippleColor }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onAnimationComplete={() =>
            setRipples((prev) => prev.filter((item) => item.id !== r.id))
          }
        />
      ))}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
