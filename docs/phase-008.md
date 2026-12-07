# Phase 008 — Stable Release and Practical Deployment

Phase 008 branches from `5092567` on `antigravity/phase-008-stable` and prepares a clean release candidate from `main` containing only independently reviewed stable capabilities. Experimental Phase 006/007 routing, retry-expansion, and lesson-promotion defaults remain disabled.

## 1. Phase 005 Portability Review

Independent review of `scripts/portability.mjs` (including `0a5ba8e` license-scope and rollback fixes) confirms:
- Resource-level license declarations override entry-level defaults when present and inherit `entry.upstream.licenses` otherwise.
- `install` stages atomically with `.lock` coordination, validates `PREVIEW_SHA256` and payload digests, and blocks non-passive types (`script`, `configuration`, `asset`, `workflow`, `project`, `dependency`), symlinks, and files over 2 MiB.
- `rollback` verifies directory and file inventory plus SHA-256 hashes before moving packs to `.rollback-*`, preserving user-added files or directories.

## 2. Antigravity Compatibility Profile

Added the `antigravity` profile to [portability/profiles.json](../portability/profiles.json) based on the verified Antigravity customization specification (`agy-customizations`):
- **Native skill path:** `.agents/skills/<id>/SKILL.md` (distinct from Gemini CLI's `.gemini/skills/<id>/SKILL.md`).
- **Native activation:** Progressive disclosure of skill `name` and `description`; full `SKILL.md` loaded on explicit model or user activation.
- **Host-managed setup:** `.agents/rules`, plugins, `hooks.json`, `mcp_config.json`, and `~/.gemini/config` remain host-managed and excluded from portable passive packs.

## 3. Hardened Output Verifier

Implemented [portability/verifier.mjs](../portability/verifier.mjs) to address all Phase 007 verifier findings:
- Rejects duplicate JSON object keys (including Unicode-escaped keys) via `hasDuplicateJsonKeys`.
- Separates strict protocol compliance (`strict.completed`, `strict.correct`) from diagnostic equivalence (`diagnostic.readable`, `diagnostic.exactContent`, `diagnostic.correct`).
- Preserves `finishReason`, `outputTokens`, `maxOutputTokens`, `truncated`, `retainedText`, and `retainedSha256` in `evidence`.
- Enforces a correctness floor and non-regression in `evaluateEfficiencyGate` before accepting `>=30%` token savings.

## 4. Permission-Controlled Tool Execution

Implemented [portability/tool-runner.mjs](../portability/tool-runner.mjs) (`runVerifiedTool`) building on [portability/contracts.mjs](../portability/contracts.mjs):
- Requires `grant.confirmed === true`, valid `authorizeIntent`, `verification.status === 'tested'`, `script`/`example` resource type, and exact `grant.scriptSha256` match.
- Archived scripts, hooks, and host configurations are never auto-activated.

## 5. Isolated Antigravity Demonstration & Verification

`tests/phase-008.test.mjs` verifies:
- `antigravity` profile preview, install, and rollback in an isolated scratch workspace.
- Discovery and application of the `manual`, `tested` catalog skill `automated-regression-verification` to an isolated boundary/negative-control test fixture, followed by clean rollback.
- All Phase 008 verifier, efficiency-gate, and permission-controlled tool-runner invariants.

## 6. Release Candidate Scope

The separate release candidate branched from `main` includes only the stable, reviewed deliverables:
- `portability/profiles.json` (Antigravity profile)
- `portability/verifier.mjs` (hardened output verifier & efficiency gate)
- `portability/tool-runner.mjs` (permission-controlled verified tool runner)
- `docs/operating-guide.md` & `docs/phase-008.md`
- `tests/phase-008.test.mjs` & `package.json` test registration

Phase 006/007 experimental benchmark runners, local model harnesses, and unpromoted intelligence mechanisms remain excluded from `main`.
