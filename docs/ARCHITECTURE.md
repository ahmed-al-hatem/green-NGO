# Architecture

This file separates what is in the repository today from work that is still proposed.

`GREEN-NGO-REBUILD-PLAN-EN.md` was not in the workspace when this file was written. Phase names below are a migration sketch for this frontend, not a quotation of that plan. **P0 stabilization** is merged on `main`. **P1** (feature tree, RTL public shell, React Router, GitHub Actions) is on `main`. **P2** (programs list and details journey) is on `main`. **P3A** (public projects listing) is on `main`. **P3B** (public success stories listing) is on `main`. **P3C** (public transparency empty state) is implemented in this branch. Do not start P4 from this branch.

## Current structure

Verified against the P2 tree. Commands in `package.json` are listed in [TESTING.md](TESTING.md).

```
index.html                       lang="ar" dir="rtl", title from dictionary, script /src/main.tsx
src/main.tsx                     DirectionProvider dir="rtl" → QueryProvider → RouterProvider
src/index.css                    Tailwind layers, OKLCH tokens (primary tuned for button contrast), reduced-motion
src/app/
  router.tsx                     spreads homeRoutes + programsRoutes + projectsRoutes + successStoriesRoutes + transparencyRoutes
  shell.tsx                      skip link, header, nav, main, footer
  public-nav.ts                  الرئيسية + البرامج + المشاريع + قصص النجاح + الشفافية
  query-provider.tsx             TanStack Query, 60s staleTime
src/features/home/
  routes.tsx                     `/` (index under the shell)
  ui/home-page.tsx               Arabic title, lead, CTA to /programs
  index.ts
src/features/programs/
  model/                         Program type, filter helper, load error
  fixtures/                      synthetic programs (adapter-only import)
  api/                           createProgramsApi, programsApi singleton, hooks
  ui/                            list, detail, cards, filter, states
  routes.tsx                     /programs, /programs/:programId
  index.ts                       exports routes only
src/features/projects/
  model/                         Project type, load error, listing copy
  fixtures/                      synthetic projects (adapter-only import)
  api/                           createProjectsApi, projectsApi singleton, list hook
  ui/                            listing, cards, empty / error / loading states
  routes.tsx                     /projects only (no detail route)
  index.ts                       exports routes only
src/features/success-stories/
  model/                         SuccessStory type, load error, listing copy
  fixtures/                      illustrative sample stories (adapter-only import)
  api/                           createSuccessStoriesApi, successStoriesApi singleton, list hook
  ui/                            listing, preview cards, empty / error / loading states
  routes.tsx                     /success-stories only (no detail route)
  index.ts                       exports routes only
src/features/transparency/
  model/                         listing copy only
  ui/                            static empty-state page
  routes.tsx                     /transparency only
  index.ts                       exports routes only
src/shared/
  ui/button.tsx                  Button only; variants in button-variants.ts
  lib/utils.ts                   cn()
  lib/dictionary.ts              shell + Home chrome (no program-type labels)
vite.config.ts                   alias @ → src
.github/workflows/ci.yml         pull_request and push to main: npm ci, lint, build, smoke
scripts/smoke-shell.mjs          production dist RTL + asset check
e2e/                             Playwright journey + screenshot capture
playwright.config.ts             preview webServer on 127.0.0.1:4173
```

Stack from `package.json`: React 19, TypeScript, Vite 7, Tailwind CSS 3, TanStack Query, React Router (data mode), Base UI button, Lucide, Fontsource variable fonts, `@playwright/test` (dev). npm lockfile version 3. Node `22.24.0` in `.nvmrc`.

Runtime RTL comes from `index.html` and `DirectionProvider`. Layout defaults from [DESIGN.md](../DESIGN.md) (Proposed): page padding 16px at 360/390, 32px from 768px, `max-w-6xl` shell width. Program cards use the `card` token (white) on the page background.

The reference portal opens program details in a modal on `/programs`. This repo uses `/programs/:programId` so direct URLs and refresh work. Status: Proposed in [adr/0003-program-detail-url.md](adr/0003-program-detail-url.md).

## Ownership

| Concern | Owner |
| --- | --- |
| Which URL exists | `src/app/router.tsx`, by spreading a feature's `routes` export |
| Public chrome | `src/app/shell.tsx` and `src/app/public-nav.ts` |
| Home intro + CTA | `src/features/home` |
| Program types, fixtures, list/detail UI | `src/features/programs` |
| Project types, fixtures, listing UI | `src/features/projects` |
| Success story types, fixtures, listing UI | `src/features/success-stories` |
| Transparency empty-state copy and page | `src/features/transparency` |
| Buttons, focus ring, `cn()`, shell dictionary | `src/shared` |

`shared` does not import `features`. A feature imports another feature only through that feature's `index.ts`. Fixture modules are not exported from `index.ts`. UI files do not import `fixtures/`.

## Data flow

```
programs UI  →  useProgramsList / useProgramDetails  →  programsApi
                                                              │
                                                              └─ createProgramsApi (fixture adapter)
```

The default programs adapter reads deterministic rows from `fixtures/programs.ts`. Optional `VITE_PROGRAMS_SCENARIO` (`ready` | `empty` | `error` | `loading` | `slow`) selects loading, empty, error, or slow scenarios for manual and QA runs only. Production builds keep the default `ready` scenario.

Projects use the same adapter shape, with their own fixture and `VITE_PROJECTS_SCENARIO`. The projects UI calls `useProjectsList` only. There is no project detail method.

```
projects UI  →  useProjectsList  →  projectsApi
                                        │
                                        └─ createProjectsApi (fixture adapter)
```

Success stories use the same adapter shape, with their own illustrative fixture and `VITE_SUCCESS_STORIES_SCENARIO`. The UI calls `useSuccessStoriesList` only. There is no detail method.

```
success-stories UI  →  useSuccessStoriesList  →  successStoriesApi
                                                       │
                                                       └─ createSuccessStoriesApi (fixture adapter)
```

Transparency has no adapter. The page renders a static empty notice. A later document source would add that seam then.

There is no HTTP client yet. Switching any feature to a service adapter means implementing the same API signatures beside that feature's fixture adapter.

## Public routes

| Path | Screen | Status |
| --- | --- | --- |
| `/` | Home with programs CTA | Current |
| `/programs` | Program list + filter | Current (P2) |
| `/programs/:programId` | Program details or unknown-id state | Current (P2) |
| `/projects` | Project listing (sample initiatives) | Current (P3A) |
| `/success-stories` | Success stories listing (illustrative previews) | Current (P3B) |
| `/transparency` | Transparency empty state (no published documents) | Current (P3C) |

## Migration

1. **P0 stabilization (done on `main`).**
2. **P1 app shell (done on `main`).**
3. **P2 programs journey (on `main`).** Fixture adapter, deep-linkable details, Playwright regression, QA screenshots under `docs/qa/p2-programs/`.
4. **P3A projects listing (on `main`).** `/projects` only. No detail route. QA screenshots under `docs/qa/p3a-projects/`. URL proposal: [adr/0004-projects-listing-url.md](adr/0004-projects-listing-url.md).
5. **P3B success stories listing (on `main`).** `/success-stories` only. No detail route. QA screenshots under `docs/qa/p3b-success-stories/`. URL proposal: [adr/0005-success-stories-listing-url.md](adr/0005-success-stories-listing-url.md).
6. **P3C transparency page (this branch).** `/transparency` only. Static empty state. No adapter, sample reports, or placeholder controls. QA screenshots under `docs/qa/p3c-transparency/`. URL proposal: [adr/0006-transparency-url.md](adr/0006-transparency-url.md).
7. **Proposed: service adapter.** HTTP implementation when a contract exists.
8. **Not started:** P4 or later slices. Do not add document publishing, complaints, tenders, donations, or auth from this branch.

## Unresolved decisions

- Public Arabic legal name (chrome still uses المنظمة).
- Whether the fixture adapter gains MSW-style request interception.
- API contract and authentication for role dashboards (out of P2).
- Dark theme variables in `src/index.css` (DESIGN.md does not adopt them).
- Expanding Playwright in CI beyond `programs-journey` (capture screenshots job is local-only today).
- Where `GREEN-NGO-REBUILD-PLAN-EN.md` lives.