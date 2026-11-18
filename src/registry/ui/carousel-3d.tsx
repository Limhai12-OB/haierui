"use client";

import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useState, type ReactNode } from "react";

type Carousel3DProps = {
  items: ReactNode[];
  /** Distance of each item from the center, in pixels. */
  radius?: number;
  itemWidth?: number;
  itemHeight?: number;
  /** Seconds for one full turn. */
  duration?: number;
  className?: string;
};

export function Carousel3D({
  items,
  radius = 230,
  itemWidth = 130,
  itemHeight = 180,
  duration = 24,
  className = "",
}: Carousel3DProps) {
  const rotation = useMotionValue(0);
  const [paused, setPaused] = useState(false);
  const step = 360 / items.length;

  useAnimationFrame((_, delta) => {
    if (!paused) rotation.set(rotation.get() + (360 / duration) * (delta / 1000));
  });

  return (
    <div
      className={`flex w-full touch-pan-y select-none items-center justify-center overflow-hidden [perspective:1100px] ${className}`}
      style={{ height: itemHeight + 120 }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div style={{ transform: "rotateX(-10deg)", transformStyle: "preserve-3d" }}>
        <motion.div
          className="relative cursor-grab active:cursor-grabbing"
          style={{ width: itemWidth, height: itemHeight, rotateY: rotation, transformStyle: "preserve-3d" }}
          // Drag sideways to spin it by hand.
          onPan={(_, info) => rotation.set(rotation.get() + info.delta.x * 0.4)}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="absolute inset-0"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
