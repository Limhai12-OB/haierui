"use client";

import { useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

type NumberTickerProps = {
  value: number;
  startValue?: number;
  /** Digits after the decimal point. */
  decimals?: number;
  /** Seconds to wait after the number scrolls into view. */
  delay?: number;
  className?: string;
};

function format(value: number, decimals: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function NumberTicker({
  value,
  startValue = 0,
  decimals = 0,
  delay = 0,
  className = "",
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(startValue);
  const spring = useSpring(motionValue, { damping: 40, stiffness: 120 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [isInView, value, delay, motionValue]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current) ref.current.textContent = format(latest, decimals);
      }),
    [spring, decimals],
  );

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`}>
      {format(startValue, decimals)}
    </span>
  );
}
