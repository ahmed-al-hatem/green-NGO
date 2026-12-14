# P3A QA — Projects listing

Local check on branch `p3a/projects-listing` from `origin/main` @ `3dc33ba`. The draft pull request runs lint, build, smoke, and the Linux browser job. This file does not claim those commands passed.

## Local commands

| Command | Result |
| --- | --- |
| `npx tsc -b --pretty false` | Exit 0, after the shell title change |
| `npx eslint` on `src/features/projects`, the touched app files, and the new Playwright specs | Exit 0 |
| `npm run lint`, `npm run build`, `npm run smoke`, `npm run test:e2e` | Not run locally. GitHub Actions runs them on the draft PR |
| Playwright browser install on Windows | Not run |

## Browser walk

Dev server `http://127.0.0.1:5174` (`npm run dev`). Cursor browser, 15 Dec 2026.

| Step | Result |
| --- | --- |
| Home nav includes المشاريع | Passed |
| Click المشاريع → `/projects` | Passed. Heading المشاريع, distinction line, sample note, three articles |
| Direct visit `/projects` | Passed. List renders. Document title المشاريع |
| Home title after leaving the list | Passed. المنظمة |
| Programs list still opens from nav | Passed. Heading البرامج, three program links |
| Empty `VITE_PROJECTS_SCENARIO=empty` on port 5175 | Passed. "لا توجد مشاريع للعرض." Link "الانتقال إلى البرامج" opens `/programs` |
| Error `VITE_PROJECTS_SCENARIO=error` on port 5176 | Passed. Alert "تعذّر تحميل المشاريع." Retry stays on the alert |
| Console listener | Not attached. No Vite error overlay on these screens |

## Screen

- Route or file: `/projects` (`src/features/projects/ui/projects-list-page.tsx`)
- Revision: branch `p3a/projects-listing` (parent `3dc33ba`)
- Viewports run: 360 / 390 / 1280

## Result

- Reading order: Arabic starts at the inline start. At 1280 the organization name is on the right and the nav runs الرئيسية then البرامج then المشاريع toward the left. Cards start in the right column.
- `lang` and `dir`: `lang="ar"` and `dir="rtl"` on `html`.
- Logical properties: page and cards use `text-start`, `min-w-0`, and flex wrap. No physical `left`/`right` utilities were added.
- Mirroring: no directional icons were added.
- Bidi isolation: the Latin token GIS in "مسح حدود GIS في حماة" is wrapped in `bdi dir="ltr"`. Dates are wrapped the same way. Latin digits.
- Labels and errors: each card has the word مثال. Empty state names the missing list and links to البرامج. Error state is an alert with إعادة المحاولة. Loading text is "جارٍ التحميل" in a status region.
- Keyboard and focus: Tab lands on "انتقل إلى المحتوى الرئيسي" first. The المشاريع nav link shows a 2px ring (`:focus-visible`) in the screenshots. Cards are not links. Retry and the empty-state link are buttons/links with visible names.
- Contrast (measured or not): not measured in this pass. Text and the focus ring use the existing foreground, muted, and ring tokens.
- Reduced motion: no new animation. The existing `prefers-reduced-motion` rule in `src/index.css` stays in place.
- Horizontal scroll: `scrollWidth` matched `clientWidth` at 360, 390, and 1280.

## Screenshots

| Viewport | File |
| --- | --- |
| 360px, focus on المشاريع | `projects-360.png` |
| 1280px, focus on المشاريع | `projects-1280.png` |
| 390px | Measured, not saved as a third image |

## Not checked

- Screen reader announcement. No screen reader was run.
- `slow` scenario. Manual delay only.
- Linux Playwright run. That is the draft pull request's `programs-e2e` job.

## WCAG

Review target: WCAG 2.2 AA. This report is not a conformance claim.
