# Green NGO

Public web frontend for a Syrian humanitarian relief and development organization. Visitors should be able to open Home, read the program list, and open one program. That journey is specified in [DESIGN.md](DESIGN.md) and is not built yet.

People the reference portal names, and this rebuild will need later, include public visitors, beneficiaries, donors, trainers, and employees. Those roles are declared in [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) `src/App.tsx`. That repository was read as a vocabulary reference. It was not run, and its screens are not the design for this repo.

## Current status

The app on `main` is a Vite + React + TypeScript shell. `src/App.tsx` renders the heading "Green NGO". `index.html` sets `lang="ar"` and `dir="rtl"`. There is no router, no program data, and no test suite.

Demo-only: the heading, the color variables in `src/index.css`, and the unused strings in `src/lib/dictionary.ts`.

Planned, and not implemented: the Home → Programs → Program Details journey, feature folders, fixture adapters, and CI. Tokens and layouts in DESIGN.md are Proposed until approved.

`GREEN-NGO-REBUILD-PLAN-EN.md` was not in this workspace. The next task is P0 stabilization, not the redesign.

## Quick start

Package manager is npm. The lockfile is `package-lock.json`. Node is not pinned in `package.json`. These scripts exist. They were not run while this README was rewritten:

```sh
npm ci
npm run dev
```

Other scripts: `npm run build` (`tsc -b && vite build`), `npm run lint`, `npm run preview`. There is no `test` script.

Two historical leads are still in the source and were not rechecked by running those commands: `@apply border-border` in `src/index.css`, and `react-refresh/only-export-components` risk on `src/components/ui/button.tsx`, which exports `buttonVariants` as well as `Button`. See [AGENTS.md](AGENTS.md).

## Docs

| Doc | What it decides |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Engineering rules for people and agents |
| [DESIGN.md](DESIGN.md) | Audiences, visual direction, and the first journey |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Current tree and the proposed feature layout |
| [docs/TESTING.md](docs/TESTING.md) | Commands that exist, and proposed browser checks |
| [docs/MOCK-DATA.md](docs/MOCK-DATA.md) | Synthetic fixtures only |
| [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md) | Skills, pins, and what was verified |
| [docs/adr/0000-template.md](docs/adr/0000-template.md) | ADR template |

Agent skills for this setup live in `.cursor/skills/`. How to invoke them is in [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md). Auto-load was not tested for the new skills.

## References

Read-only. Do not copy their UI into this repo.

- [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) — humanitarian audiences, routes, and terms.
- [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) — feature boundaries, mock isolation, and a CI example.
