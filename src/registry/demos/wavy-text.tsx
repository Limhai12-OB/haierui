import { WavyText } from "@/registry/ui/wavy-text";

export default function WavyTextDemo() {
  return (
    <div className="space-y-4 text-center">
      <WavyText text="Making waves 🌊" className="text-4xl font-semibold text-zinc-900 dark:text-white" />
      <p className="text-sm text-zinc-500">
        Or on hover:{" "}
        <WavyText text="hover me" trigger="hover" className="font-semibold text-orange-600 dark:text-orange-400" />
      </p>
    </div>
  );
}
