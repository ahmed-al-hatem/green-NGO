# Boundaries

Proposed owners. The directories are not created until a task asks for the feature.

| Question | Owner | Entry other code may use |
| --- | --- | --- |
| Does this URL exist? | `src/app/router.tsx` | The router file itself. It only spreads feature routes |
| What is true about a program, independent of HTML? | `src/features/programs/model/` | Types and pure functions, via `index.ts` if another feature needs them |
| What does the screen render? | `src/features/programs/ui/` | Not imported by other features. The route element points at the page |
| Where do sample rows live? | `src/features/programs/fixtures/` | Nowhere outside the programs adapter |
| How does the screen ask for data? | `src/features/programs/api/` | Hooks exported from `index.ts` if needed. The adapter function is the seam |
| Is this a button, a focus style, or `cn()`? | `src/shared/` | `@/shared/...` once the move happens. Until then, today's `@/components/ui` and `@/lib/utils` |

Current files, and where a future move would send them. Do not move them in a documentation task.

| Current file | Proposed home |
| --- | --- |
| `src/main.tsx` providers | `src/app` |
| `src/App.tsx` | A Home route under the first feature that owns the public pages, or `src/app` if it stays a shell |
| `src/components/ui/button.tsx` | `src/shared/ui/button.tsx` |
| `src/lib/utils.ts` | `src/shared/lib/utils.ts` |
| `src/lib/dictionary.ts` | A locale module. Feature strings live with the feature. Shared strings are only chrome that every feature uses |
| `src/providers/query-provider.tsx` | `src/app` |

## What does not belong in shared

- Program status labels, program types, or budget rules.
- A fixture array.
- A page heading for Home or Programs.
- An import of a feature, including a type-only import of a feature model. If two features need the same type, the task proposes a `shared` type in an ADR, or one feature owns it and the other uses the public `index.ts`.

## Adapter

```text
ui → hook → ProgramsApi
                 ├─ fixtureProgramsApi   (default until a contract exists)
                 └─ httpProgramsApi       (same methods, added later)
```

Both adapters implement the same TypeScript type. The UI never checks which one is installed. There is no OpenAPI file in this repo. Do not invent paths, status codes, or fields that [docs/MOCK-DATA.md](../../../../docs/MOCK-DATA.md) does not already describe. Adding a real endpoint waits for a contract.

Skillloop keeps mocks in MSW handlers registered from `src/mocks/handlers.ts`, and UI never imports `*.data.ts`. That isolation is the idea to keep. The mechanism (in-memory adapter versus a service worker) is unresolved. Do not add MSW unless an accepted ADR or the task chooses it.
