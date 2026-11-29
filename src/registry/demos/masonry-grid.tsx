import { MasonryGrid } from "@/registry/ui/masonry-grid";

const tiles = [
  { h: "h-40", bg: "from-orange-400 to-pink-500", label: "Sunrise" },
  { h: "h-24", bg: "from-sky-400 to-indigo-500", label: "Harbor" },
  { h: "h-32", bg: "from-emerald-400 to-teal-600", label: "Forest" },
  { h: "h-28", bg: "from-violet-400 to-fuchsia-500", label: "Dusk" },
  { h: "h-44", bg: "from-amber-300 to-orange-500", label: "Desert" },
  { h: "h-24", bg: "from-rose-400 to-red-500", label: "Ember" },
  { h: "h-36", bg: "from-cyan-300 to-sky-600", label: "Lagoon" },
  { h: "h-28", bg: "from-zinc-500 to-zinc-800", label: "Granite" },
];

export default function MasonryGridDemo() {
  return (
    <MasonryGrid minColumnWidth={150} className="w-full max-w-2xl">
      {tiles.map((t) => (
        <div key={t.label} className={`${t.h} flex items-end rounded-2xl bg-gradient-to-br p-3 ${t.bg}`}>
          <span className="text-sm font-semibold text-white drop-shadow">{t.label}</span>
        </div>
      ))}
    </MasonryGrid>
  );
}
