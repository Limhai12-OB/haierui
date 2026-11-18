"use client";

import { motion } from "motion/react";

type BlurTextProps = {
  text: string;
  /** HTML tag to render. */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  /** Seconds before the first word appears. */
  delay?: number;
  /** Seconds between each word. */
  stagger?: number;
};

export function BlurText({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  stagger = 0.08,
}: BlurTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block will-change-[filter,transform,opacity]"
          initial={{ opacity: 0, filter: "blur(10px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.6,
            delay: delay + i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </Tag>
  );
}
