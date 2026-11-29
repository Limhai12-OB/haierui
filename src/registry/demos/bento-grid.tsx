import { BentoGrid } from "@/registry/ui/bento-grid";

const fade = "absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent dark:from-zinc-900 dark:via-zinc-900/70";

export default function BentoGridDemo() {
  return (
    <BentoGrid
      className="w-full max-w-2xl"
      items={[
        {
          title: "Copy, paste, done",
          description: "Every component is one file you own.",
          colSpan: 2,
          visual: (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(249,115,22,0.35),transparent_60%)]">
              <div className={fade} />
            </div>
          ),
        },
        {
          title: "Dark mode",
          description: "Looks right in both themes.",
          rowSpan: 2,
          visual: (
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-orange-200 dark:from-orange-300/40 dark:to-zinc-900">
              <div className={fade} />
            </div>
          ),
        },
        { title: "Accessible", description: "Keyboard and screen reader friendly." },
        {
          title: "Motion built in",
          description: "Springs, not stopwatches.",
          visual: (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.3),transparent_60%)]">
              <div className={fade} />
            </div>
          ),
        },
      ]}
    />
  );
}
