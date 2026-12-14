# Repo-native browser workflow

Commands below are the ones in the root `package.json` at the time this skill was added. Re-read `package.json` before running anything. `docs/TESTING.md` is the human procedure. If a script has been renamed, follow the package file.

Playwright is not a dependency. The test script does not exist. Do not add either unless the current task says to.

## Clean local start

1. Use `npm ci` when `node_modules` is missing or the lockfile changed. Do not delete `package-lock.json`.
2. For a functional walk of the current shell, `npm run dev` is enough. Note the local URL Vite prints.
3. For a check that should resemble a build, `npm run build` then `npm run preview`. Performance baselines use preview only. See [performance-baseline.md](performance-baseline.md).
4. Confirm the document element has `lang="ar"` and `dir="rtl"`.

On `main` after P0, `npm run build` should succeed; if CSS or lint fails, record the full error. Do not change application code in a docs-only or read-only QA task.

## Primary journey

When these screens exist, walk them in order:

1. Home. The primary action's accessible name is "تعرّف على البرامج".
2. Programs. A program name is a link.
3. Program details. "العودة إلى البرامج" returns to the list.

The router exists. `/` is Home (P1 shell). Programs and details are not routes yet. Report that journey as not available. Do not invent `/programs` to satisfy the checklist.

## Console

Listen for `console` errors and failed page requests during the walk. An error fails the check. A warning is listed and is not automatically a failure.

## Screenshots

Capture one full-page image per step at 360px, 390px, and 1280px wide. File names include the route and the width. A screenshot is evidence. Pair it with what was clicked and what was asserted.

## Keyboard and pointer

Tab from the start of the page. Focus must be visible. In RTL, the first header control sits at the inline start (the right side when `dir="rtl"`). Activate links with Enter. Do not use a fixed delay between keypresses. Wait until the expected heading or link is visible.

## Locators

When adding `@playwright/test` later, prefer user-facing locators from the Playwright docs: `getByRole`, `getByLabel`, `getByText`. Use `getByTestId` only when the accessible name is not stable. Assertions use `expect(locator)`, which retries. Do not call `page.waitForTimeout`.

Example shape for a future test, not a file to add now:

```ts
await page.getByRole("link", { name: "تعرّف على البرامج" }).click();
await expect(page.getByRole("heading", { name: "البرامج" })).toBeVisible();
```

## Mobile and desktop

Required widths for a layout or RTL change: 360, 390, and 1280. Fail the layout check if the page scrolls horizontally. Also run the RTL checklist in `.cursor/skills/green-ngo-rtl-a11y/references/checklist.md` when the change touches direction, copy, or navigation.
