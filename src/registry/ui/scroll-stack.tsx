"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode, type RefObject } from "react";

type ScrollStackProps = {
  /** The cards, in order. Each one sticks and the next slides over it. */
  items: ReactNode[];
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Distance from the top at which the first card sticks, in pixels. */
  top?: number;
  /** Extra offset for each following card so the edges of earlier ones peek out, in pixels. */
  peek?: number;
  /** Scroll distance between cards, in pixels. */
  spacing?: number;
  /** How much each card behind the top one shrinks. */
  scaleStep?: number;
  className?: string;
};

function StackCard({
  children,
  index,
  total,
  progress,
  top,
  peek,
  scaleStep,
}: {
  children: ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
  top: number;
  peek: number;
  scaleStep: number;
}) {
  const reduceMotion = useReducedMotion();
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * scaleStep]);
  const brightness = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.08]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <div className="sticky" style={{ top: top + index * peek }}>
      <motion.div className="origin-top" style={reduceMotion ? undefined : { scale, filter }}>
        {children}
      </motion.div>
    </div>
  );
}

/** A stack of cards that pin one over another as you scroll, the ones underneath shrinking back. */
export function ScrollStack({ items, containerRef, top = 24, peek = 14, spacing = 96, scaleStep = 0.05, className = "" }: ScrollStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, container: containerRef, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className={`relative flex flex-col ${className}`} style={{ gap: spacing }}>
      {items.map((item, i) => (
        <StackCard key={i} index={i} total={items.length} progress={scrollYProgress} top={top} peek={peek} scaleStep={scaleStep}>
          {item}
        </StackCard>
      ))}
    </div>
  );
}
