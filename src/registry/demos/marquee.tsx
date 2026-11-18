import { Marquee } from "@/registry/ui/marquee";

const items = ["React", "Next.js", "Tailwind", "Motion", "TypeScript", "Vite"];

export default function MarqueeDemo() {
  return (
    <Marquee className="w-full max-w-xl">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300"
        >
          {item}
        </span>
      ))}
    </Marquee>
  );
}
