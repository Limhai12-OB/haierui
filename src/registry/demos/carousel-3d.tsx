import { Carousel3D } from "@/registry/ui/carousel-3d";

const gradients = [
  "from-orange-400 to-rose-500",
  "from-cyan-400 to-blue-600",
  "from-lime-400 to-emerald-600",
  "from-fuchsia-400 to-purple-600",
  "from-yellow-300 to-orange-500",
  "from-sky-400 to-indigo-600",
  "from-rose-400 to-red-600",
  "from-teal-300 to-cyan-600",
];

export default function Carousel3DDemo() {
  return (
    <Carousel3D
      items={gradients.map((g, i) => (
        <div
          key={g}
          className={`flex h-full w-full items-end rounded-2xl bg-gradient-to-br ${g} p-3 text-sm font-semibold text-white shadow-xl`}
        >
          0{i + 1}
        </div>
      ))}
    />
  );
}
