"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HexagonGridProps = {
  /** Content shown over the grid. */
  children?: ReactNode;
  /** Distance from a hexagon's center to a corner, in pixels. */
  radius?: number;
  /** Space between hexagons, in pixels. */
  gap?: number;
  /** How far from the pointer hexagons light up, in pixels. */
  glowRadius?: number;
  /** Seconds a lit hexagon takes to fade back. */
  fade?: number;
  /** Classes for the container. Hexagons use the current text color. */
  className?: string;
};

/** A honeycomb of faint hexagons that light up around the pointer and leave a fading trail. */
export function HexagonGrid({ children, radius = 18, gap = 3, glowRadius = 110, fade = 0.9, className = "" }: HexagonGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = Math.sqrt(3) * radius; // pointy-top hexagon width
    const h = radius * 1.5; // vertical distance between rows
    let width = 0;
    let height = 0;
    let centers: [number, number][] = [];
    let glow = new Float32Array(0);
    let pointer: [number, number] | null = null;
    let frame = 0;
    let last = performance.now();
    let visible = true;

    const hexPath = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
      }
      ctx.closePath();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = ctx.fillStyle = getComputedStyle(container).color;
      const r = radius - gap / 2;
      centers.forEach(([x, y], i) => {
        hexPath(x, y, r);
        ctx.globalAlpha = 0.12;
        ctx.lineWidth = 1;
        ctx.stroke();
        if (glow[i] > 0.01) {
          ctx.globalAlpha = glow[i] * 0.45;
          ctx.fill();
          ctx.globalAlpha = glow[i] * 0.9;
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      let active = false;
      centers.forEach(([x, y], i) => {
        let target = 0;
        if (pointer) {
          const d = Math.hypot(x - pointer[0], y - pointer[1]);
          target = Math.max(0, 1 - d / glowRadius);
        }
        glow[i] = target > glow[i] ? target : Math.max(target, glow[i] - dt / fade);
        if (glow[i] > 0.01) active = true;
      });
      draw();
      frame = active || pointer ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame && visible && !reduceMotion) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      centers = [];
      for (let row = 0; row * h < height + radius * 2; row++) {
        const offset = row % 2 ? w / 2 : 0;
        for (let x = -w + offset; x < width + w; x += w) centers.push([x, row * h]);
      }
      glow = new Float32Array(centers.length);
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer = [e.clientX - rect.left, e.clientY - rect.top];
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    visibility.observe(container);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [radius, gap, glowRadius, fade]);

  return (
    <div ref={containerRef} className={`relative isolate overflow-hidden ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />
      {children}
    </div>
  );
}
