# Testing

Commands that exist today are separate from checks that are only proposed. Do not mark a check passed unless the task that claims it actually ran the command.

Human procedure for a future QA pass. Agents follow `.cursor/skills/webapp-testing/SKILL.md`, and this file wins if the two disagree.

## Commands that exist

From `package.json`, lockfile `package-lock.json`:

| Command | What it runs | Status |
| --- | --- | --- |
| `npm run dev` | `vite` | Present |
| `npm run build` | `tsc -b && vite build` | Present |
| `npm run lint` | `eslint .` | Present |
| `npm run preview` | `vite preview` | Present |
| `npm run smoke` | `node scripts/smoke-shell.mjs` | Present. Asserts production `dist/index.html` contains `lang="ar"` and `dir="rtl"`, and that built JS/CSS exist. Run after `npm run build` |

There is no `test` script, no Vitest, no Playwright, and no Prettier/format script.

## CI

`.github/workflows/ci.yml` runs on `pull_request` and on `push` to `main`. It uses `actions/setup-node` with `node-version-file: .nvmrc` (Node `22.24.0`) and npm cache, then:

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. `npm run smoke`

[skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) `.github/workflows/ci.yml` is a shape reference: lint, typecheck, format check, build, test. This repo does not copy format or test steps because those scripts do not exist. `npm run build` already typechecks (`tsc -b`). See [adr/0002-github-actions-ci.md](adr/0002-github-actions-ci.md) (Proposed).

Do not add a README badge for this workflow until a pull request has run it.

## What to test where

Map from [docs/ARCHITECTURE.md](ARCHITECTURE.md). The programs journey is still proposed. The implemented public route is `/` only.

| Layer | Holds | Example for the first journey |
| --- | --- | --- |
| Unit | Pure rules in `features/<feature>/model` | A program id is stable. An empty filter result is empty, not an error. No programs model yet |
| Integration | Adapter plus hook, with the fixture adapter | Loading, empty, error, and a list of known ids. No adapter yet |
| Node smoke | Production `dist/` | `lang="ar"`, `dir="rtl"`, JS and CSS assets |
| Browser | The composed route, in Arabic, RTL | Home heading is present. Programs link "تعرّف على البرامج" is **absent** until P2 |

UI components do not import fixtures. The browser test reaches data the way a visitor does.

Write a test in the same change as the behavior. A heading-only shell does not need a Playwright suite. When the programs route exists, add the browser journey then.

## Browser checks

Prefer `@playwright/test` once it is added on purpose. It is not a dependency now. Do not install Python Playwright, and do not run Anthropic's `with_server.py`. That script was inspected and left upstream. See [AGENT-SETUP.md](AGENT-SETUP.md).

When Playwright exists, locators follow the [Playwright locator guide](https://playwright.dev/docs/locators): `getByRole`, then `getByLabel`, `getByPlaceholder`, `getByText`, and `getByTestId` only when the accessible name is not enough. Assert with `expect(locator)`, which waits. Do not use a fixed `waitForTimeout` or `sleep`.

Clean local start, once a task is allowed to run the app:

1. Install from the lockfile with `npm ci` in a clean tree.
2. `npm run build`, then `npm run preview`, and note the URL Vite prints.
3. Open `/` with `lang="ar"` and `dir="rtl"`.
4. Confirm the skip link is first in tab order, nav includes الرئيسية, and the Home `h1` is the P0 title. Walk Home → Programs → Program Details → back only after those routes exist.
5. Fail the run if the page emits a console error or a failed document request. Log warnings separately. A warning is not an automatic failure until a task says it is.

Until programs routes exist, the only browser smoke available is the P1 shell on `/`. Say that the programs journey could not be walked.

Screenshots: one full-page capture per step, at 360px, 390px, and 1280px wide. Name the files with the route and width. Screenshots support the report. They do not replace the assertions.

Keyboard: from the top of the page, Tab through every control. Focus is visible. Order follows the RTL visual order. The skip link is first; it uses `bg-foreground text-background` because P0 `primary` / `primary-foreground` was measured below 4.5:1. Enter activates nav links. Escape is unused until a dialog exists.

Screen reader smoke, manual, on one desktop pass: the page language is Arabic, the `h1` is the page title, nav name matches its visible label. Record the tool used (for example VoiceOver or NVDA). This is a smoke test, not an audit.

Viewports required for RTL review: 360px, 390px, and 1280px. No horizontal scroll. Details are in `.cursor/skills/green-ngo-rtl-a11y/references/checklist.md`.

Browser coverage today: none recorded in CI. Proposed first automation target is Chromium via Playwright. Firefox and WebKit stay proposed until they are in the config and a run names them.

## Performance baseline

Procedure only. Do not invent a score. Lab numbers are not field data. This repo has no Real User Monitoring and no CrUX entry.

Use the same conditions for every compared run:

- Production build: `npm run build`, then `npm run preview`. Not the dev server.
- One machine, one browser, one viewport (1280×720) for the desktop lab pass, plus a separate mobile lab pass at 390×844 with CPU and network throttling stated in the report.
- Cold load: new context, cache disabled. Repeat three times. Record the median. Keep the three raw numbers.
- Warm load: one extra navigation in the same context, labeled warm, not mixed into the cold median.
- Routes: `/` is available. Record `/programs` and a program details URL only once they exist.

Record, do not judge against a made-up budget until a budget is approved:

| Metric | How | Lab or field |
| --- | --- | --- |
| LCP, CLS, INP | Browser performance panel or Lighthouse, labeled as lab | Lab |
| Document request time | Network panel, first HTML response | Lab |
| Console errors | Same run as the journey | Functional, not a score |
| Field LCP / INP / CLS | RUM or CrUX, when a public origin exists | Field. Unavailable now |

A before/after note names the git revision, the command, the viewport, the throttling, and the median. A missing "after" means the comparison is not done. Lighthouse's performance score is optional and, if captured, is quoted as that tool's lab score for that run, not as the site's quality.

## P0 / P1 baseline

After P0, `npm run lint` and `npm run build` are expected to pass on a clean `npm ci` tree (Node `22.24.0` per `.nvmrc`). After P1, `npm run smoke` is expected to pass on a fresh `dist/` from that build. Mark a check **passed** only when the claiming task ran it.
