// Vanilla theme helpers (static template). Pairs with init-snippet.html.
// Storage key "theme": "light" | "dark" | absent (= follow system).
const KEY = "theme";
const media = window.matchMedia("(prefers-color-scheme: dark)");

export function getTheme() {
  const t = localStorage.getItem(KEY);
  return t === "light" || t === "dark" ? t : "system";
}

export function resolveTheme(theme) {
  return theme === "system" ? (media.matches ? "dark" : "light") : theme;
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = resolveTheme(theme);
}

export function setTheme(theme) {
  if (theme === "system") localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, theme);
  applyTheme(theme);
}

/** Cycles light → dark → system. Returns the new theme. */
export function cycleTheme() {
  const order = ["light", "dark", "system"];
  const next = order[(order.indexOf(getTheme()) + 1) % order.length];
  setTheme(next);
  return next;
}

media.addEventListener("change", () => {
  if (getTheme() === "system") applyTheme("system");
});
