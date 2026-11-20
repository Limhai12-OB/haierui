import { useSyncExternalStore } from "react";

// The visitor's preferred package manager, shared by every command box and
// remembered across pages.

export const packageManagers = ["npm", "pnpm", "yarn", "bun"] as const;
export type PackageManager = (typeof packageManagers)[number];

const STORAGE_KEY = "package-manager";
const listeners = new Set<() => void>();
let current: PackageManager | null = null;

function read(): PackageManager {
  if (current) return current;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    current = packageManagers.includes(saved as PackageManager) ? (saved as PackageManager) : "npm";
  } catch {
    current = "npm";
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setPackageManager(pm: PackageManager) {
  current = pm;
  try {
    localStorage.setItem(STORAGE_KEY, pm);
  } catch {
    // Storage can be blocked; the choice still applies for this page view.
  }
  listeners.forEach((listener) => listener());
}

export function usePackageManager() {
  return useSyncExternalStore(subscribe, read, () => "npm" as const);
}
