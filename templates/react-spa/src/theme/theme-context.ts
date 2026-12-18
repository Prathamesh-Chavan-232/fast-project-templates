import { createContext, useContext } from "react";

export type Theme = "light" | "dark" | "system";

export type ThemeState = {
  /** What the user picked */
  theme: Theme;
  /** What is actually applied right now */
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
};

export const THEME_STORAGE_KEY = "theme";

export const ThemeContext = createContext<ThemeState | undefined>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}
