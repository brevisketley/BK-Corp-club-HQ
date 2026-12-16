# BK Corp Club AI Coding Sources and QA Protocol

This document supplements, and does not supersede, existing `AGENTS.md`, `AGENT_RULES.md`, project state, task queues, security, owner approval, and deployment requirements.

## Verified upstream sources (reviewed 2026-12-16)

1. **Garry Tan — gstack**: https://github.com/garrytan/gstack . Read its `README.md`, `SKILL.md` and host-specific setup instructions before use. Apply its planning, diff review, browser QA and evidence-based shipping *patterns*; install the executable integration only in the supported agent runtime, and never run unreviewed setup scripts in production. Do not assume a GitHub policy file makes gstack commands available.
2. **Matt Pocock — skills**: https://github.com/mattpocock/skills . Use modular engineering skills, tests, code simplification and repository-specific onboarding where applicable. Select relevant skills, avoid duplicating or overriding installed skill bundles, and pin versions when reproducibility is required.
3. **Lauren Tan — Cursor / plugins / pstack**: the screenshot is insufficient to authenticate a single canonical repository or installable package; multiple unrelated `pstack` repositories exist. Resolve the author's exact verified upstream repository before installation. Do not install a namesake or guessed fork.
4. **Andrej Karpathy — llm-wiki.md**: appears to refer to a GitHub Gist, not an executable skill. Candidate reference: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f . Verify the author's Gist and content before adopting it. Treat the wiki approach as a curated project-knowledge pattern, never executable third-party code.

## Mandatory coding flow

1. **Inspect** `AGENTS.md`, agent rules, project state, task queue, handoffs, architecture, code, and tests. Document desired behaviour and acceptance criteria; keep changes in scope.
2. **Plan** with focused engineering review, identifying regressions, auth/tenant/data/payment risks, API contracts, mobile UX, and rollback.
3. **Implement** with the smallest maintainable change; preserve BK branding, login, pricing, licensing, security, existing integrations and owner approval gates.
4. **Review** the diff with a gstack-style blocking-bug checklist, threat model where relevant, and Matt Pocock-style incremental tests. Never label a tool as 'executed' if only its principles were applied.
5. **Verify** locally by actual applicable lint, typecheck, unit/integration tests and production build; verify responsive UI and customer flows in a browser when access is available. Record commands and their exact outcomes. Require staging checks and explicit gates before production changes.
6. **Ship safely** via a feature branch/PR with risk assessment, file changes, test evidence, deployment/rollback plan, outstanding blockers and owner approval. Do not auto-merge or auto-deploy based solely on this protocol.
7. **Preserve knowledge** in current repository state/handoff/change logs: facts, decisions, fixes, architecture, reproducible evidence. Avoid collecting secrets or personal data. Link authoritative sources instead of treating an LLM wiki as truth.

## Integration matrix

- **Current repositories:** add a compact pointer to this playbook from the existing project-level agent instructions where appropriate; preserve the stronger repository-specific mandates.
- **Existing ChatGPT Skills:** installed skills are not modified by committing files to GitHub. Changes to the ChatGPT skill library require a separate verified skill update/install operation.
- **Third-party installers:** do not silently run arbitrary `curl | bash`, plugin installs, dependency updates, or destructive setup. Audit the original source, licensing, package scripts and privileges first.

## Success criteria

A source is **verified** when its actual author, canonical URL and contents are checked; **available** when runtime installation is confirmed; **adopted** when the repository instructions cite it; and **operational** only when the coding agent executes and records its checks. These stages must not be conflated.
