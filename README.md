# Green NGO

Public web frontend for a Syrian humanitarian relief and development organization (Akhdar). Visitors should eventually open Home, browse programs, and open program details. That journey is specified in [DESIGN.md](DESIGN.md). **P1** ships an Arabic-first public shell and the Home route only. Programs are **not** built yet.

This repository is a staged rebuild of the legacy [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) product. Engineering patterns may be informed by [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) (read-only). See `GREEN-NGO-REBUILD-PLAN-EN.md` (when available) for phased delivery.

People the reference portal names, and this rebuild will need later, include public visitors, beneficiaries, donors, trainers, and employees. Those roles are declared in akhdar-web-portal `src/App.tsx`. That repository was used as a vocabulary reference; its screens are not the design for this repo.

## Requirements

- **Node.js** `22.24.0` (exact pin in `.nvmrc`; satisfies `react-router` `>=22.22.0`)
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
| `npm run smoke` | After `build`: assert `dist/index.html` has `lang="ar"` and `dir="rtl"`, and that JS/CSS assets exist |

There is no `test` script and no Playwright dependency. GitHub Actions (`.github/workflows/ci.yml`) runs `npm ci`, lint, build, and smoke on pull requests and on pushes to `main`. No README badge is added until that workflow has run on a pull request.

## Project conventions

- Default **locale** `ar`, **direction** RTL (`index.html`, `DirectionProvider`, Noto Sans Arabic).
- User-visible strings belong in `src/shared/lib/dictionary.ts` (no hard-coded copy in components). Chrome may use "المنظمة" as a placeholder until a public Arabic name is approved. Do not invent a legal name.
- `src/app/router.tsx` composes feature routes. Home owns `/`.
- UI primitives: shadcn **base-nova** on Tailwind v3; semantic colors are mapped in `tailwind.config.js` to CSS variables in `src/index.css`. Buttons live in `src/shared/ui/`.
- Further shadcn and locale notes: `rules.md`, `.agents/skills/shadcn/`.

## Current status (P1 shell)

The app is a Vite + React + TypeScript public shell. `src/main.tsx` mounts RTL direction, TanStack Query, and React Router. The shell provides skip link, header, nav, main, and footer. Home renders the P0 heading string (`getDictionary("ar").appTitle`, currently `"Green NGO"`), start-aligned. `index.html` sets `lang="ar"` and `dir="rtl"`.

**P0 baseline** (build, lint, favicon, RTL codegen flag): merged on `main`.

**P1** (this tree): feature folders (`src/app`, `src/features/home`, `src/shared`), React Router, RTL shell, GitHub Actions CI, and a Node smoke script.

Planned and not implemented: Home → Programs → Program Details, program fixtures/adapters, Playwright, dark theme, and an approved public Arabic name. Tokens and layouts in [DESIGN.md](DESIGN.md) are **Proposed** until approved.

Legacy journey inventory (declared routes, not verified E2E): [docs/LEGACY-JOURNEY-INVENTORY.md](docs/LEGACY-JOURNEY-INVENTORY.md).

## Docs

| Doc | What it decides |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Engineering rules for people and agents |
| [DESIGN.md](DESIGN.md) | Audiences, visual direction, and the first journey |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Current tree and remaining proposed work |
| [docs/TESTING.md](docs/TESTING.md) | Commands that exist, CI, and proposed browser checks |
| [docs/MOCK-DATA.md](docs/MOCK-DATA.md) | Synthetic fixtures only |
| [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md) | Skills, pins, and discovery checks |
| [docs/adr/0000-template.md](docs/adr/0000-template.md) | ADR template |
| [docs/adr/0001-public-router-and-home-url.md](docs/adr/0001-public-router-and-home-url.md) | Proposed: React Router and `/` as Home |
| [docs/adr/0002-github-actions-ci.md](docs/adr/0002-github-actions-ci.md) | Proposed: GitHub Actions CI |
| [docs/LEGACY-JOURNEY-INVENTORY.md](docs/LEGACY-JOURNEY-INVENTORY.md) | Declared legacy areas (parity matrix) |

Agent skills for this setup live in `.cursor/skills/`. How to invoke them is in [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md).

## Deferred (by design)

P2 programs journey, DESIGN.md token approval, Playwright, dark mode, public Arabic name, details route vs modal, real API, donations, and role dashboards.

## References

Read-only. Do not copy their UI into this repo.

- [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) — humanitarian audiences, routes, and terms.
- [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) — feature boundaries, mock isolation, and a CI example.
