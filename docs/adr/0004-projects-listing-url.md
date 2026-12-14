# ADR-0004: Public projects listing URL

- Status: Proposed
- Date: 2026-12-15
- Deciders: maintainers of this repository

## Context

P3A adds a public Arabic list of projects. A program is a continuing area of work (`/programs`). A project is a specific initiative. The listing must be reachable from the shell navigation and by a direct visit or refresh. This slice does not include a detail screen. The data path follows the programs fixture adapter already in the repo: UI calls a hook, the hook calls an adapter, and only the adapter imports fixtures.

## Options

1. Modal or in-page section on `/programs`. No new URL. Projects stay mixed with programs.
2. Dedicated route `/projects` as a list only. Bookmarkable, testable, and distinct from `/programs` and `/programs/:programId`.
3. `/projects/:projectId` in the same slice. Deep links for one initiative, before a detail screen is specified.

## Decision

Use option 2: `/projects` under the public shell, with the Arabic nav label المشاريع. Cards are articles, not links. Empty and error states stay on this URL. The fixture adapter is `createProjectsApi`, selected in dev and QA with `VITE_PROJECTS_SCENARIO`. No MSW handler and no detail route in this slice.

## Trade-offs

The list URL becomes public once it is linked. A later detail URL would be a new decision. Visitors cannot share one project yet. The adapter duplicates the programs scenario switch instead of introducing a second mechanism.

## Verification

`npx tsc -b --pretty false` typechecks `src/features/projects`. After `npm run dev` or `npm run preview`, `/projects` renders the sample list, a reload keeps it, and the nav item المشاريع opens it. `e2e/projects-listing.spec.ts` covers that path. Empty and error specs under `e2e/ci/` run in the Linux `programs-e2e` job. Do not record those browser commands as passed from a Windows run that did not execute them.

## Reversibility

Removing the nav item and the route spread drops the screen. Bookmarks to `/projects` would 404 in the shell outlet unless a redirect is added. The projects feature directory can be deleted without editing programs UI.
