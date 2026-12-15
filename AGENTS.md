# Green NGO

Public web frontend for a Syrian humanitarian relief and development organization. This repository is the rebuild workspace. The current app is an Arabic-first public shell with a Home route, not a finished site.

## Scope

Work that is in scope for a normal task is the public web UI, its fixtures, and the docs that describe them. The setup recorded in [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md) is documentation and agent configuration only.

**P0 stabilization** (build, lint, favicon, RTL codegen) is merged on `main`. **P1** adds the feature tree, React Router, an RTL public shell, and GitHub Actions CI. **P2** (Home → Programs → Program Details) lives in `src/features/programs` with fixture-backed adapters and Playwright journey tests. **P3A** adds the public `/projects` listing in `src/features/projects`. **P3B** adds the public `/success-stories` listing in `src/features/success-stories`. **P3C** adds the public `/transparency` page as a static empty state in `src/features/transparency`. Do not start P4 or any later slice without explicit user approval. `GREEN-NGO-REBUILD-PLAN-EN.md` was not in this workspace when these docs were written; do not invent its phases or approval gates.

Do not deploy. Do not commit, push, open a pull request, merge, or change branches unless the user explicitly approves that action.

## Where to start

- [DESIGN.md](DESIGN.md) governs visual choices. Its tokens, layouts, and illustrations are Proposed until the user approves them.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) separates today's tree from work that is still proposed (programs, adapters, dark theme).
- [docs/TESTING.md](docs/TESTING.md), [docs/MOCK-DATA.md](docs/MOCK-DATA.md), and [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md).
- [rules.md](rules.md) keeps shadcn composition notes. This file wins if they disagree.
- [docs/adr/0000-template.md](docs/adr/0000-template.md) for a decision that is hard to reverse. Status stays Proposed until the user accepts it. Router and CI drafts: [docs/adr/0001-public-router-and-home-url.md](docs/adr/0001-public-router-and-home-url.md), [docs/adr/0002-github-actions-ci.md](docs/adr/0002-github-actions-ci.md).

## Commands

Package manager is npm. The lockfile is `package-lock.json` (`lockfileVersion` 3). Node **22.24.0** is pinned in `.nvmrc` (verified for P1; meets `react-router` `>=22.22.0`). These scripts exist:

- `npm run dev` — Vite dev server
- `npm run build` — `tsc -b && vite build`
- `npm run lint` — `eslint .`
- `npm run preview` — Vite preview of the production build
- `npm run smoke` — Node check that production `dist/index.html` has `lang="ar"` and `dir="rtl"`, and that built JS/CSS exist. Run after `npm run build`.
- `npm run test:e2e` — Playwright regression for the public programs journey, projects listing, success stories listing, and transparency page. Requires a fresh `npm run build` before `npm run preview` (use `npm run test:e2e:ci` for a single local pass). GitHub Actions also runs the Linux fixture specs under `e2e/ci/`.
- `node scripts/verify-primary-contrast.mjs` — sRGB check that the DESIGN.md primary button pair meets 4.5:1.

GitHub Actions runs lint, build, smoke, and the Linux `programs-e2e` job (programs journey, projects listing, success stories listing, transparency page, and fixture specs) on pull requests and on pushes to `main` (`.github/workflows/ci.yml`). See [docs/TESTING.md](docs/TESTING.md).

## Current code and proposed boundaries

`index.html` sets `lang="ar"` and `dir="rtl"` and loads `src/main.tsx`. That file mounts `DirectionProvider` with `dir="rtl"`, `QueryProvider`, and `RouterProvider`. `src/app/router.tsx` composes routes only (one import and one spread per feature). The Home feature owns `/`. The public shell (skip link, header, nav, main, footer) lives in `src/app/shell.tsx`. Shared primitives live in `src/shared/` (`ui/button`, `lib/utils`, `lib/dictionary`). The `@` alias maps to `src` (`vite.config.ts`, `tsconfig.app.json`).

```
src/
  app/                 providers, route composition, public shell
    router.tsx
    shell.tsx
  features/
    home/              `/` route, Arabic intro + programs CTA
    programs/          `/programs`, `/programs/:programId`, fixture adapter
    projects/          `/projects` listing, fixture adapter, no detail route
    success-stories/   `/success-stories` listing, fixture adapter, no detail route
    transparency/      `/transparency` static empty state, no adapter
  shared/              business-agnostic ui + locale chrome
```

`shared` does not import `features`. Other code imports a feature only through that feature's `index.ts`. Feature-internal imports stay relative. Read `.cursor/skills/green-ngo-feature-architecture/SKILL.md` before adding a route.

## RTL and accessibility

The public UI is Arabic-first. `index.html` sets `lang="ar"` and `dir="rtl"`. Use CSS logical properties and Tailwind logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `text-start`). Isolate emails, URLs, and English terms so they stay left-to-right inside an Arabic sentence. The target is WCAG 2.2 AA. Meeting that target is a goal for review, not a compliance claim. Use `.cursor/skills/green-ngo-rtl-a11y/SKILL.md` when changing Arabic copy, forms, mixed-direction text, navigation, or layout.

## Data

Fixtures are synthetic. They must not contain real beneficiary identities, donor details, credentials, or fabricated impact claims. UI components do not import fixtures. A feature reads data through an adapter that can later call a real service. See [docs/MOCK-DATA.md](docs/MOCK-DATA.md). Programs, projects, and success stories each keep their own fixture behind their own adapter. Transparency has no fixture or fetching layer in this slice.

## Changes and review

Prefer a small change with a test that exercises the user journey it affects. Write the test the journey needs, and run it before saying it passed. A command listed above is available. A result is verified only after that command has been run in the task that claims it.

`tailwind.config.js` maps semantic colors used by `src/index.css`. `buttonVariants` lives in `src/shared/ui/button-variants.ts` so `button.tsx` exports only `Button`. Re-run `npm run lint` and `npm run build` in the task that claims they passed. If the task changes `dist/index.html` RTL attributes or the production assets, also run `npm run smoke`.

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
