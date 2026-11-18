"use client";

import { useEffect, useId, useRef } from "react";

type MorphingTextProps = {
  words: string[];
  /** Seconds the morph between two words takes. */
  morphTime?: number;
  /** Seconds each word holds still. */
  holdTime?: number;
  className?: string;
};

export function MorphingText({ words, morphTime = 1, holdTime = 1.6, className = "" }: MorphingTextProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLSpanElement>(null);
  const bRef = useRef<HTMLSpanElement>(null);
  // SVG ids can't contain the characters React's useId produces.
  const filterId = `morph-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;

  useEffect(() => {
    const layer = layerRef.current;
    const a = aRef.current;
    const b = bRef.current;
    if (!layer || !a || !b || words.length < 2) return;
    // The gooey filter is only on while morphing, so resting text stays crisp.
    const setGoo = (on: boolean) => {
      layer.style.filter = on ? `url(#${filterId}) blur(0.6px)` : "";
    };

    let index = 0;
    let morph = 0;
    let cooldown = holdTime;
    let last = performance.now();
    let frame = 0;

    const show = (el: HTMLSpanElement, fraction: number) => {
      // Blur shrinks to 0 as the word fades in; the SVG threshold filter
      // turns the overlapping blurs into a liquid, gooey morph.
      el.style.filter = fraction >= 1 ? "" : `blur(${Math.min(8 / Math.max(fraction, 0.001) - 8, 100)}px)`;
      el.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;
    };

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      cooldown -= dt;

      if (cooldown <= 0) {
        setGoo(true);
        morph += dt;
        const fraction = Math.min(morph / morphTime, 1);
        show(b, fraction);
        show(a, 1 - fraction);
        if (fraction === 1) {
          index = (index + 1) % words.length;
          a.textContent = words[index];
          b.textContent = words[(index + 1) % words.length];
          show(a, 1);
          show(b, 0);
          morph = 0;
          cooldown = holdTime;
          setGoo(false);
        }
      }
      frame = requestAnimationFrame(tick);
    };

    a.textContent = words[0];
    b.textContent = words[1];
    show(a, 1);
    show(b, 0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [words, morphTime, holdTime, filterId]);

  return (
    <div className={`relative h-[1.25em] w-full text-center font-bold ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      <div ref={layerRef} aria-hidden className="absolute inset-0">
        <span ref={aRef} className="absolute inset-x-0 top-0">
          {words[0]}
        </span>
        <span ref={bRef} className="absolute inset-x-0 top-0 opacity-0" />
      </div>
      <svg aria-hidden className="absolute size-0">
        <defs>
          <filter id={filterId}>
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
