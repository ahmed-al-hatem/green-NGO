# Green NGO

Public web frontend for a Syrian humanitarian relief and development organization. This repository is the rebuild workspace. The current app is a Vite shell, not a finished site.

## Scope

Work that is in scope for a normal task is the public web UI, its fixtures, and the docs that describe them. The setup recorded in [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md) is documentation and agent configuration only.

The next separate task is P0 stabilization, not the visual redesign. `GREEN-NGO-REBUILD-PLAN-EN.md` was not in this workspace, and a GitHub code search of this account on 14 Dec 2026 did not find it. Do not invent its phases or approval gates.

Do not deploy. Do not commit, push, open a pull request, merge, or change branches unless the user explicitly approves that action.

## Where to start

- [DESIGN.md](DESIGN.md) governs visual choices. Its tokens, layouts, and illustrations are Proposed until the user approves them.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) separates today's tree from the proposed feature layout.
- [docs/TESTING.md](docs/TESTING.md), [docs/MOCK-DATA.md](docs/MOCK-DATA.md), and [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md).
- [rules.md](rules.md) keeps shadcn composition notes. This file wins if they disagree.
- [docs/adr/0000-template.md](docs/adr/0000-template.md) for a decision that is hard to reverse. Status stays Proposed until the user accepts it.

## Commands

Package manager is npm. The lockfile is `package-lock.json` (`lockfileVersion` 3). `package.json` does not pin a Node version. These scripts exist and were not run while writing these docs:

- `npm run dev` — Vite dev server
- `npm run build` — `tsc -b && vite build`
- `npm run lint` — `eslint .`
- `npm run preview` — Vite preview of the production build

There is no `test` script, no Playwright dependency, and no `.github/workflows` CI. Proposed checks live in [docs/TESTING.md](docs/TESTING.md) and stay proposed until a task adds them.

## Current code and proposed boundaries

Today, `index.html` loads `src/main.tsx`. That file mounts `DirectionProvider` with `dir="rtl"`, then `QueryProvider`, then `App`. `App` renders a heading. The `@` alias maps to `src` (`vite.config.ts`, `tsconfig.app.json`). UI primitives live in `src/components/ui/`. `src/lib/dictionary.ts` is not imported by `App`.

Proposed, and not implemented: `src/app` composes routes, each `src/features/<feature>` owns its route, domain logic, UI, and fixtures, and `src/shared` stays free of organization-specific rules. Read `.cursor/skills/green-ngo-feature-architecture/SKILL.md` before adding a route or moving a module. Do not move code until a task asks for it.

## RTL and accessibility

The public UI is Arabic-first. `index.html` sets `lang="ar"` and `dir="rtl"`. Use CSS logical properties and Tailwind logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `text-start`). Isolate emails, URLs, and English terms so they stay left-to-right inside an Arabic sentence. The target is WCAG 2.2 AA. Meeting that target is a goal for review, not a compliance claim. Use `.cursor/skills/green-ngo-rtl-a11y/SKILL.md` when changing Arabic copy, forms, mixed-direction text, navigation, or layout.

## Data

Fixtures are synthetic. They must not contain real beneficiary identities, donor details, credentials, or fabricated impact claims. UI components do not import fixtures. A feature reads data through an adapter that can later call a real service. See [docs/MOCK-DATA.md](docs/MOCK-DATA.md).

## Changes and review

Prefer a small change with a test that exercises the user journey it affects. Write the test the journey needs, and run it before saying it passed. A command listed above is available. A result is verified only after that command has been run in the task that claims it.

Two historical leads are still visible in source and were not re-run during this setup:

- `src/index.css` contains `@apply border-border` and `@apply outline-ring/50`. `tailwind.config.js` does not define those theme colors.
- `eslint.config.js` enables `eslint-plugin-react-refresh`. `src/components/ui/button.tsx` exports both `Button` and `buttonVariants`.

Leave both in place unless a stabilization task asks to fix them.

## Skills

Read the matching `SKILL.md` before acting. How each client finds a skill is in [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md).

- `.cursor/skills/frontend-design` — visual process. [DESIGN.md](DESIGN.md) wins for this project's palette, type, and layout.
- `.cursor/skills/webapp-testing` — browser QA. [docs/TESTING.md](docs/TESTING.md) wins for commands and for what counts as a passed check.
- `.cursor/skills/green-ngo-rtl-a11y` — Arabic, mixed-direction text, and accessibility review.
- `.cursor/skills/green-ngo-feature-architecture` — routes, module boundaries, and data contracts.
- `.agents/skills/shadcn/SKILL.md` — existing shadcn skill installed with the UI kit. It is not part of the pack added in this setup.

Read-only references, used for vocabulary and structure. Do not copy their UI, and do not treat their features as proven end to end:

- [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) — audiences, routes, and humanitarian terms.
- [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) — feature folders, route composition, mock isolation, and CI shape.
