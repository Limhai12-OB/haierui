import { MorphingText } from "@/registry/ui/morphing-text";

export default function MorphingTextDemo() {
  return (
    <MorphingText
      words={["Design", "Animate", "Ship", "Repeat"]}
      className="max-w-md text-5xl text-zinc-900 sm:text-6xl dark:text-white"
    />
  );
}
