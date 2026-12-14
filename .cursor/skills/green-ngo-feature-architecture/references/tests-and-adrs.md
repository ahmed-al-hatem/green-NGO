# Tests and ADRs

`docs/TESTING.md` lists commands that exist today. There is no test script yet. Do not claim a test passed unless this task ran it.

## Which test to write

| Change | Test |
| --- | --- |
| A pure rule (id format, empty versus error, date omitted when null) | Unit test beside the model, once a runner exists. Until then, write the case in the task summary and say the runner is absent |
| The adapter's ready, empty, error, and loading results | Integration test that calls the adapter or the hook with a scenario. No browser |
| Home → Programs → details, keyboard order, or a 360px layout | Browser test, after the route exists and after the task has added Playwright on purpose |
| A color token or a sentence in DESIGN.md | No automated test required. The visual checks in DESIGN.md are for a later UI task |

A browser test uses `getByRole` and the Arabic name of the control. It does not import a fixture module into the page. It does not sleep for a fixed time.

Do not add a Playwright config in a task that is only moving a pure function.

## When to write an ADR

Draft `docs/adr/NNNN-title.md` from `docs/adr/0000-template.md` with status Proposed when the change:

- Adds a public URL a person could bookmark (`/programs/:programId` versus a modal).
- Chooses the fixture mechanism (in-memory adapter versus MSW).
- Puts a type in `shared` that more than one feature will import.
- Changes the meaning of a field that fixtures and a future API must both return.

Skip an ADR when:

- The edit stays inside one feature and uses the entry points already documented.
- The task is a copy change that DESIGN.md already specifies.
- The task is P0 stabilization of the current shell and does not add routes.

Do not set status to Accepted. The user accepts an ADR in a later review.
