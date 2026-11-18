import { ToggleSwitch } from "@/registry/ui/toggle-switch";

export default function ToggleSwitchDemo() {
  return (
    <div className="w-64 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Notifications</span>
        <ToggleSwitch label="Notifications" defaultChecked />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">Dark mode</span>
        <ToggleSwitch label="Dark mode" />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-500">Beta features</span>
        <ToggleSwitch label="Beta features" disabled />
      </div>
    </div>
  );
}
