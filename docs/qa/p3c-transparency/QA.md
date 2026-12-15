# P3C QA — Transparency page

Local check on branch `p3c/transparency-page` from `origin/main` @ `1a3c998`. The draft pull request runs lint, build, smoke, and the Linux browser job (`programs-e2e`).

## Local commands

| Command | Result |
| --- | --- |
| `npm ci` | Exit 0 |
| `npm run lint` | Exit 0 |
| `npm run build` | Exit 0 |
| `npm run smoke` | Exit 0 (`dist/index.html` has `lang="ar"` and `dir="rtl"`; built JS and CSS exist) |
| Playwright browser install / local Playwright run on Windows | Not run; GitHub Actions Linux `programs-e2e` runs the full Playwright suite |

## Browser walk

Dev server `http://127.0.0.1:5173/` (`npm run dev`). Cursor browser, 15 Dec 2026.

| Step | Result |
| --- | --- |
| Home nav includes الشفافية | Passed |
| Click الشفافية → `/transparency` | Passed. Heading الشفافية, lead line, empty notice «لا توجد وثائق منشورة للعرض حاليًا.», zero links/buttons inside `main` |
| Direct visit / reload `/transparency` | Passed. Empty state remains. Document title الشفافية |
| Programs list still opens from nav | Passed. Heading البرامج, filter, three program links |
| Projects list still opens from nav | Passed. Heading المشاريع, three project articles |
| Success stories list still opens from nav | Passed. Heading قصص النجاح, three story articles |
| Empty state has no dead links | Passed. `main a, main button` count is 0. No complaint, tender, or contact controls |

## Screen

- Route or file: `/transparency` (`src/features/transparency/ui/transparency-page.tsx`)
- Revision: branch `p3c/transparency-page` (parent `1a3c998`)
- Viewports run: 360 / 390 / 1280

## Result

- Reading order: Arabic starts at the inline start. At 1280 the organization name is on the right and the nav runs الرئيسية then البرامج then المشاريع then قصص النجاح then الشفافية toward the left.
- `lang` and `dir`: `lang="ar"` and `dir="rtl"` on `html`.
- Logical properties: page uses `text-start` and `min-w-0`. No physical `left`/`right` utilities were added.
- Mirroring: no directional icons were added.
- Bidi isolation: no emails, URLs, or Latin tokens on this page.
- Labels and errors: the empty notice names the missing documents. There is no loading or error adapter, no sample reports, and no invented contact destination.
- Keyboard and focus: Tab lands on "انتقل إلى المحتوى الرئيسي" first. The الشفافية nav link shows a 2px ring (`:focus-visible`) in both screenshots. The empty region has no controls.
- Contrast (measured or not): not re-measured in this pass; uses existing foreground, muted, card, border, and ring tokens from `src/index.css`.
- Reduced motion: no new animation. The existing `prefers-reduced-motion` rule in `src/index.css` stays in place.
- Horizontal scroll: `scrollWidth === clientWidth` at 360px (360), 390px (390), and 1280px (1280).

## Screenshots

| Viewport | File |
| --- | --- |
| 360px, focus on الشفافية | `transparency-360.png` |
| 1280px, focus on الشفافية | `transparency-1280.png` |
| 390px | Measured (`scrollWidth: 390`, `clientWidth: 390`), not saved as a third image |

## Not checked

- Screen reader announcement. No screen reader was run.
- Linux Playwright run. That is the draft pull request's `programs-e2e` job.

## WCAG

Review target: WCAG 2.2 AA. This report is not a conformance claim.
