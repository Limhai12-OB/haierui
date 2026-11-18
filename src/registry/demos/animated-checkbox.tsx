import { AnimatedCheckbox } from "@/registry/ui/animated-checkbox";

export default function AnimatedCheckboxDemo() {
  return (
    <div className="flex flex-col gap-4">
      <AnimatedCheckbox label="Design the landing page" strike defaultChecked />
      <AnimatedCheckbox label="Build the components" strike />
      <AnimatedCheckbox label="Ship it 🚀" strike />
    </div>
  );
}
