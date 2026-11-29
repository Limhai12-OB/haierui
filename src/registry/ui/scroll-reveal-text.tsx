"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type RefObject } from "react";

type ScrollRevealTextProps = {
  text: string;
  /** HTML tag to render. */
  as?: "h2" | "h3" | "p";
  /** Opacity of words that haven't been reached yet. */
  dimOpacity?: number;
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  className?: string;
};

function Word({ word, progress, range, dimOpacity }: { word: string; progress: MotionValue<number>; range: [number, number]; dimOpacity: number }) {
  const opacity = useTransform(progress, range, [dimOpacity, 1]);
  return (
    <motion.span aria-hidden style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

/** A paragraph whose words light up one by one as you scroll through it. */
export function ScrollRevealText({ text, as: Tag = "p", dimOpacity = 0.15, containerRef, className = "" }: ScrollRevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, container: containerRef, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");

  return (
    <Tag ref={ref as RefObject<never>} className={className}>
      <span className="sr-only">{text}</span>
      {reduceMotion ? (
        <span aria-hidden>{text}</span>
      ) : (
        words.map((word, i) => (
          <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} dimOpacity={dimOpacity} />
        ))
      )}
    </Tag>
  );
}
