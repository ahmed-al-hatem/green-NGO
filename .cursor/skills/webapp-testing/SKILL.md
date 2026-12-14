---
name: webapp-testing
description: "Browser QA for a local web app. Use when verifying a running interface, debugging UI behavior, capturing screenshots, checking the console, or reviewing keyboard and mobile or desktop layouts. In this TypeScript repository, follow references/repo-workflow.md and docs/TESTING.md. Prefer the repo test runner and TypeScript Playwright when those exist. Do not install Python or run upstream Python scripts."
license: Apache-2.0. See LICENSE.txt.
---

# Web application testing

> **Local changes.** This file is a derivative of Anthropic's `webapp-testing` skill from https://github.com/anthropics/skills at commit `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f` (upstream `SKILL.md` blob `4726215301db64a0cc4d41fc3219c61f37a30f4a`). The Python Playwright workflow was removed as the procedure for this repository. Upstream `scripts/with_server.py` and the Python examples were not vendored and must not be run. Full note: [NOTICE.md](NOTICE.md). Unmodified license: [LICENSE.txt](LICENSE.txt).

If this file and [docs/TESTING.md](../../../docs/TESTING.md) disagree, follow `docs/TESTING.md`.

## Upstream, for reference only

Anthropic's skill tests local apps with Python Playwright. It ships `scripts/with_server.py`, which starts one or more processes, waits until a TCP port accepts a connection, runs a command, and then stops the processes. Its examples discover elements, open a static HTML file, and print console messages. That workflow is the upstream reference. It is not the workflow for this repo. Do not install Python, Playwright's Python package, or those scripts in order to QA this project.

## This repository

Read [references/repo-workflow.md](references/repo-workflow.md) and follow it. Performance measurements use [references/performance-baseline.md](references/performance-baseline.md). Do not invent a performance score.

## Inputs

- The journey to walk, or the screen that changed.
- Whether the task allows starting the dev server or the preview server.
- Viewports: 360px, 390px, and 1280px when layout or RTL is in scope.

## Steps

1. Read `package.json` and confirm which scripts exist. Do not add Playwright, Vitest, or Python unless the task asks for that dependency.
2. Follow `references/repo-workflow.md` for the start command, the journey, console errors, screenshots, keyboard, and viewports.
3. If the programs routes do not exist yet, say so and limit the check to the screen that does.
4. For a performance comparison, follow `references/performance-baseline.md`. Record lab numbers separately from field data.

## Output

A short report:

- Commands run, and commands not run.
- Journeys walked, with the URL and viewport.
- Console errors, or a statement that the console was not captured.
- Screenshot paths, if any.
- What could not be verified.

Do not write that a test passed unless the command completed in this task.

## Acceptance

- The report names the git revision and the command.
- Locators in any new Playwright test use role, label, or text. The test does not use a fixed sleep.
- No Python tooling was installed for this skill.
- A missing route or a missing test runner is reported as not run, not as a pass.
