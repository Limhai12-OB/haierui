"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

// Runs before first paint: applies the saved theme, otherwise the system one.
const script = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){document.documentElement.classList.add("dark")}})()`;

// Injected into the server HTML only (never rendered by React on the client),
// which avoids React's "script tag" warning. The class it sets on <html>
// persists across client navigations.
export function ThemeScript() {
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: script }} />;
  });
  return null;
}
