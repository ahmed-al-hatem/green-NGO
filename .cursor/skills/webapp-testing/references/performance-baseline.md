# Performance baseline

Record measurements. Do not invent a score, a budget, or a before/after delta. Lab results are not field data. This repository has no Real User Monitoring setup and no Chrome UX Report entry. If those are still absent, write "field data: none".

`docs/TESTING.md` carries the same procedure. If the numbers disagree with a future edit of that doc, follow the doc and update this file in the same change.

## Conditions that must match across a comparison

- Build with `npm run build`, then serve with `npm run preview`. Do not measure `npm run dev`.
- Same machine, same browser, same viewport.
- Desktop lab pass: 1280×720, throttling named in the report (or "no throttling" if none).
- Mobile lab pass: 390×844, CPU and network throttling named in the report.
- Cold load: new browser context, cache disabled, three runs, median plus the three raw values.
- Warm load: one extra navigation in the same context, labeled warm, excluded from the cold median.
- Routes: `/`, `/programs`, and one program details URL. If a route does not exist, skip it and say so. Do not substitute a different page and call it that route.

## What to record

| Item | Notes |
| --- | --- |
| Git revision | Full commit, or "uncommitted" plus `git status --short` |
| Command | The preview URL |
| LCP, CLS, INP | Lab only. Name the tool (performance panel or Lighthouse) |
| HTML response time | Lab, from the network panel |
| Console errors | Count and text |
| Field LCP / INP / CLS | Only from RUM or CrUX. Otherwise "none" |

A Lighthouse performance number, if the tool prints one, is quoted as that run's lab score. It is not the site's score.

## Before and after

A comparison lists both revisions, both medians, and the conditions above. One side missing means there is no comparison yet. Do not estimate the missing side.
