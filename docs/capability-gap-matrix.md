# Essential capability coverage matrix

The matrix compares reviewed instructions by purpose, status and activation boundary. It audits actual skill entry points and catalog resources, not catalog names alone. Counts at the current candidate revision: **284 catalog entries**: 261 skills, 19 knowledge references, 3 examples and 1 project.

## Core coverage

| Capability | Existing reviewed coverage | Assessment | Gap and disposition |
| --- | --- | --- | --- |
| Requirements and design | `brainstorming`, `writing-plans`, `task-planning`, `design-guide`, `prototype-fast` | Strong | Preserve existing skill workflows; add shorter README examples only. |
| Isolated implementation | `using-git-worktrees`, `executing-plans`, `subagent-driven-development`, `finishing-a-development-branch` | Strong | Native harness worktree behavior varies; document fallback and verification. |
| Debugging | `systematic-debugging`, `diagnosing-superpowers`, `diagnose-why-work-stopped`, `fix-failed-paperclip-run` | Strong | Good procedural coverage; many domain adapters remain static references. |
| Test-driven development | `test-driven-development`, `automated-regression-verification`, `property-based-testing`, `qa-acceptance` | Strong | Live environment coverage is smaller than instruction coverage. |
| Code review | `requesting-code-review`, `receiving-code-review`, `code-maturity-assessor`, `audit-context-building` | Strong | Security-review entry points need host-specific execution review. |
| Security | `semgrep`, `c-review`, `codeql`, `cloudflare-security-review`, `wycheproof`, `sarif-parsing`, ECC security references | Partial | Static and tool-specific references are strong; automated MCP/tool execution is intentionally outside passive setup. |
| Git and pull requests | `github-pr-workflow`, `commit-archaeologist`, `pr-gardening`, `finishing-a-development-branch` | Strong | `github-pr-workflow` is a passive/reference entry in the current catalog. |
| Documentation | `doc-maintenance`, `game-docs`, `research-and-write`, `release-changelog`, `writing-skills` | Strong | README and navigation gaps were addressed here. |
| Catalog discovery | `index-refresh`, `skill:discover`, `skill:inspect`, `SKILL_INDEX.json`, `discover.mjs` | Strong | Metadata-first behavior exists; README catalog bloat was moved out. |
| Passive portability | `npm run portability`, passive `md/txt/json/LICENSE` resources, profiles, digest and rollback checks | Strong | Preview/install/rollback were complete; verify/update are now first-class setup operations. |
| Native host activation | Codex sync, profile records for Claude/Cursor/Gemini/Antigravity | Partial | Native detection and activation need live host validation. `manual`/`reference` policy is respected. |
| Setup lifecycle UX | `portability` CLI, profile and pack preview | Partial | Unified `setup` alias and first-class verify/update operations close the local UX gap. |
| MCP and tool execution | ECC MCP references, `mcp-builder`, `prepare-mcp-integration` | Reference only | No live MCP provisioning or executable tool runner is enabled. |
| Hooks and memory | ECC hook/memory references plus existing Experience Engine consent controls | Reference/opt-in | Do not activate. Keep project consent, public publishing approval and replay controls explicit. |
| Operational learning promotion | Collective-learning and Experience Engine drafts with consent gates | Opt-in/held | No automatic promotion or public publication. |
| Local/private knowledge | 19 knowledge entries and many vendored references | Mixed | Static verification varies; live data, credentials and personal files remain out of scope. |

## Duplicate and partial review

- `brainstorming` and ECC planning/agent roles overlap; they are distinct workflows with different instruction depth and host assumptions.
- `systematic-debugging`, `diagnosing-superpowers` and `diagnose-why-work-stopped` cover adjacent stages: reproduction/root cause, broader diagnosis and stopped-run recovery.
- `github-pr-workflow`, `pr-gardening` and `release-announcement` form a release chain rather than exact duplicates.
- Game and framework directories are often engine-specific and should remain separate instead of merging into generic wrappers.
- ECC `skills`, `agent`, `memory`, `harness` and `technical knowledge` snapshots are inert knowledge references. Their descriptive catalog coverage does not prove runtime parity.

## Recommended core pack

Use existing reviewed `manual` skills as the default engineering core:

1. `brainstorming`
2. `writing-plans`
3. `using-git-worktrees`
4. `systematic-debugging`
5. `test-driven-development`
6. `subagent-driven-development`
7. `executing-plans`
8. `verification-before-completion`
9. `requesting-code-review`
10. `receiving-code-review`
11. `finishing-a-development-branch`

Practical passive-review additions:

- `github-pr-workflow`
- `code-maturity-assessor`
- `semgrep`
- `audit-context-building`

This pack should be installed explicitly, not auto-discovered into every prompt. The core avoids service credentials and executable hooks.

## Missing capabilities and import holds

No additional core import is required to cover the standard planning/debugging/testing/review workflow. The remaining high-value capabilities are runtime integrations, not missing instruction text.

| Missing live capability | Suitable reviewed source | License/pin | Dependencies | Disposition |
| --- | --- | --- | --- | --- |
| ECC hook and memory parity | [ECC](https://github.com/affaan-m/ECC) snapshot already vendored | MIT; `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` | Node.js >=18; Yarn 4.9.2 for full upstream setup; compatible host adapter | Held: passive reference only; hook/native-memory activation not approved |
| MCP provider runtime adapter | ECC MCP references plus existing `mcp-builder` / `prepare-mcp-integration` instructions | ECC MIT at the same pin for ECC resources; no additional runtime pin established | Sandboxed process runner, OS/network policy, MCP transport and credential model | Hold: no live adapter or tool runner was added |
| Native host setup parity | Each host's documented skill/profile interface already listed in `profiles.json` | No bundled upstream runtime; public host terms apply | Live host CLI/editor and account-specific permissions | Hold: host-specific smoke test required |
| Cross-user learning promotion | Existing Experience Engine / collective-learning implementation | Repository license applies; no external upstream needed | Explicit opt-in, privacy scrub, public approval | Hold: no promotion or publication enabled |

## ECC audit

The pinned ECC snapshot is `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, ECC 2.2.3, MIT. The repository retains six ECC knowledge entries:

- `ecc-skills-reference`
- `ecc-agent-orchestration`
- `ecc-harness-integrations`
- `ecc-harness-runtime`
- `ecc-memory-and-learning`
- `ecc-technical-knowledge`

They are vendored as inert text resources with licenses and exact source mappings. The audit did not activate hooks, memory, OpenCode execution, operational learning promotion or host runtime integration.
