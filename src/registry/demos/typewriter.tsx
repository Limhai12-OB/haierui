import { Typewriter } from "@/registry/ui/typewriter";

const words = ["landing pages.", "dashboards.", "portfolios.", "side projects."];

export default function TypewriterDemo() {
  return (
    <p className="text-center text-2xl font-semibold text-zinc-900 dark:text-white sm:text-3xl">
      Build beautiful{" "}
      <Typewriter words={words} className="text-orange-400" />
    </p>
  );
}
