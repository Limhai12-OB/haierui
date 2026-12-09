"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState, type PointerEvent } from "react";

type MaskTextProps = {
  /** Text shown normally. */
  text: string;
  /** Text revealed inside the circle under the cursor. Should be about as long as `text`. */
  revealText: string;
  /** Diameter of the reveal circle in pixels. */
  size?: number;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
};

/** A headline with a circular lens that follows the cursor and shows a hidden second line underneath. */
export function MaskText({ text, revealText, size = 160, as = "h2", className = "" }: MaskTextProps) {
  const Tag = as;
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 400, damping: 40 });
  const y = useSpring(useMotionValue(0), { stiffness: 400, damping: 40 });
  const radius = useSpring(0, { stiffness: 300, damping: 30 });
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, black 98%, transparent 100%)`;

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (!active) {
      x.jump(nx);
      y.jump(ny);
    }
    x.set(nx);
    y.set(ny);
  }

  function setOpen(open: boolean) {
    setActive(open);
    if (reduceMotion) radius.jump(open ? size / 2 : 0);
    else radius.set(open ? size / 2 : 0);
  }

  return (
    <div
      className={`relative cursor-default select-none ${className}`}
      onPointerMove={onPointerMove}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
    >
      <Tag className="text-zinc-900 dark:text-white">{text}</Tag>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-orange-500 text-white"
        // Inherit padding so the hidden line sits exactly under the visible one.
        style={{ padding: "inherit", maskImage: mask, WebkitMaskImage: mask }}
      >
        <Tag className="m-0">{revealText}</Tag>
      </motion.div>
      <span className="sr-only">{revealText}</span>
    </div>
  );
}
