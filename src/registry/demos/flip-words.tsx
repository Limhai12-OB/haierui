import { FlipWords } from "@/registry/ui/flip-words";

export default function FlipWordsDemo() {
  return (
    <p className="text-center text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
      Make it{" "}
      <FlipWords words={["beautiful", "animated", "delightful", "yours"]} className="text-orange-400" />
    </p>
  );
}
