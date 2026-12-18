# fast-project-templates

Templates for [fastproject](https://github.com/Prathamesh-Chavan-232/fast-project-cli). Every template is a
plain, runnable project (`pnpm install && pnpm dev` works inside it) and shares one design system.

| Template | What it is | Deploy configs |
|---|---|---|
| `templates/react-spa` | Vite + React + TS + Tailwind v4 + React Router, CVA `Button`, `cn()` | Vercel, Netlify |
| `templates/static` | Vite + plain HTML/CSS/JS, for landing pages | Vercel, Netlify |
| `templates/nextjs` | Next.js App Router + TS + Tailwind v4, `next/font`, API route | Vercel, Netlify |
| `templates/fullstack` | pnpm workspace: React client + Express 5 API + Postgres, SQL migrations | Docker + Caddy (HTTPS) |

## Shared design system (`shared/`)

The single source of truth. **Edit here, then sync:**

```sh
node scripts/sync-shared.mjs          # copy shared/ into every template
node scripts/sync-shared.mjs --check  # CI: fail if any template drifted
```

- `styles/reset.css`: CSS reset (in `@layer base`, so utilities always win)
- `styles/tokens.css`: fonts, fluid type scale `--fs-200…800`, colours `--text/--background/--primary/--secondary/--accent` with `50…950` scales, semantic aliases (`--foreground`, `--muted`, `--border`, `--card`, `--ring`, …), light and dark themes
- `styles/base.css`: element defaults, `.content-wrapper`, `.flow`
- `styles/tailwind-theme.css`: Tailwind v4 bridge (`bg-primary-500`, `text-muted-foreground`, `font-accent`, `text-fs-600`, and `dark:` driven by `data-theme`)
- `theme/`: no-flash init snippet, vanilla helpers, React `ThemeProvider` / `useTheme` / `ThemeToggle`

Dark mode is `data-theme="dark"` on `<html>`. The choice (`light | dark | system`) is stored in
`localStorage["theme"]`; "system" follows the OS live.

## Template conventions (read by the CLI)

- `template.json`: `name`, `description`, `order`, `deploy: { target: "instructions shown after scaffolding" }`
- `_deploy/<target>/`: files copied into the project root when that target is picked
- The placeholders `fastproject-app` and `Fastproject App` are replaced with the project's slug and title
- `.env.example` is copied to `.env`, with every `change-me` replaced by a random secret
- Lockfiles are committed so new projects install versions that are known to work. To bump: `pnpm up --latest` inside the template, build, commit.

Never copied: `node_modules`, `dist`, `.next`, `_deploy`, `template.json`, `.env`.
