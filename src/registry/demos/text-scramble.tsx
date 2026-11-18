import { TextScramble } from "@/registry/ui/text-scramble";

export default function TextScrambleDemo() {
  return (
    <div className="space-y-3 text-center">
      <TextScramble text="ACCESS GRANTED" className="block text-3xl font-semibold text-zinc-900 dark:text-white" />
      <TextScramble
        text="Hover to scramble me"
        trigger="hover"
        className="block cursor-default text-sm text-zinc-600 dark:text-zinc-400"
      />
    </div>
  );
}
