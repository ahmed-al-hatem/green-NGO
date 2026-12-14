# Architecture

This file separates what is in the repository today from work that is still proposed.

`GREEN-NGO-REBUILD-PLAN-EN.md` was not in the workspace when this file was written. Phase names below are a migration sketch for this frontend, not a quotation of that plan. **P0 stabilization** is merged on `main`. **P1** (feature tree, RTL public shell, React Router, GitHub Actions) is implemented in this tree. **P2** program pages stay proposed until a later task.

## Current structure

Verified against the P1 tree. Commands in `package.json` are listed in [TESTING.md](TESTING.md).

```
index.html                       lang="ar" dir="rtl", title from dictionary, script /src/main.tsx
src/main.tsx                     DirectionProvider dir="rtl" → QueryProvider → RouterProvider
src/index.css                    Tailwind layers, P0 OKLCH variables, Arabic body line-height, reduced-motion
src/app/
  router.tsx                     one import and one spread per feature
  shell.tsx                      skip link, header, nav, main, footer
  public-nav.ts                  nav items; add a later link here without rewriting the shell
  query-provider.tsx             TanStack Query, 60s staleTime, no queries yet
src/features/home/
  routes.tsx                     `/` (index under the shell)
  ui/home-page.tsx               P0 heading via getDictionary("ar").appTitle
  index.ts                       the only import path for other code
src/shared/
  ui/button.tsx                  Button only; variants in button-variants.ts
  lib/utils.ts                   cn()
  lib/dictionary.ts              chrome + Home title; no program rules
vite.config.ts                   alias @ → src
.github/workflows/ci.yml         pull_request and push to main: npm ci, lint, build, smoke
scripts/smoke-shell.mjs          production dist RTL + asset check
```

Stack from `package.json`: React 19, TypeScript, Vite 7, Tailwind CSS 3, PostCSS, TanStack Query, React Router (data mode), Base UI button, Radix direction, shadcn CLI metadata in `components.json` (`style: base-nova`, `rtl: true`), Lucide, Fontsource variable fonts. npm lockfile version 3. Node `22.24.0` in `.nvmrc`. No Playwright. No `src/features/programs`.

Runtime RTL comes from `index.html` and `DirectionProvider`. `components.json` `rtl` affects future shadcn codegen, not the live `dir` attribute alone.

Reversible layout defaults taken from [DESIGN.md](../DESIGN.md) (still Proposed, not approved brand): page padding 16px at 360/390, 32px from 768px, content max-width 72rem (`max-w-6xl`). Colors stay the P0 OKLCH tokens in `src/index.css`. DESIGN.md hex tokens are not adopted.

The reference portal composes routes in `src/App.tsx` with React Router: `/`, `/about`, `/programs`, `/projects`, `/success-stories`, `/transparency`, registration paths, and role dashboards. Program details in that repo are a modal on `/programs` (`ProgramDetailModal`), not a path. Those files were read from the default branch. The portal was not run.

[skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) is the structural example: `src/app` only assembles providers and routes, each feature exposes `routes.tsx` and `index.ts`, `shared` does not import features, and mock handlers are registered in one list so UI files never import fixture modules. Its CI workflow runs lint, typecheck, format, build, and test. This repo adopted that boundary shape and a smaller CI (lint, build, smoke). Do not copy its product, its admin tree, or checks this repo cannot run.

## Ownership

| Concern | Owner |
| --- | --- |
| Which URL exists | `src/app/router.tsx`, by spreading a feature's `routes` export |
| Public chrome (skip, header, nav, footer) | `src/app/shell.tsx` and `src/app/public-nav.ts` |
| Home heading | `src/features/home` |
| A button, a focus ring, `cn()`, chrome dictionary | `src/shared` |
| What a program means | Still proposed: `features/programs/model` |

`shared` does not import `features`. A feature imports another feature only through that feature's `index.ts`. Inside a feature, imports stay relative. Fixtures are not re-exported from `index.ts`.

## Still proposed

```
src/features/programs/
  api/             adapter: fixture now, HTTP later
  model/           types and pure rules for a program
  ui/              pages and components for this feature
  fixtures/        synthetic data, not imported by ui/
  routes.tsx
  index.ts
```

Proposed public routes for the first journey, matching [DESIGN.md](../DESIGN.md). Only `/` is implemented.

| Path | Screen | Status |
| --- | --- | --- |
| `/` | Home | Current |
| `/programs` | Program list | Proposed (P2) |
| `/programs/:programId` | Program details | Proposed; vs modal is unresolved |

The reference portal does not declare `/programs/:programId`. Using a path instead of a modal is a proposal so the details view can be linked, tested, and translated as its own page. It is not Accepted. See [adr/0001-public-router-and-home-url.md](adr/0001-public-router-and-home-url.md).

## Data flow

Today, TanStack Query is mounted in `src/app/query-provider.tsx` with a 60-second `staleTime` and no queries. No HTTP client is a dependency. No fixtures exist.

Proposed flow, when a programs feature exists:

```
ui  →  feature hook  →  programsApi.getPrograms()
                              │
                              ├─ fixture adapter (default until a service exists)
                              └─ http adapter (same function signatures, later)
```

The UI depends on the hook's result states: loading, empty, error, and data. It does not branch on which adapter is installed. Switching adapters is a composition change in the feature's `api/` entry, not an edit to each component.

There is no OpenAPI document in this repo. Do not invent endpoints. A real service contract is an unresolved decision. Until it exists, fixtures follow [MOCK-DATA.md](MOCK-DATA.md).

## Migration

1. **P0 stabilization (done on `main`).** Shell builds and lints; see [README.md](../README.md).
2. **P1 app shell (this tree).** Router, Home route, shared extraction, RTL chrome, GitHub Actions. DESIGN.md tokens and the programs journey were not adopted.
3. **Proposed: programs feature.** Add the list and details journey with a fixture adapter and the states in DESIGN.md.
4. **Proposed: service adapter.** Add an HTTP implementation beside the fixture adapter when a contract exists. Keep the fixture adapter for local and test runs.

Each step should leave the app able to start with the commands that exist then. Add tests with the step that creates the journey, as [TESTING.md](TESTING.md) describes.

## Unresolved decisions

- Public Arabic name: dictionary uses "المنظمة" as chrome placeholder and keeps P0 `appTitle` `"Green NGO"`. Reference copy uses "منظمة أخضر". Do not invent a legal name.
- Whether program details are a route or a modal.
- Whether the fixture adapter is an in-memory module or a request interceptor. Skillloop uses MSW. This repo has not chosen.
- API contract and authentication. Reference routes include beneficiary, donor, trainer, and employee areas. Those are out of the first journey.
- Dark theme variables already in `src/index.css`. DESIGN.md does not adopt them. No theme switcher.
- Playwright. CI exists without a browser runner.
- Where `GREEN-NGO-REBUILD-PLAN-EN.md` lives, and which gates it sets.
- DESIGN.md hex tokens, type scale, and marketing Home copy (sentence + programs CTA). Layout padding and max-width above are reversible defaults pending review.
