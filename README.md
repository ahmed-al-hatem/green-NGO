# Green NGO

Arabic-first public web portal for **Akhdar** (humanitarian relief and development in Syria). This repository is a staged rebuild of the legacy [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) product; see `GREEN-NGO-REBUILD-PLAN-EN.md` (provided separately) for phased delivery.

**Reference repos (read-only):** legacy product journeys from akhdar-web-portal; engineering patterns from [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend).

## Requirements

- **Node.js** 22.x (see `.nvmrc`)
- **npm** 10+

## Setup

```bash
npm ci
```

## Scripts

| Command | Purpose |
|--------|---------|
| `npm run dev` | Local dev server (Vite, port 5173 by default) |
| `npm run build` | Typecheck (`tsc -b`) + production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |

## Project conventions

- Default **locale** `ar`, **direction** RTL (`index.html`, `DirectionProvider`, Noto Sans Arabic).
- User-visible strings belong in `src/lib/dictionary.ts` (no hard-coded copy in components).
- UI primitives: shadcn **base-nova** on Tailwind v3; semantic colors are mapped in `tailwind.config.js` to CSS variables in `src/index.css`.
- Further rules: `rules.md`, `.agents/skills/shadcn/`.

## Current scope (P0)

Single shell route showing the localized app title. No backend, mock data, or auth yet.

## Deferred (by design)

Programs/projects journeys, CI, E2E tests, real API integrations, donations, and role dashboards — per rebuild plan phases P1–P5.