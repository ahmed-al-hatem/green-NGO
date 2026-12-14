# ADR-0003: Program details as a dedicated URL

- Status: Proposed
- Date: 2026-12-14
- Deciders: maintainers of this repository

## Context

P2 implements the public journey Home → Programs → Program Details. The legacy [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) opens details in a modal on `/programs` without a `/programs/:id` route. This rebuild needs deep links, refresh-safe detail views, and browser tests that open a stable URL.

## Options

1. Modal on `/programs` only, like the reference portal. No dedicated path; share URLs cannot target one program.
2. Dedicated route `/programs/:programId` with a full page. Bookmarkable, testable, and translatable as its own screen.
3. Query string on `/programs` (for example `?id=`). One route file, but weaker semantics and easier to mishandle in analytics and translations.

## Decision

Use option 2: `/programs/:programId` as a child route under the public shell. Unknown ids render an Arabic “not found” state with a link back to `/programs`. List cards link to this path.

## Trade-offs

Extra route and loader logic versus a modal. The URL shape is public API once linked from outside; changing it later needs a redirect ADR.

## Verification

`npm run build` typechecks `src/features/programs/routes.tsx`. After `npm run preview`, opening `/programs/prog_agri_aleppo` shows the detail page; reload keeps the same program. `/programs/unknown-id` shows the unknown state. Recorded in P2 QA artifacts under `docs/qa/p2-programs/`.

## Reversibility

A modal could replace the detail page while keeping list URLs, but existing bookmarks to `/programs/:programId` would break unless redirects are added.