#!/usr/bin/env node
// Copies shared/ (styles, theme) into every template so they never drift.
//   node scripts/sync-shared.mjs          → write
//   node scripts/sync-shared.mjs --check  → exit 1 if any template is out of date
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

const styles = ["reset.css", "tokens.css", "base.css"];
const tailwind = [...styles, "tailwind-theme.css"];
const reactTheme = ["theme-context.ts", "theme-provider.tsx", "theme-toggle.tsx"];

// [shared file, destination relative to templates/]
const map = [
  ...tailwind.map((f) => [`styles/${f}`, `react-spa/src/styles/${f}`]),
  ...reactTheme.map((f) => [`theme/react/${f}`, `react-spa/src/theme/${f}`]),

  ...styles.map((f) => [`styles/${f}`, `static/src/styles/${f}`]),
  ["theme/theme.js", "static/src/theme.js"],

  ...tailwind.map((f) => [`styles/${f}`, `nextjs/src/styles/${f}`]),
  ...reactTheme.map((f) => [`theme/react/${f}`, `nextjs/src/theme/${f}`]),

  ...tailwind.map((f) => [`styles/${f}`, `fullstack/client/src/styles/${f}`]),
  ...reactTheme.map((f) => [`theme/react/${f}`, `fullstack/client/src/theme/${f}`]),
];

const templates = new Set(readdirSync(join(root, "templates")));
let stale = 0;

for (const [from, to] of map) {
  if (!templates.has(to.split("/")[0])) continue;
  const src = readFileSync(join(root, "shared", from), "utf8");
  const dest = join(root, "templates", to);
  const current = existsSync(dest) ? readFileSync(dest, "utf8") : null;
  if (current === src) continue;
  stale++;
  if (check) {
    console.error(`out of date: templates/${to}`);
  } else {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, src);
    console.log(`synced templates/${to}`);
  }
}

if (check && stale) {
  console.error(`\n${stale} file(s) out of date — run: node scripts/sync-shared.mjs`);
  process.exit(1);
}
if (!stale) console.log("all templates up to date");
