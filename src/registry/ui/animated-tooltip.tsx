"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState, type ReactNode } from "react";

type Person = {
  id: string | number;
  name: string;
  role?: string;
  /** Your own <img> or <Image>. Falls back to colored initials. */
  avatar?: ReactNode;
  /** Background for the initials fallback. */
  color?: string;
};

type AnimatedTooltipProps = {
  people: Person[];
  className?: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AnimatedTooltip({ people, className = "" }: AnimatedTooltipProps) {
  const [hovered, setHovered] = useState<Person["id"] | null>(null);
  // Pointer offset from the avatar center drives the tooltip's tilt and sway.
  const offset = useMotionValue(0);
  const spring = { stiffness: 120, damping: 8 };
  const rotate = useSpring(useTransform(offset, [-30, 30], [-20, 20]), spring);
  const x = useSpring(useTransform(offset, [-30, 30], [-20, 20]), spring);

  return (
    <div className={`flex items-center pl-3 ${className}`}>
      {people.map((person) => (
        <div
          key={person.id}
          className="relative -ml-3 hover:z-30"
          onPointerEnter={() => setHovered(person.id)}
          onPointerLeave={() => setHovered(null)}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            offset.set(e.clientX - rect.left - rect.width / 2);
          }}
        >
          {/* Zero-width box centered above the avatar keeps the tooltip centered. */}
          <div className="absolute -top-16 left-1/2 flex w-0 justify-center">
            <AnimatePresence>
              {hovered === person.id && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 12 } }}
                  exit={{ opacity: 0, y: 16, scale: 0.6 }}
                  style={{ x, rotate }}
                  className="relative z-50 flex flex-col items-center whitespace-nowrap rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-1.5 shadow-xl"
                >
                  <span className="text-sm font-semibold text-zinc-900 dark:text-white">{person.name}</span>
                  {person.role && <span className="text-xs text-zinc-600 dark:text-zinc-400">{person.role}</span>}
                  <span className="absolute inset-x-6 -bottom-px h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="grid size-12 place-items-center overflow-hidden rounded-full border-2 border-white text-sm font-semibold text-white dark:border-zinc-950 transition-transform duration-300 hover:scale-110 [&>img]:size-full [&>img]:object-cover"
            style={{ background: person.avatar ? undefined : person.color ?? "#3f3f46" }}
          >
            {person.avatar ?? initials(person.name)}
          </div>
        </div>
      ))}
    </div>
  );
}
