import type { ComponentProps } from "react";

type RollButtonProps = Omit<ComponentProps<"button">, "children"> & {
  text: string;
};

// Pure CSS: each letter rolls up to reveal a copy of itself, one after another.
export function RollButton({ text, className = "", ...props }: RollButtonProps) {
  return (
    <button
      className={`group inline-flex items-center rounded-full px-7 py-3.5 text-sm font-semibold bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 transition-transform active:scale-95 ${className}`}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex overflow-hidden leading-tight">
        {text.split("").map((char, i) => (
          <span
            key={i}
            className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.25,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 25}ms` }}
          >
            {char === " " ? " " : char}
            <span className="absolute left-0 top-full text-orange-500">
              {char === " " ? " " : char}
            </span>
          </span>
        ))}
      </span>
    </button>
  );
}
