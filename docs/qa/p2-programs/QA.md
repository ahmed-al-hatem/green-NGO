# P2 QA — Programs journey

Reviewer: independent QA pass on the implementation candidate (not the PR).

## Candidate

| Field | Value |
| --- | --- |
| Branch | `p2/programs-journey` (from `origin/main` @ `0666922`) |
| SHA | `7f8b36cec7ba90df94a18d6af526ed0dedb3f2b5` |

## Automated checks (implementation agent)

| Check | Result | Notes |
| --- | --- | --- |
| `npm ci` | Passed | Lockfile includes `@playwright/test` |
| `npm run lint` | Passed | |
| `npm run build` | Passed | |
| `npm run smoke` | Passed | `lang=ar`, `dir=rtl` on `dist/index.html` |
| `node scripts/verify-primary-contrast.mjs` | Passed | 5.99:1 on DESIGN.md primary pair |
| `npm run test:e2e:ci` | **Not passed** | Chromium Headless Shell 1187 download did not finish extracting on this Windows host (`headless_shell.exe` missing). Spec is present at `e2e/programs-journey.spec.ts`; run `npx playwright install chromium-headless-shell` then `npm run test:e2e:ci` on a clean machine or Linux CI. |

## Browser smoke (QA reviewer)

Environment: production build via `npm run preview` on `http://127.0.0.1:4174`, Cursor browser automation, Dec 2026.

| Scenario | Result |
| --- | --- |
| Home shows Arabic title, lead, CTA | Passed |
| Header nav includes البرامج | Passed |
| Home → Programs via CTA | Passed |
| Programs list shows demo note + 3 cards | Passed |
| Open program → detail h1, meta, description | Passed |
| Unknown id `/programs/unknown-program-id` | Passed — "البرنامج غير موجود" + back link |
| Direct detail URL `/programs/prog_agri_aleppo` | Passed (via navigation; reload not re-tested in this pass) |
| Console errors on journey | None observed |

### Adapter states (`VITE_PROGRAMS_SCENARIO`)

| Scenario | Result | Notes |
| --- | --- | --- |
| `ready` (default) | Passed | Covered by browser smoke |
| `empty` | **Not verified** | UI implemented; no test run with `VITE_PROGRAMS_SCENARIO=empty` |
| `error` | **Not verified** | UI implemented; no test run with `VITE_PROGRAMS_SCENARIO=error` |
| `loading` | **Not verified** | UI implemented; no test run with `VITE_PROGRAMS_SCENARIO=loading` |
| `slow` | **Not verified** | Manual delay only; not exercised |

## RTL / layout

| Viewport | Horizontal overflow | Screenshots |
| --- | --- | --- |
| 360px | None observed | `home-360.png`, `programs-360.png`, `program-detail-360.png` |
| 1280px | None observed | `home-1280.png`, `programs-1280.png`, `program-detail-1280.png` |
| 390px | Not captured | 360px captures used; spot-check recommended |

Keyboard focus and screen-reader pass: **not run** in this automated smoke (manual follow-up per TESTING.md).

## Summary

**Shippable for P2 handoff** pending Playwright install on a runner and a quick manual keyboard pass. Core journey, deep-link semantics, unknown id, lint/build/smoke, and mobile/desktop screenshots are evidenced in this folder.