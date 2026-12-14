# Architecture

This file separates what is in the repository today from a proposed layout. The proposed layout is not approved and no code has been moved.

`GREEN-NGO-REBUILD-PLAN-EN.md` was not in the workspace. Phase names below are a migration sketch for this frontend, not a quotation of that plan. The user has named the next task as P0 stabilization, which should make the current shell reliable before any redesign.

## Current structure

Verified by reading the tree on `main`. Commands in `package.json` were not executed for this document.

```
index.html                  lang="ar" dir="rtl", script /src/main.tsx
src/main.tsx                DirectionProvider dir="rtl" → QueryProvider → App
src/App.tsx                 heading "Green NGO" only
src/index.css               Tailwind layers, OKLCH component variables, @apply border-border
src/components/ui/button.tsx
src/lib/dictionary.ts       en/ar strings, not imported by App
src/lib/utils.ts            cn()
src/providers/query-provider.tsx
vite.config.ts              alias @ → src
```

Stack from `package.json`: React 19, TypeScript, Vite 7, Tailwind CSS 3, PostCSS, TanStack Query, Base UI button, Radix direction, shadcn CLI metadata in `components.json` (`style: base-nova`, `rtl: false`), Lucide, Fontsource variable fonts. npm lockfile version 3. No React Router. No test runner. No CI workflow. No `src/app`, `src/features`, or `src/shared` directories.

`components.json` sets `"rtl": false` while `index.html` and `src/main.tsx` set RTL. That disagreement is unresolved. Do not treat the JSON flag as the runtime direction.

The reference portal composes routes in `src/App.tsx` with React Router: `/`, `/about`, `/programs`, `/projects`, `/success-stories`, `/transparency`, registration paths, and role dashboards. Program details in that repo are a modal on `/programs` (`ProgramDetailModal`), not a path. Those files were read from the default branch. The portal was not run.

[skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) is the structural example: `src/app` only assembles providers and routes, each feature exposes `routes.tsx` and `index.ts`, `shared` does not import features, and mock handlers are registered in one list so UI files never import fixture modules. Its CI workflow runs lint, typecheck, format, build, and test. Adopt that shape of boundary. Do not copy its product, its admin tree, or its folder list wholesale. Its ESLint boundary rules are a useful later step, not something this repo has.

## Proposed structure

Minimal target. Create a directory only when a feature task needs it.

```
src/
  app/                 providers and route composition only
    router.tsx         one import and one spread per feature
  features/
    programs/
      api/             adapter: fixture now, HTTP later
      model/           types and pure rules for a program
      ui/              pages and components for this feature
      fixtures/        synthetic data, not imported by ui/
      routes.tsx
      index.ts         the only import path for other features
  shared/
    ui/                business-agnostic primitives, including today's button
    lib/               cn, locale helpers with no program rules
```

Ownership:

| Concern | Owner |
| --- | --- |
| Which URL exists | `src/app/router.tsx`, by spreading a feature's `routes` export |
| What a program means | `features/programs/model` |
| How a screen looks | `features/programs/ui` |
| Sample programs | `features/programs/fixtures`, behind the adapter in `api/` |
| A button, a focus ring, `cn()` | `shared` |

`shared` does not import `features`. A feature imports another feature only through that feature's `index.ts`. Inside a feature, imports stay relative. Fixtures are not re-exported from `index.ts`.

Proposed public routes for the first journey, matching [DESIGN.md](../DESIGN.md):

| Path | Screen |
| --- | --- |
| `/` | Home |
| `/programs` | Program list |
| `/programs/:programId` | Program details |

The reference portal does not declare `/programs/:programId`. Using a path instead of a modal is a proposal so the details view can be linked, tested, and translated as its own page. It is not Accepted. Record the choice in an ADR from [adr/0000-template.md](adr/0000-template.md) before implementing it.

## Data flow

Today, TanStack Query is mounted in `src/providers/query-provider.tsx` with a 60-second `staleTime` and no queries. No HTTP client is a dependency.

Proposed flow:

```
ui  →  feature hook  →  programsApi.getPrograms()
                              │
                              ├─ fixture adapter (default until a service exists)
                              └─ http adapter (same function signatures, later)
```

The UI depends on the hook's result states: loading, empty, error, and data. It does not branch on which adapter is installed. Switching adapters is a composition change in the feature's `api/` entry, not an edit to each component.

There is no OpenAPI document in this repo. Do not invent endpoints. A real service contract is an unresolved decision. Until it exists, fixtures follow [MOCK-DATA.md](MOCK-DATA.md).

## Migration

Do not do this migration in the documentation task.

1. **P0 stabilization (next task).** Make the existing shell build and lint, or record the failures. The historical `@apply border-border` line and the `react-refresh/only-export-components` risk stay documented in [AGENTS.md](../AGENTS.md) until that task rechecks them. No redesign.
2. **Proposed: app shell.** Add the router and move the current heading into a Home route without changing its look, once a task asks for routing.
3. **Proposed: programs feature.** Add the list and details journey with a fixture adapter and the states in DESIGN.md.
4. **Proposed: shared extraction.** Move `src/components/ui` and `src/lib/utils.ts` into `shared` when a second feature would otherwise copy them.
5. **Proposed: service adapter.** Add an HTTP implementation beside the fixture adapter when a contract exists. Keep the fixture adapter for local and test runs.

Each step should leave the app able to start with the commands that exist then. Add tests with the step that creates the journey, as [TESTING.md](TESTING.md) describes.

## Unresolved decisions

- Public Arabic name: dictionary versus "منظمة أخضر" in the reference copy.
- Whether program details are a route or a modal.
- Whether the fixture adapter is an in-memory module or a request interceptor. Skillloop uses MSW. This repo has not chosen.
- API contract and authentication. Reference routes include beneficiary, donor, trainer, and employee areas. Those are out of the first journey.
- `components.json` `"rtl": false` versus runtime `dir="rtl"`.
- Dark theme variables already in `src/index.css`. DESIGN.md does not adopt them.
- Node version, CI provider, and whether Playwright is added. None are in the repo.
- Where `GREEN-NGO-REBUILD-PLAN-EN.md` lives, and which gates it sets.
