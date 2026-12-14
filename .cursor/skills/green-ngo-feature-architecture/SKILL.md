---
name: green-ngo-feature-architecture
description: "Place a new route, feature module, or data contract in the proposed app, features, and shared layout. Use when adding a route or feature, moving a module, or changing what a fixture or API returns. Keeps shared business-agnostic and keeps fixtures behind a replaceable adapter. Does not move code unless the task asks for the move."
---

# Green NGO feature architecture

Read [docs/ARCHITECTURE.md](../../../docs/ARCHITECTURE.md) before changing structure. This skill applies that document. It does not authorize a migration during a task that only asked for a small fix.

The `app / features / shared` tree is current. `src/app/router.tsx` composes routes. Home lives in `src/features/home`. Shared primitives live in `src/shared/`. Do not add `src/features/programs` unless the task is P2. Depend on the entry points a feature documents. Do not invent a second pattern beside this layout.

## Inputs

- The route, module, or contract being added or changed.
- Whether the task allows new directories. A docs-only or stabilization task does not.
- The feature's public entry, if it already has an `index.ts`.

## Steps

1. Name the owner using [references/boundaries.md](references/boundaries.md): routing, domain logic, UI, or fixtures.
2. Put organization-specific rules in the feature. Put `shared` only what another feature could use without knowing what a program is.
3. Keep fixture modules out of UI imports. UI calls a hook. The hook calls an adapter. The adapter is the only file that imports fixtures. A later HTTP adapter must be able to replace it without edits to the components.
4. Export another feature's code only through its `index.ts`. Do not export `fixtures/` from that file.
5. Add the route by spreading the feature's route export from the app router, one import per feature. Do not put page logic in the router.
6. Choose tests with [references/tests-and-adrs.md](references/tests-and-adrs.md). Add the smallest test that locks the behavior. Do not add a browser suite for a screen that has no route yet.
7. If the change is hard to reverse (a public URL, the adapter style, a shared primitive's API), draft an ADR from `docs/adr/0000-template.md` with status Proposed. Do not mark it Accepted.

## Output

A short note in the task summary:

- Files added or moved, and the owner of each.
- The feature entry point other code may import.
- What stayed in `shared`, and why it has no program rules.
- Tests added, and whether they were run.
- An ADR path, or "no ADR" with the reason.

## Acceptance

- No UI file imports a fixture module.
- `shared` does not import `features`.
- Cross-feature imports go through `index.ts`.
- The app router contains composition only.
- Code was not moved in a task that did not ask for a move.
- A new public URL or adapter choice has a Proposed ADR, or the summary explains why it is still a local detail.
