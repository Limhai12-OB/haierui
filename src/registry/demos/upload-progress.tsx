"use client";

import { useEffect, useState } from "react";
import { UploadProgress } from "@/registry/ui/upload-progress";

// Fakes an upload: progress jumps forward in uneven steps, like a real network.
export default function UploadProgressDemo() {
  const [progress, setProgress] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    let value = 0;
    const timer = setInterval(() => {
      value = Math.min(100, value + 4 + ((value * 7) % 11));
      setProgress(value);
      if (value >= 100) clearInterval(timer);
    }, 260);
    return () => clearInterval(timer);
  }, [run]);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <UploadProgress
        fileName="product-launch.mp4"
        fileSize="24.6 MB"
        progress={progress}
        onCancel={() => {
          setProgress(0);
          setRun((r) => r + 1);
        }}
      />
      <button
        type="button"
        onClick={() => {
          setProgress(0);
          setRun((r) => r + 1);
        }}
        className="text-xs font-medium text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline dark:hover:text-white"
      >
        Upload again
      </button>
    </div>
  );
}
