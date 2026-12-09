import { PushButton } from "@/registry/ui/push-button";

export default function PushButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <PushButton>Press me</PushButton>
      <PushButton color="#8b5cf6" depth={8}>
        Deep push
      </PushButton>
      <PushButton color="#10b981" depth={4}>
        Shallow
      </PushButton>
    </div>
  );
}
