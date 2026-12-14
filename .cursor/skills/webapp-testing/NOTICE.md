# Notice

This directory contains a derivative of Anthropic's `webapp-testing` skill.

- Upstream: https://github.com/anthropics/skills
- Path: `skills/webapp-testing`
- Pinned commit: `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`
- Upstream `SKILL.md` blob at that commit: `4726215301db64a0cc4d41fc3219c61f37a30f4a`
- License: Apache License 2.0. The unmodified license text is `LICENSE.txt`.

`SKILL.md` was changed for the green-ngo repository:

- The procedure no longer tells the agent to write Python Playwright scripts or to run `scripts/with_server.py`.
- `scripts/with_server.py` and `examples/console_logging.py`, `examples/element_discovery.py`, and `examples/static_html_automation.py` were inspected at the pinned commit and were not copied. They were not executed.
- `references/repo-workflow.md` and `references/performance-baseline.md` were added. They describe the TypeScript repository's own commands and a performance-baseline procedure.

`LICENSE.txt` is unmodified from the pinned commit (blob `4f881c52d1f72f4cfb720e339e2d35c3058d01a9`).
