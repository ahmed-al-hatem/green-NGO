# P3B QA — Success stories listing

Local check on branch `p3b/success-stories-listing` from `origin/main` @ `3b53036`. The draft pull request runs lint, build, smoke, and the Linux browser job (`programs-e2e`).

## Local commands

| Command | Result |
| --- | --- |
| `npm ci` | Exit 0 |
| `npm run lint` | Exit 0 |
| `npm run build` | Exit 0 |
| `npm run smoke` | Exit 0 (`dist/index.html` has `lang="ar"` and `dir="rtl"`; built JS and CSS exist) |
| Playwright browser install / local Playwright run on Windows | Not run; GitHub Actions Linux `programs-e2e` runs the full Playwright suite |

## Browser walk

Dev servers on `http://127.0.0.1:5174` (default), `5175` (`empty`), and `5176` (`error`). Cursor browser, 15 Dec 2026.

| Step | Result |
| --- | --- |
| Home nav includes قصص النجاح | Passed |
| Click قصص النجاح → `/success-stories` | Passed. Heading قصص النجاح, lead line, illustrative sample note, three articles, zero links/buttons inside `main` |
| Direct visit / reload `/success-stories` | Passed. Loading status region appears briefly, then list renders. Document title قصص النجاح |
| Programs list still opens from nav | Passed. Heading البرامج, filter, three program links |
| Projects list still opens from nav | Passed. Heading المشاريع, three project articles |
| Empty `VITE_SUCCESS_STORIES_SCENARIO=empty` on port 5175 | Passed. "لا توجد قصص نجاح للعرض." and link "الانتقال إلى البرامج" to `/programs` |
| Error `VITE_SUCCESS_STORIES_SCENARIO=error` on port 5176 | Passed. Alert "تعذّر تحميل قصص النجاح." and button "إعادة المحاولة" |

## Screen

- Route or file: `/success-stories` (`src/features/success-stories/ui/success-stories-list-page.tsx`)
- Revision: branch `p3b/success-stories-listing` (parent `3b53036`)
- Viewports run: 360 / 390 / 1280

## Result

- Reading order: Arabic starts at the inline start. At 1280 the organization name is on the right and the nav runs الرئيسية then البرامج then المشاريع then قصص النجاح toward the left. Cards start in the right column.
- `lang` and `dir`: `lang="ar"` and `dir="rtl"` on `html`.
- Logical properties: page and cards use `text-start`, `min-w-0`, and flex wrap. No physical `left`/`right` utilities were added.
- Mirroring: no directional icons were added.
- Bidi isolation: the Latin token WASH in "مثال لمعاينة WASH في حمص" is wrapped in `bdi dir="ltr" lang="en"`. ISO dates are wrapped in `bdi dir="ltr"`. Latin digits.
- Labels and errors: each card carries "مثال توضيحي". No real people, identifiable details, photos, testimonials, or unverified impact claims. Empty state names the missing list and links to البرامج. Error state is an alert with إعادة المحاولة. Loading text is "جارٍ التحميل" in a status region.
- Keyboard and focus: Tab lands on "انتقل إلى المحتوى الرئيسي" first, then follows visual RTL nav order to قصص النجاح. The قصص النجاح nav link shows a 2px ring (`:focus-visible`) in both screenshots. Cards are articles, not links, with no disabled placeholder controls.
- Contrast (measured or not): not re-measured in this pass; uses existing foreground, muted, card, border, and ring tokens from `src/index.css`.
- Reduced motion: no new animation. The existing `prefers-reduced-motion` rule in `src/index.css` stays in place.
- Horizontal scroll: `scrollWidth === clientWidth` at 360px (360), 390px (390), and 1280px (1280).

## Screenshots

| Viewport | File |
| --- | --- |
| 360px, focus on قصص النجاح | `success-stories-360.png` |
| 1280px, focus on قصص النجاح | `success-stories-1280.png` |
| 390px | Measured (`scrollWidth: 390`, `clientWidth: 390`), not saved as a third image |

## Not checked

- Screen reader announcement. No screen reader was run.
- `slow` scenario. Manual delay only.

## WCAG

Review target: WCAG 2.2 AA. This report is not a conformance claim.
