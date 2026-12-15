# Testing

Commands that exist today are separate from checks that are only proposed. Do not mark a check passed unless the task that claims it actually ran the command.

Human procedure for QA passes. Agents follow `.cursor/skills/webapp-testing/SKILL.md`, and this file wins if the two disagree.

## Commands that exist

From `package.json`, lockfile `package-lock.json`:

| Command | What it runs | Status |
| --- | --- | --- |
| `npm run dev` | `vite` | Present |
| `npm run build` | `tsc -b && vite build` | Present |
| `npm run lint` | `eslint .` | Present |
| `npm run preview` | `vite preview` | Present |
| `npm run smoke` | `node scripts/smoke-shell.mjs` | Present. Asserts production `dist/index.html` contains `lang="ar"` and `dir="rtl"`, and that built JS/CSS exist. Run after `npm run build` |
| `npm run test:e2e` | `playwright test` | Present. Expects `dist/` from a recent build; `playwright.config.ts` starts `vite preview` on port 4173 |
| `npm run test:e2e:ci` | `npm run build && playwright test` | Present. One-shot local regression |
| `node scripts/verify-primary-contrast.mjs` | DESIGN.md primary button pair check | Present |

## CI versus local

`.github/workflows/ci.yml` runs on `pull_request` and on `push` to `main`:

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. `npm run smoke`

GitHub Actions job **`programs-e2e`** (ubuntu-24.04) installs Chromium once, runs `e2e/programs-journey.spec.ts`, `e2e/projects-listing.spec.ts`, `e2e/success-stories-listing.spec.ts`, and `e2e/transparency.spec.ts` on the default build, then rebuilds with `VITE_PROGRAMS_SCENARIO` set to `empty`, `error`, and `loading`, then rebuilds with `VITE_PROJECTS_SCENARIO` set to `empty` and `error`, then rebuilds with `VITE_SUCCESS_STORIES_SCENARIO` set to `empty` and `error`. Matching specs live under `e2e/ci/` and are skipped outside CI. Transparency is a static empty state, so it has no fixture rebuild. Artifacts: `playwright-report/` and `test-results/` (20-minute job timeout). Locally, use `npm run test:e2e:ci` for the journey specs only (`e2e/ci/` is ignored unless `CI` is set). Do not install Playwright browsers on Windows for this slice; the Linux job runs them.

## Fixture scenarios (local / QA only)

Set `VITE_PROGRAMS_SCENARIO` before `npm run dev` or `npm run build` to exercise adapter states without importing fixtures in UI code:

| Value | Expected screen |
| --- | --- |
| `ready` (default) | List with synthetic programs |
| `empty` | "لا توجد برامج للعرض." |
| `error` | "تعذّر تحميل البرامج." + retry |
| `loading` | "جارٍ التحميل" (does not settle) |
| `slow` | `ready` after 1500ms (manual slow-network check) |

`VITE_PROJECTS_SCENARIO` uses the same five values for `/projects`. It does not change `/programs`.

| Value | Expected `/projects` screen |
| --- | --- |
| `ready` (default) | List of synthetic projects, each marked مثال |
| `empty` | "لا توجد مشاريع للعرض." and "الانتقال إلى البرامج" |
| `error` | "تعذّر تحميل المشاريع." + retry |
| `loading` | "جارٍ التحميل" (does not settle) |
| `slow` | `ready` after 1500ms (manual slow-network check) |

`VITE_SUCCESS_STORIES_SCENARIO` uses the same five values for `/success-stories`. It does not change `/programs` or `/projects`.

| Value | Expected `/success-stories` screen |
| --- | --- |
| `ready` (default) | List of illustrative sample previews, each marked مثال توضيحي |
| `empty` | "لا توجد قصص نجاح للعرض." and "الانتقال إلى البرامج" |
| `error` | "تعذّر تحميل قصص النجاح." + retry |
| `loading` | "جارٍ التحميل" (does not settle) |
| `slow` | `ready` after 1500ms (manual slow-network check) |

Example (PowerShell): `$env:VITE_PROGRAMS_SCENARIO='error'; npm run dev`

## What to test where

| Layer | Holds | P2 example |
| --- | --- | --- |
| Unit | Pure rules in `features/programs/model` | `filterProgramsByType` |
| Integration | Adapter + hooks | Scenario switches via `VITE_PROGRAMS_SCENARIO` |
| Node smoke | Production `dist/` | RTL shell |
| Browser | Composed routes in Arabic RTL | `e2e/programs-journey.spec.ts`, `e2e/projects-listing.spec.ts`, `e2e/success-stories-listing.spec.ts`, `e2e/transparency.spec.ts` |

## Browser checks

Locators use Playwright roles: `getByRole('link', { name: '...' })`, `getByRole('heading', ...)`.

`e2e/programs-journey.spec.ts` covers:

1. Home → Programs via CTA
2. Open a program card → details
3. Back link → list
4. Direct `/programs/:id` load
5. Unknown id + return to list
6. No page errors or console errors

Screenshots for QA: `e2e/capture-p2-screenshots.spec.ts` writes to `docs/qa/p2-programs/` at 360px, 390px, and 1280px for Home, Programs, and one detail page. P3A screenshots for `/projects` live in `docs/qa/p3a-projects/` (one mobile, one desktop). P3B screenshots for `/success-stories` live in `docs/qa/p3b-success-stories/` (one mobile, one desktop). P3C screenshots for `/transparency` live in `docs/qa/p3c-transparency/` (one mobile, one desktop). No Playwright screenshot suite is added for this slice.

Viewports required for RTL review: 360px, 390px, and 1280px. No horizontal scroll. Keyboard: skip link first, visible focus on links, filter, and retry.

## P2 QA artifact

Record results in [docs/qa/p2-programs/QA.md](qa/p2-programs/QA.md) for the candidate SHA under review.