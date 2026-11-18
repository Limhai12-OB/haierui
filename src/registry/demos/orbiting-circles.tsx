import { OrbitingCircles } from "@/registry/ui/orbiting-circles";

const bubble = (emoji: string) => (
  <span className="grid size-10 place-items-center rounded-full border border-zinc-200 bg-white text-lg shadow-sm dark:border-white/10 dark:bg-zinc-900">
    {emoji}
  </span>
);

export default function OrbitingCirclesDemo() {
  return (
    <OrbitingCircles
      center={
        <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-xl font-bold text-white shadow-lg shadow-rose-500/30">
          H
        </span>
      }
      orbits={[
        { radius: 60, duration: 12, items: ["⚛️", "🎨"].map(bubble) },
        { radius: 115, duration: 22, reverse: true, items: ["🚀", "✨", "🧩", "⚡"].map(bubble) },
      ]}
    />
  );
}
