# Mock data

Fixtures are synthetic. They exist so the public journey can render before a real service exists. They are not production data and they are not a claim about a real program.

No real beneficiary names, stories, national ids, phone numbers, addresses of households, donor names, bank details, staff personal data, or credentials. No impact percentages, income-before/after figures, or "lives reached" counts. The reference portal's `SuccessStory` type includes those fields. Do not copy rows from it.

The UI does not import a fixture module. A feature's `api/` adapter returns the fixture. Tests and the local app use that adapter. A later HTTP adapter replaces it without edits to components. See [ARCHITECTURE.md](ARCHITECTURE.md).

P2 adds `src/features/programs/fixtures/programs.ts` (adapter-only). P3A adds `src/features/projects/fixtures/projects.ts` the same way. P3B adds `src/features/success-stories/fixtures/success-stories.ts` the same way. A project is a bounded initiative, and a success story preview is a clearly labeled illustrative sample with no real people, identifiable details, photos, testimonials, or unverified impact claims. P3C transparency has no fixture and no fetching layer: the public page is a static empty state until owner-approved documents exist. Do not add sample reports.

## Ownership

| Piece | Where it will live | Who may import it |
| --- | --- | --- |
| Fixture rows | `src/features/programs/fixtures/programs.ts` | The fixture adapter only |
| Adapter | `src/features/programs/api/programs-api.ts` | Feature hooks |
| Hook | `src/features/programs/api/use-programs.ts` | Feature UI |
| Public type | `src/features/programs/model/program.ts` | UI and the adapter |

`index.ts` does not export `fixtures/`. `shared/` does not import them.

Projects follow the same rule with `src/features/projects/fixtures/projects.ts`, `api/projects-api.ts`, `api/use-projects.ts`, and `model/project.ts`. `VITE_PROJECTS_SCENARIO` is independent of `VITE_PROGRAMS_SCENARIO`. The projects adapter exposes `getProjects` only.

Success stories follow the same rule with `src/features/success-stories/fixtures/success-stories.ts`, `api/success-stories-api.ts`, `api/use-success-stories.ts`, and `model/success-story.ts`. `VITE_SUCCESS_STORIES_SCENARIO` is independent of programs and projects scenarios. The adapter exposes `getSuccessStories` only.

## Shape

Ids are stable strings so a test can open `/programs/prog_agri_aleppo` and get the same row every run. Reset means constructing a new adapter. Fixtures have no module-level mutation. A test that needs a different case passes a scenario into the adapter. It does not edit the shared array.

```md
Program
  id: "prog_agri_aleppo"          # stable, prefixed, not a database sequence
  name: "التدريب الزراعي في حلب"   # synthetic place and title
  summary: "جلسات تعريف بالممارسات الزراعية."
  description: "وصف قصير لبرنامج غير حقيقي."
  type: "agricultural_development"
  location: "حلب"
  status: "active"                # active | planned | completed
  startDate: "2026-03-01"         # ISO date, or null
  endDate: "2026-08-31"
  ageMin: 18
  ageMax: 35
```

`type` values may match the labels in [DESIGN.md](../DESIGN.md). Status words on screen come from the dictionary, not from raw keys.

A list response:

```md
ProgramList
  items: Program[]
  scenario: "ready"               # ready | loading | empty | error | slow
```

The adapter waits only when `scenario` is `slow`, and the delay is a named constant in the adapter (proposed: 1500ms), not a sleep inside a component. Browser tests do not use that delay. They wait on a locator.

## Cases the adapter must be able to return

| Scenario | Result | What the screen does |
| --- | --- | --- |
| `ready` | Two or three synthetic programs, including one with an Arabic name and a Latin token inside `bdi` if the UI supports it | List and a details page for each id |
| `empty` | `items: []` | "لا توجد برامج للعرض." |
| `error` | A typed failure, no partial list | "تعذّر تحميل البرامج." and "إعادة المحاولة" |
| `loading` | A promise that has not settled, for tests that render the hook mid-flight | "جارٍ التحميل" |
| `slow` | Same as `ready`, after the named delay | Local manual check only |

Arabic edge rows, still fictional:

- A name that mixes Arabic with an isolated Latin term, for example a sentence containing `WASH`.
- A location of one word and a description long enough to wrap at 360px.
- A program with `startDate: null` so the details page omits the date instead of printing "null".
- An id that is only ASCII, so the URL stays LTR inside an Arabic page: `prog_wash_homs`.

Do not add a row that looks like a real organization's confidential caseload, even with the name removed.

## Separation from a real service

- Fixtures ship in the repo as source, with no secrets.
- The HTTP adapter, when it exists, reads its base URL from an environment variable documented in an example env file. It does not fall back to a fixture when the request fails. A failure is the error state.
- Production builds do not embed a switch that turns fixtures on by a query string, unless an ADR proposes that and the user accepts it.
- Logs from the fixture adapter do not print anything that would be sensitive in the real payload. The synthetic shape should not need redaction. If a field would need redaction in production, it does not belong in the fixture.

## Reset

Proposed behavior: `createProgramsApi({ scenario, rows })` returns a new object. The default export of the fixture module is a frozen array. Tests pass their own copy. There is no `localStorage` flag in this proposal. Skillloop's `?__mock=` switch is a reference pattern, not a decision for this repo.
