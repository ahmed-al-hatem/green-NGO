# ADR-0006: Public transparency page URL

- Status: Proposed
- Date: 2026-12-15
- Deciders: maintainers of this repository

## Context

P3C adds a public Arabic transparency page on top of merged P3B (`/success-stories`). The page must be reachable from the shared RTL shell navigation and by a direct URL visit or browser refresh. No owner-approved public documents have been supplied. The legacy transparency screen is source-reviewed only: its cards are descriptive and its complaint controls are unwired. This slice must not invent reports, published-document claims, contact destinations, complaints, tenders, donations, or a fetching layer.

## Options

1. In-page section on `/` or another existing route. Mixes an empty document notice with unrelated journeys and has no bookmarkable URL.
2. Dedicated route `/transparency` as a static empty state. Bookmarkable, independently testable, and isolated in `src/features/transparency`.
3. Fixture-backed listing with sample reports, or placeholder complaint/tender controls. Would claim documents or destinations that have not been approved.

## Decision

Use option 2: `/transparency` under the public shell, with the Arabic nav label الشفافية. The page is a static empty state: «لا توجد وثائق منشورة للعرض حاليًا.» There is no mock API, no fixtures, no document cards, and no controls in `main`. Publishing real documents is a separate task that requires owner-approved, verified links.

## Trade-offs

The URL becomes public once linked in navigation. Visitors see an honest empty notice rather than sample reports. Adding a document list later can stay on this URL without a second public path. Skipping an adapter means a later HTTP document source would add that seam then, not now.

## Verification

Typecheck (`npm run build`), lint (`npm run lint`), and smoke (`npm run smoke`) validate the bundle. In the browser, `/transparency` opens from the nav label الشفافية, survives reload and direct visit, preserves Arabic RTL with no horizontal overflow at 360px/390px/1280px, and shows the empty notice with no dead links. `e2e/transparency.spec.ts` runs in the Linux `programs-e2e` GitHub Actions job.

## Reversibility

Removing the nav item in `src/app/public-nav.ts` and the route spread in `src/app/router.tsx` removes the route. `src/features/transparency` can be removed without editing programs, projects, or success stories UI.
