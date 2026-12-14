# ADR-0001: Public router and Home URL

- Status: Proposed
- Date: 2026-12-14
- Deciders: maintainers of this repository

Status is Proposed until those people accept it. Do not mark a decision Accepted in the same change that drafts it.

## Context

P1 needs a real client router so later public pages can sit in one shell. The P0 app mounted a single heading with no URL map. [docs/ARCHITECTURE.md](../ARCHITECTURE.md) already sketched `src/app/router.tsx` composing feature routes. The public Arabic name is still unresolved. Program details as a path versus a modal is still unresolved, and programs are out of P1.

## Options

1. No router. Keep rendering Home inside `App`. Cheap now, and every later page has to introduce routing at once.
2. React Router data mode (`react-router`, `createBrowserRouter`, `RouterProvider`). Current React 19-compatible library. One import and one spread per feature in `src/app/router.tsx`. Costs a dependency.
3. React Router declarative mode (`BrowserRouter` + `<Routes>`). Same library family, more nesting in the shell, less aligned with the architecture sketch.
4. Another library (TanStack Router, or a framework router). Extra stack beside Vite, not required for a heading-only public shell.

## Decision

Use `react-router` in data mode: `createBrowserRouter` in `src/app/router.tsx` and `RouterProvider` from `react-router/dom` in `src/main.tsx`. The only public URL in this change is `/`, owned by the Home feature. Program details stay undecided and unimplemented. `/programs` is not added.

## Trade-offs

Bookmarkable Home is in place. Switching libraries later rewrites `src/app/router.tsx` and each feature `routes.tsx`. Choosing `/programs/:programId` later still needs its own ADR; this one does not settle that.

## Verification

`src/app/router.tsx` spreads `homeRoutes` from `@/features/home`. `npm run build` typechecks the router. A reviewer can open `/` after `npm run preview` and see the Home heading. This ADR does not record a passed check.

## Reversibility

Removing the router means putting a single page back in `src/main.tsx` and dropping the `react-router` dependency. `/` as Home is the usual public URL; reversing it would break bookmarks once anything else is linked.
