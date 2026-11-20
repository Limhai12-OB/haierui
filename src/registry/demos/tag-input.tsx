import { TagInput } from "@/registry/ui/tag-input";

export default function TagInputDemo() {
  return (
    <div className="w-full max-w-sm">
      <TagInput label="Skills" defaultValue={["React", "Motion", "Tailwind"]} placeholder="Type and press Enter" />
      <p className="mt-2 text-xs text-zinc-500">Enter or comma adds a tag. Backspace removes the last one.</p>
    </div>
  );
}
