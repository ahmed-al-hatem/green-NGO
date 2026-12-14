# Testing

Commands that exist today are separate from checks that are only proposed. Nothing in this file was executed while the docs were written. Do not mark a check passed unless the task that claims it actually ran the command.

Human procedure for a future QA pass. Agents follow `.cursor/skills/webapp-testing/SKILL.md`, and this file wins if the two disagree.

## Commands that exist

From `package.json`, lockfile `package-lock.json`:

| Command | What it runs | Status |
| --- | --- | --- |
| `npm run dev` | `vite` | Present. Not run for this document |
| `npm run build` | `tsc -b && vite build` | Present. Not run for this document |
| `npm run lint` | `eslint .` | Present. Not run for this document |
| `npm run preview` | `vite preview` | Present. Not run for this document |

There is no `test` script, no Vitest, no Playwright, and no `.github` workflow.

## Proposed CI gates

Not in the repository. A later task can add them. [skillloop-frontend](https://github.com/ahmed-al-hatem/skillloop-frontend) `.github/workflows/ci.yml` is a shape to learn from: lint, typecheck, format check, build, test, on pull requests. Do not copy that workflow until this repo has the matching scripts. A badge for a check that does not exist does not belong in the README.

Proposed order once the scripts exist:

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. Unit and integration tests for the feature under change
5. One browser journey for Home → Programs → Program Details, after Playwright is an explicit dependency

## What to test where

Map from [docs/ARCHITECTURE.md](ARCHITECTURE.md). The journeys are proposed. The app does not have these routes yet.

| Layer | Holds | Example for the first journey |
| --- | --- | --- |
| Unit | Pure rules in `features/<feature>/model` | A program id is stable. An empty filter result is empty, not an error |
| Integration | Adapter plus hook, with the fixture adapter | Loading, empty, error, and a list of known ids |
| Browser | The composed route, in Arabic, RTL | Home link "تعرّف على البرامج" opens the list. A program name opens details. "العودة إلى البرامج" returns |

UI components do not import fixtures. The browser test reaches data the way a visitor does.

Write a test in the same change as the behavior. A heading-only shell does not need a Playwright suite yet. When the programs route exists, add the browser journey then.

## Browser checks

Prefer `@playwright/test` once it is added on purpose. It is not a dependency now. Do not install Python Playwright, and do not run Anthropic's `with_server.py`. That script was inspected and left upstream. See [AGENT-SETUP.md](AGENT-SETUP.md).

When Playwright exists, locators follow the [Playwright locator guide](https://playwright.dev/docs/locators): `getByRole`, then `getByLabel`, `getByPlaceholder`, `getByText`, and `getByTestId` only when the accessible name is not enough. Assert with `expect(locator)`, which waits. Do not use a fixed `waitForTimeout` or `sleep`.

Clean local start, once a task is allowed to run the app:

1. Install from the lockfile with `npm ci` in a clean tree.
2. `npm run build`, then `npm run preview`, and note the URL Vite prints.
3. Open `/` with `lang="ar"` and `dir="rtl"`.
4. Walk Home → Programs → Program Details → back, using the accessible names in [DESIGN.md](../DESIGN.md).
5. Fail the run if the page emits a console error or a failed document request. Log warnings separately. A warning is not an automatic failure until a task says it is.

Until those routes exist, the only browser smoke available is the current heading. Say that the programs journey could not be walked.

Screenshots: one full-page capture per step, at 360px, 390px, and 1280px wide. Name the files with the route and width. Screenshots support the report. They do not replace the assertions.

Keyboard: from the top of the page, Tab through every control. Focus is visible. Order follows the RTL visual order. Enter activates "تعرّف على البرامج" and a program card. Escape closes a dialog if one exists. The programs journey has no modal in the proposed design.

Screen reader smoke, manual, on one desktop pass: the page language is Arabic, the `h1` is the page title, the primary action's name matches its visible label, and the error state announces "تعذّر تحميل البرامج." plus "إعادة المحاولة". Record the tool used (for example VoiceOver or NVDA). This is a smoke test, not an audit.

Viewports required for RTL review: 360px, 390px, and 1280px. No horizontal scroll. Details are in `.cursor/skills/green-ngo-rtl-a11y/references/checklist.md`.

Browser coverage today: none recorded. Proposed first automation target is Chromium via Playwright. Firefox and WebKit stay proposed until they are in the config and a run names them.

## Performance baseline

Procedure only. Do not invent a score. Lab numbers are not field data. This repo has no Real User Monitoring and no CrUX entry.

Use the same conditions for every compared run:

- Production build: `npm run build`, then `npm run preview`. Not the dev server.
- One machine, one browser, one viewport (1280×720) for the desktop lab pass, plus a separate mobile lab pass at 390×844 with CPU and network throttling stated in the report.
- Cold load: new context, cache disabled. Repeat three times. Record the median. Keep the three raw numbers.
- Warm load: one extra navigation in the same context, labeled warm, not mixed into the cold median.
- Routes: `/`, `/programs`, and one program details URL, once they exist. Until then, record only `/` and say the other routes are absent.

Record, do not judge against a made-up budget until a budget is approved:

| Metric | How | Lab or field |
| --- | --- | --- |
| LCP, CLS, INP | Browser performance panel or Lighthouse, labeled as lab | Lab |
| Document request time | Network panel, first HTML response | Lab |
| Console errors | Same run as the journey | Functional, not a score |
| Field LCP / INP / CLS | RUM or CrUX, when a public origin exists | Field. Unavailable now |

A before/after note names the git revision, the command, the viewport, the throttling, and the median. A missing "after" means the comparison is not done. Lighthouse's performance score is optional and, if captured, is quoted as that tool's lab score for that run, not as the site's quality.

## Historical leads

Still in the source. Not re-run here. Do not fix them in a docs-only task.

- `src/index.css` uses `@apply border-border` and `@apply outline-ring/50`. `tailwind.config.js` does not define those colors. A future `npm run build` or dev start is the recheck.
- `eslint-plugin-react-refresh` is enabled. `src/components/ui/button.tsx` exports a component and `buttonVariants`. A future `npm run lint` is the recheck.
