import { cycleTheme, getTheme } from "./theme.js";

const labels = { light: "☀️ Light", dark: "🌙 Dark", system: "💻 System" };

for (const btn of document.querySelectorAll("[data-theme-toggle]")) {
  const render = (t) => {
    btn.textContent = labels[t];
    btn.setAttribute("aria-label", `Theme: ${t}`);
  };
  render(getTheme());
  btn.addEventListener("click", () => render(cycleTheme()));
}

for (const el of document.querySelectorAll("[data-year]")) {
  el.textContent = String(new Date().getFullYear());
}
