import { HoverNav } from "@/registry/ui/hover-nav";

export default function HoverNavDemo() {
  return (
    <div className="rounded-full border border-zinc-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <HoverNav
        activeHref="#features"
        items={[
          { label: "Home", href: "#home" },
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "Blog", href: "#blog" },
          { label: "Contact", href: "#contact" },
        ]}
      />
    </div>
  );
}
