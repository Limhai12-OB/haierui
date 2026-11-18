"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  /** How strongly the button follows the cursor (0 to 1). */
  strength?: number;
  className?: string;
  onClick?: () => void;
};

export function MagneticButton({
  children,
  strength = 0.35,
  className = "",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 220, damping: 15, mass: 0.4 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  // The label moves a little further than the button for a parallax feel.
  const labelX = useTransform(springX, (v) => v * 0.4);
  const labelY = useTransform(springY, (v) => v * 0.4);

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.94 }}
      style={{ x: springX, y: springY }}
      className={`relative inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold shadow-lg shadow-zinc-900/20 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 dark:shadow-white/10 ${className}`}
    >
      <motion.span style={{ x: labelX, y: labelY }} className="inline-flex items-center gap-2">
        {children}
      </motion.span>
    </motion.button>
  );
}
