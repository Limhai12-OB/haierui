"use client";

import { motion } from "motion/react";
import { useState, type KeyboardEvent, type ReactNode } from "react";

type FlipCardProps = {
  front: ReactNode;
  back: ReactNode;
  /** Flip on hover (and keyboard focus), or on click / Enter. */
  trigger?: "hover" | "click";
  /** Set the card size here, e.g. "h-72 w-56". */
  className?: string;
};

const face = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;

export function FlipCard({ front, back, trigger = "hover", className = "h-72 w-56" }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handlers =
    trigger === "hover"
      ? {
          onPointerEnter: () => setFlipped(true),
          onPointerLeave: () => setFlipped(false),
          onFocus: () => setFlipped(true),
          onBlur: () => setFlipped(false),
        }
      : {
          role: "button" as const,
          "aria-pressed": flipped,
          onClick: () => setFlipped((f) => !f),
          onKeyDown: (e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          },
        };

  return (
    <div
      tabIndex={0}
      className={`cursor-pointer rounded-2xl outline-none [perspective:1000px] focus-visible:ring-2 focus-visible:ring-orange-400/60 ${className}`}
      {...handlers}
    >
      <motion.div
        className="relative size-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
      >
        <div className="absolute inset-0" style={face}>
          {front}
        </div>
        <div className="absolute inset-0" style={{ ...face, transform: "rotateY(180deg)" }}>
          {back}
        </div>
      </motion.div>
    </div>
  );
}
