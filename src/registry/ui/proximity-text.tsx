"use client";

import { useEffect, useRef, type ElementType } from "react";

type ProximityTextProps = {
  text: string;
  /** Distance in pixels at which letters start to react. */
  radius?: number;
  /** Scale of the letter right under the cursor. */
  maxScale?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Letters swell, lift and get bolder as the cursor gets close.
 * Works best with a variable font (e.g. Geist, Inter) so the weight change is smooth.
 */
export function ProximityText({ text, radius = 110, maxScale = 1.5, as: Tag = "p", className = "" }: ProximityTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const update = () => {
      frame = 0;
      for (const el of letters) {
        let p = 0;
        if (pointer) {
          const rect = el.getBoundingClientRect();
          const dx = pointer.x - (rect.left + rect.width / 2);
          const dy = pointer.y - (rect.top + rect.height / 2);
          p = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
          p = p * p * (3 - 2 * p); // smoothstep for a softer falloff
        }
        el.style.setProperty("--p", p.toFixed(3));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    // Listen on the parent so the effect starts slightly before the text.
    const area = root.parentElement ?? root;
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [radius, text]);

  return (
    <Tag ref={ref} aria-label={text} className={`select-none ${className}`}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, i) => (
            <span
              key={i}
              data-letter
              className="inline-block origin-bottom transition-[transform,font-weight,color] duration-150 ease-out"
              style={{
                transform: `translateY(calc(var(--p, 0) * -0.18em)) scale(calc(1 + var(--p, 0) * ${maxScale - 1}))`,
                fontWeight: "calc(400 + var(--p, 0) * 500)",
              }}
            >
              {char}
            </span>
          ))}
          {/* Keep normal word spacing between words. */}
          {w < text.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
