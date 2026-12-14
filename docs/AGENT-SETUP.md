# Agent setup

One canonical instruction file: [AGENTS.md](../AGENTS.md). Claude Code reads it because [CLAUDE.md](../CLAUDE.md) imports `@AGENTS.md`. Skills hold procedures an agent should load when the task matches. Docs hold the design, architecture, and test agreements a person reviews.

No plugins, hooks, or MCP servers were enabled for this setup. No remote install script was run.

## Rule, skill, or doc

| Need | Use |
| --- | --- |
| A constraint on every task (no deploy, no commit without approval, synthetic data) | [AGENTS.md](../AGENTS.md) |
| A procedure for one kind of task (review RTL, place a feature, QA a page, shape a layout) | A skill under `.cursor/skills/` |
| A decision a person must approve (palette, routes, adapters) | [DESIGN.md](../DESIGN.md), [ARCHITECTURE.md](ARCHITECTURE.md), or an ADR from [adr/0000-template.md](adr/0000-template.md) |
| shadcn composition details already in the repo | [rules.md](../rules.md) and `.agents/skills/shadcn/SKILL.md` |

Do not add `.cursor/rules/` or `.claude/rules/` for instructions that already live in `AGENTS.md`. Those directories are empty on purpose.

## Where skills live

The skill pack for this setup is a single copy in `.cursor/skills/`.

That path is the fallback in the setup task. `.agents/skills/` is already used by the shadcn skill, and this Cursor session did load that skill at startup (see discovery checks). Claude Code's documented project path is `.claude/skills/`, not `.agents/skills/` or `.cursor/skills/`. Putting the pack only in `.agents/skills/` would claim a shared home that Claude Code's docs do not confirm. Copies and symlinks were not created: copies drift, and symlinks are fragile on Windows.

The pre-existing shadcn skill stays where `skills-lock.json` records it.

## Discovery checks that were actually run

| Check | Result |
| --- | --- |
| This Cursor cloud session's skill list at startup | Included `/agent/repos/green-NGO/.agents/skills/shadcn/SKILL.md`. That confirms this client discovered the existing `.agents/skills/` tree. It does not confirm the new pack, which was added later in the same session |
| Cursor Agents Window skill directories, [cursor.com/docs/context/skills](https://cursor.com/docs/context/skills), page fetched 14 Dec 2026 (it says last updated 23 Nov 2026) | Project paths listed: `.agents/skills/` and `.cursor/skills/`. The same page says Cursor also loads `.claude/skills/` and `.codex/skills/` for compatibility. Auto-load of the new `.cursor/skills/` files was not tested, because they did not exist at session start and this session was not restarted |
| Claude Code skills docs, [code.claude.com/docs/en/skills](https://code.claude.com/docs/en/skills), fetched 14 Dec 2026 | Project skills load from `.claude/skills/<name>/SKILL.md`. The page does not list `.cursor/skills/` or `.agents/skills/` |
| Claude Code memory docs, [code.claude.com/docs/en/memory](https://code.claude.com/docs/en/memory), fetched 14 Dec 2026 | A `CLAUDE.md` that imports `AGENTS.md` loads both. If both exist and there is no import, Claude Code reads `CLAUDE.md` and not `AGENTS.md` |
| Claude Code binary in this environment | Not installed. No `/` skill menu was opened. Auto-load was not tested |

Until a restarted Cursor session shows the new skills, or a Claude Code session loads them, treat auto-load as unverified. Invoke a skill by telling the agent to read its `SKILL.md`.

Claude Code, explicit invocation:

```text
Read .cursor/skills/green-ngo-rtl-a11y/SKILL.md and follow it.
```

Cursor, after a restart, may also offer the skill by name if `.cursor/skills/` discovery behaves as the docs describe. That restart was not done here. The same explicit sentence works.

To give Claude Code its documented directory later, a person can ask for a reviewed copy under `.claude/skills/`. This setup did not add one.

## Skills

### frontend-design

- Path: `.cursor/skills/frontend-design/SKILL.md`
- Trigger: new UI, layout, typography, or visual polish. Project colors and type still come from [DESIGN.md](../DESIGN.md).
- Example: "Read `.cursor/skills/frontend-design/SKILL.md`. Propose a Home layout that follows DESIGN.md."
- Source: [anthropics/skills `skills/frontend-design`](https://github.com/anthropics/skills/tree/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design)
- Pin: commit `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f` (3 Sep 2026, "Update frontend-design skill to avoid generic design defaults"). Blob SHAs match that commit: `SKILL.md` `a5333457c414d20d625f307df945842c0952ecc3`, `LICENSE.txt` `f433b1a53f5b830a205fd2df78e2b34974656c7b`.
- License: Apache-2.0, full text in `LICENSE.txt`. The skill folder upstream has no NOTICE file. The upstream repo root has `THIRD_PARTY_NOTICES.md`. These two files do not depend on it, and it was not copied.
- Local changes: none. Green NGO choices were kept out of this skill.
- Scripts: the upstream skill has none.

### webapp-testing

- Path: `.cursor/skills/webapp-testing/SKILL.md`
- Trigger: browser QA of the local app, screenshots, console errors, keyboard, mobile and desktop.
- Example: "Read `.cursor/skills/webapp-testing/SKILL.md` and check Home at 390px. Do not install Python."
- Source: [anthropics/skills `skills/webapp-testing`](https://github.com/anthropics/skills/tree/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/webapp-testing)
- Pin: same commit `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`. At that commit, upstream `SKILL.md` blob is `4726215301db64a0cc4d41fc3219c61f37a30f4a`. The file's last content commit on that path is `ef740771ac901e03fbca3ce4e1c453a96010f30a` (1 Dec 2025). `LICENSE.txt` blob `4f881c52d1f72f4cfb720e339e2d35c3058d01a9` matches the pin and is copied unmodified.
- License: Apache-2.0. `SKILL.md` is a derivative. The notice is at the top of that file and in `NOTICE.md`.
- Local changes: the Python Playwright instructions are not the procedure for this repo. Upstream `scripts/with_server.py` was read (a Python process launcher that waits on a TCP port, then runs a command). Upstream examples `console_logging.py`, `element_discovery.py`, and `static_html_automation.py` were listed and not copied. They were not executed. Repo workflow: `references/repo-workflow.md`. Performance procedure: `references/performance-baseline.md`.
- Activation: unverified, same as the pack. Do not claim the skill auto-loaded.

### green-ngo-rtl-a11y

- Path: `.cursor/skills/green-ngo-rtl-a11y/SKILL.md`
- Trigger: Arabic copy, forms, mixed-direction text, navigation, or layout. Also a review at 360px, 390px, and desktop.
- Example: "Read `.cursor/skills/green-ngo-rtl-a11y/SKILL.md` and review the programs list."
- Source: original to this repo. No upstream license.
- Checklist: `references/checklist.md`. Report shape: `references/report.md`.
- Target: WCAG 2.2 AA as a review goal. The skill does not certify compliance.
- Activation: unverified.

### green-ngo-feature-architecture

- Path: `.cursor/skills/green-ngo-feature-architecture/SKILL.md`
- Trigger: a new route or feature, a module move, or a data-contract change.
- Example: "Read `.cursor/skills/green-ngo-feature-architecture/SKILL.md` before adding `/programs`."
- Source: original. Patterns consulted, not copied, from skillloop-frontend's feature layout and from [ARCHITECTURE.md](ARCHITECTURE.md).
- References: `references/boundaries.md`, `references/tests-and-adrs.md`.
- Activation: unverified. The skill does not move code by itself.

### shadcn (already in the repo)

- Path: `.agents/skills/shadcn/SKILL.md`
- Trigger: adding or composing shadcn components. `skills-lock.json` records source `shadcn/ui`.
- This setup did not change that skill. This Cursor session discovered it at startup. Claude Code discovery of `.agents/skills/` was not tested and is not in the Claude Code skills page fetched above. To use it from Claude Code, ask the agent to read that `SKILL.md`.

## What was not set up

- No `.claude/skills/` copy and no symlink.
- No global install under the home directory.
- No Python toolchain for the upstream webapp-testing scripts.
- No MCP, hooks, or plugins.
- No edit to `package.json`, the lockfile, or CI.
