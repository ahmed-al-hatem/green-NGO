# ADR-0005: Public success stories listing URL

- Status: Proposed
- Date: 2026-12-15
- Deciders: maintainers of this repository

## Context

P3B adds a public Arabic listing of illustrative success story previews on top of merged P3A (`/projects`). The listing must be reachable from the shared RTL shell navigation and by a direct URL visit or browser refresh. This slice is a listing only: no detail screen, no disabled placeholder links, no real people, no identifiable details, no real photos, no invented testimonials, and no unverified impact claims. The data path follows the programs and projects fixture adapters already in the repo: UI calls a hook, the hook calls an adapter, and only the adapter imports fixtures.

## Options

1. In-page section on `/` or `/programs`. No dedicated URL. Mixes story previews with unrelated journeys.
2. Dedicated route `/success-stories` as a listing only. Bookmarkable, independently testable, and isolated in `src/features/success-stories`.
3. `/success-stories/:storyId` in the same slice. Introduces a detail URL before story content governance or detail requirements exist.

## Decision

Use option 2: `/success-stories` under the public shell, with the Arabic nav label قصص النجاح. Cards are articles, not links, with no detail route and no placeholder controls. Empty, error, and loading states stay on `/success-stories`. The fixture adapter is `createSuccessStoriesApi`, selected in dev and QA with `VITE_SUCCESS_STORIES_SCENARIO`.

## Trade-offs

The listing URL becomes public once linked in navigation. A future detail route would be a separate decision. Visitors cannot open an individual story yet. The adapter repeats the scenario switch used by programs and projects rather than introducing a shared abstraction across unrelated features.

## Verification

Typecheck (`npm run build`), lint (`npm run lint`), and smoke (`npm run smoke`) validate the bundle. In the browser, `/success-stories` opens from the nav label قصص النجاح, survives reload and direct visit, preserves Arabic RTL with no horizontal overflow at 360px/390px/1280px, and renders empty and error states under `VITE_SUCCESS_STORIES_SCENARIO`. `e2e/success-stories-listing.spec.ts` and `e2e/ci/success-stories-{empty,error}.spec.ts` run in the Linux `programs-e2e` GitHub Actions job.

## Reversibility

Removing the nav item in `src/app/public-nav.ts` and the route spread in `src/app/router.tsx` removes the route. `src/features/success-stories` can be removed without editing programs or projects UI.
