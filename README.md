# Green NGO

Public web frontend for a Syrian humanitarian relief and development organization (Akhdar). Visitors should eventually open Home, browse programs, and open program details. That journey is specified in [DESIGN.md](DESIGN.md) and is **not** built yet.

This repository is a staged rebuild of the legacy [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) product. Engineering patterns may be informed by [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) (read-only). See `GREEN-NGO-REBUILD-PLAN-EN.md` (when available) for phased delivery.

People the reference portal names, and this rebuild will need later, include public visitors, beneficiaries, donors, trainers, and employees. Those roles are declared in akhdar-web-portal `src/App.tsx`. That repository was used as a vocabulary reference; its screens are not the design for this repo.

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

There is no `test` script yet. GitHub Actions is not configured on this repository.

## Project conventions

- Default **locale** `ar`, **direction** RTL (`index.html`, `DirectionProvider`, Noto Sans Arabic).
- User-visible strings belong in `src/lib/dictionary.ts` (no hard-coded copy in components).
- UI primitives: shadcn **base-nova** on Tailwind v3; semantic colors are mapped in `tailwind.config.js` to CSS variables in `src/index.css`.
- Further shadcn and locale notes: `rules.md`, `.agents/skills/shadcn/`.

## Current status (P0 baseline)

The app is a Vite + React + TypeScript shell. `src/App.tsx` renders the localized title from `dictionary.ts`. `index.html` sets `lang="ar"` and `dir="rtl"`. There is no router, program data, or automated test suite.

**P0 baseline** (build, lint, favicon, RTL codegen flag): merged on `main`. Run the scripts above to verify locally.

Planned and not implemented: Home → Programs → Program Details, feature folders, fixture adapters, and CI. Tokens and layouts in [DESIGN.md](DESIGN.md) are **Proposed** until approved.

Legacy journey inventory (declared routes, not verified E2E): [docs/LEGACY-JOURNEY-INVENTORY.md](docs/LEGACY-JOURNEY-INVENTORY.md).

## Docs

| Doc | What it decides |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Engineering rules for people and agents |
| [DESIGN.md](DESIGN.md) | Audiences, visual direction, and the first journey |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Current tree and the proposed feature layout |
| [docs/TESTING.md](docs/TESTING.md) | Commands that exist, and proposed browser checks |
| [docs/MOCK-DATA.md](docs/MOCK-DATA.md) | Synthetic fixtures only |
| [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md) | Skills, pins, and discovery checks |
| [docs/adr/0000-template.md](docs/adr/0000-template.md) | ADR template |
| [docs/LEGACY-JOURNEY-INVENTORY.md](docs/LEGACY-JOURNEY-INVENTORY.md) | Declared legacy areas (parity matrix) |

Agent skills for this setup live in `.cursor/skills/`. How to invoke them is in [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md).

## Deferred (by design)

Programs/projects journeys beyond the first slice, CI, E2E tests, real API integrations, donations, and role dashboards — per rebuild plan phases P1–P5.

## References

Read-only. Do not copy their UI into this repo.

- [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) — humanitarian audiences, routes, and terms.
- [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) — feature boundaries, mock isolation, and a CI example.