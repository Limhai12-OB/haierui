"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParticlesProps = {
  children?: ReactNode;
  /** Number of particles. */
  count?: number;
  /** Particle and line color. Defaults to the text color (set via className). */
  color?: string;
  /** Max distance (px) at which two particles get connected. */
  linkDistance?: number;
  /** Movement speed multiplier. */
  speed?: number;
  /** Connect particles to the cursor too. */
  interactive?: boolean;
  className?: string;
};

type Particle = { x: number; y: number; vx: number; vy: number };

export function Particles({
  children,
  count = 70,
  color,
  linkDistance = 110,
  speed = 1,
  interactive = true,
  className = "",
}: ParticlesProps) {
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
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6 * speed,
        vy: (Math.random() - 0.5) * 0.6 * speed,
      }));
    };

    const line = (ax: number, ay: number, bx: number, by: number, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    const draw = () => {
      const ink = color ?? getComputedStyle(container).color;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) line(a.x, a.y, b.x, b.y, (1 - d / linkDistance) * 0.35);
        }
        if (interactive) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          const reach = linkDistance * 1.6;
          if (d < reach) line(a.x, a.y, pointer.x, pointer.y, (1 - d / reach) * 0.7);
        }
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [count, color, linkDistance, speed, interactive]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden text-orange-500 dark:text-orange-300 ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
