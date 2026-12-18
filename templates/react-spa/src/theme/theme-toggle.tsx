"use client";

import { useEffect, useState } from "react";
import { useTheme, type Theme } from "./theme-context";

const order: Theme[] = ["light", "dark", "system"];
const label: Record<Theme, string> = { light: "☀️ Light", dark: "🌙 Dark", system: "💻 System" };

/** Cycles light → dark → system. Restyle freely. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  // Avoid SSR hydration mismatch (Next.js): server can't know the stored theme.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const next = order[(order.indexOf(theme) + 1) % order.length];

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${theme}. Switch to ${next}`}
      className={`inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-fs-200 text-card-foreground hover:bg-muted ${className}`}
    >
      {mounted ? label[theme] : label.system}
    </button>
  );
}
