# ADR-0002: GitHub Actions CI

- Status: Proposed
- Date: 2026-12-14
- Deciders: maintainers of this repository

Status is Proposed until those people accept it. Do not mark a decision Accepted in the same change that drafts it.

## Context

P0 left lint and build as local npm scripts with no workflow. [docs/TESTING.md](../TESTING.md) pointed at skillloop-frontend’s CI shape (lint, typecheck, format, build, test) and warned not to copy checks this repo cannot run. There is still no Prettier script, no unit runner, and no Playwright.

## Options

1. No CI. Reviewers run `npm run lint` and `npm run build` locally. Drift is easy.
2. GitHub Actions on pull requests (and pushes to `main`), using `actions/setup-node` with `node-version-file: .nvmrc`, `npm ci`, then the scripts that exist.
3. Another CI host. Extra account and credentials for a GitHub-hosted repo.

## Decision

Add `.github/workflows/ci.yml` on `pull_request` and `push` to `main`. The job runs `npm ci`, `npm run lint`, `npm run build` (`tsc -b && vite build`), then `npm run smoke`. Smoke is a Node script that asserts production `dist/index.html` has `lang="ar"` and `dir="rtl"` and that built JS and CSS exist. Do not add format, unit, or Playwright steps until those scripts exist.

## Trade-offs

PRs get Node `22.24.0` from `.nvmrc`, then lint, production build, and a cheap RTL/asset smoke. A README badge is not added until a pull request has actually run the workflow. Playwright and a programs journey remain later work.

## Verification

The workflow file pins Node through `.nvmrc`. A reviewer confirms the listed `run:` steps match `package.json`. Mark the workflow passed only after a GitHub run exists.

## Reversibility

Delete `.github/workflows/ci.yml` and the `smoke` script. Local `npm run lint` and `npm run build` stay. No production URL depends on this workflow.
