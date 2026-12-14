# Boundaries

Owners. Home, app shell, and shared exist. Create `src/features/programs` only when a P2 task asks for it.

| Question | Owner | Entry other code may use |
| --- | --- | --- |
| Does this URL exist? | `src/app/router.tsx` | The router file itself. It only spreads feature routes |
| What is true about a program, independent of HTML? | `src/features/programs/model/` | Types and pure functions, via `index.ts` if another feature needs them |
| What does the screen render? | `src/features/programs/ui/` | Not imported by other features. The route element points at the page |
| Where do sample rows live? | `src/features/programs/fixtures/` | Nowhere outside the programs adapter |
| How does the screen ask for data? | `src/features/programs/api/` | Hooks exported from `index.ts` if needed. The adapter function is the seam |
| Is this a button, a focus style, or `cn()`? | `src/shared/` | `@/shared/...` once the move happens. Until then, today's `@/components/ui` and `@/lib/utils` |

Current files after P1:

| File | Home |
| --- | --- |
| Providers | `src/main.tsx` mounts DirectionProvider, QueryProvider, RouterProvider |
| Query client | `src/app/query-provider.tsx` |
| Public shell | `src/app/shell.tsx` |
| Home heading | `src/features/home/ui/home-page.tsx` |
| `src/shared/ui/button.tsx` | Shared Button |
| `src/shared/lib/utils.ts` | `cn()` |
| `src/shared/lib/dictionary.ts` | Chrome and the P0 Home title. No program rules |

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
