import { ProximityText } from "@/registry/ui/proximity-text";

export default function ProximityTextDemo() {
  return (
    <div className="grid h-full w-full place-items-center">
      <ProximityText
        as="h3"
        text="Move your cursor over me"
        className="max-w-xs text-center text-3xl leading-snug tracking-tight text-zinc-900 dark:text-white"
      />
    </div>
  );
}
