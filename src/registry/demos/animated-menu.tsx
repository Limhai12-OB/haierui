import { AnimatedMenu } from "@/registry/ui/animated-menu";

const items = [
  { label: "Home", href: "#" },
  { label: "Components", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#" },
];

export default function AnimatedMenuDemo() {
  return (
    <div className="flex h-72 w-full max-w-sm items-start justify-end rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-900/50">
      <AnimatedMenu items={items} />
    </div>
  );
}
