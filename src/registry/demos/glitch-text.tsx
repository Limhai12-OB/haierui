import { GlitchText } from "@/registry/ui/glitch-text";

export default function GlitchTextDemo() {
  return (
    <div className="space-y-4 text-center">
      <GlitchText text="SYSTEM FAILURE" className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl" />
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Or only on hover:{" "}
        <GlitchText text="hover me" hoverOnly intensity={3} className="font-semibold text-zinc-900 dark:text-white" />
      </p>
    </div>
  );
}
