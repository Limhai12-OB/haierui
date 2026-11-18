import { BlurText } from "@/registry/ui/blur-text";

export default function BlurTextDemo() {
  return (
    <BlurText
      as="h2"
      text="Build beautiful interfaces, one component at a time."
      className="max-w-lg text-center text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white"
    />
  );
}
