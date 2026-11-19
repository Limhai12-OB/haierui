import { CircularText } from "@/registry/ui/circular-text";

export default function CircularTextDemo() {
  return (
    <CircularText text="Available for work • Open to collabs • ">
      <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-2xl shadow-lg shadow-rose-500/30">
        👋
      </span>
    </CircularText>
  );
}
