"use client";

import { useEffect, useRef, type ReactNode } from "react";

type StarfieldProps = {
  children?: ReactNode;
  /** Number of stars. */
  count?: number;
  /** Cruising speed multiplier. */
  speed?: number;
  /** Speed up to warp while hovered. */
  warpOnHover?: boolean;
  className?: string;
};

type Star = { x: number; y: number; z: number; pz: number };

export function Starfield({
  children,
  count = 350,
  speed = 1,
  warpOnHover = true,
  className = "",
}: StarfieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = performance.now();
    let current = speed;
    let target = speed;

    const spawn = (s: Star, far = false) => {
      s.x = Math.random() * 2 - 1;
      s.y = Math.random() * 2 - 1;
      s.z = far ? 1 : Math.random() * 0.9 + 0.1;
      s.pz = s.z;
    };
    const stars: Star[] = Array.from({ length: count }, () => {
      const s = { x: 0, y: 0, z: 0, pz: 0 };
      spawn(s);
      return s;
    });

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      current += (target - current) * 0.05; // ease toward warp / cruise
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.max(width, height) / 2;
      const ink = getComputedStyle(container).color;

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = ink;
      ctx.lineCap = "round";

      for (const s of stars) {
        s.pz = s.z;
        s.z -= 0.004 * current * dt;
        if (s.z <= 0.02) {
          spawn(s, true);
          continue;
        }
        const sx = cx + (s.x / s.z) * scale;
        const sy = cy + (s.y / s.z) * scale;
        const px = cx + (s.x / s.pz) * scale;
        const py = cy + (s.y / s.pz) * scale;
        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          spawn(s, true);
          continue;
        }
        // Closer stars are brighter, thicker, and leave longer streaks.
        ctx.globalAlpha = Math.min(1, (1 - s.z) * 1.3);
        ctx.lineWidth = Math.max(0.6, (1 - s.z) * 2.4);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx + 0.1, sy + 0.1);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onEnter = () => warpOnHover && (target = speed * 7);
    const onLeave = () => (target = speed);

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [count, speed, warpOnHover]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden text-zinc-900 dark:text-white ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
