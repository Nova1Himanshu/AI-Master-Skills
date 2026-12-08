# Phase 008 — Stable Release and Practical Deployment

Phase 008 branches from `5092567` on `antigravity/phase-008-stable` and prepares a clean release candidate (`antigravity/phase-008-rc`) from `main` containing only independently reviewed stable capabilities. Experimental Phase 006/007 routing, retry-expansion, and lesson-promotion defaults remain disabled and excluded from `main`.

## 1. Phase 005 Portability Review

Independent review of `scripts/portability.mjs` (including `0a5ba8e` license-scope and rollback fixes) confirms:
- Resource-level license declarations override entry-level defaults when present and inherit `entry.upstream.licenses` otherwise.
- `install` stages atomically with `.lock` coordination, validates `PREVIEW_SHA256` and payload digests, and blocks non-passive types (`script`, `configuration`, `asset`, `workflow`, `project`, `dependency`), symlinks, and files over 2 MiB.
- `rollback` verifies directory and file inventory plus SHA-256 hashes before moving packs to `.rollback-*`, preserving user-added files or directories.

## 2. Antigravity Compatibility Profile & Passive vs. Native Boundary

Added the `antigravity` profile to [portability/profiles.json](../portability/profiles.json) based on the verified Antigravity customization specification (`agy-customizations`):
- **Passive portability:** Stages explicit references under `.agent-portability/antigravity/<pack-id>/resources/` with `SKILL.md` renamed to `skill-instructions.md` and zero host registration or code execution.
- **Verified native skill activation:** Host-managed via `.agents/skills/<id>/SKILL.md` using progressive disclosure of `name` and `description` (distinct from Gemini CLI's `.gemini/skills/<id>/SKILL.md`).
- **Host-managed setup:** `.agents/rules`, plugins, `hooks.json`, `mcp_config.json`, and `~/.gemini/config` remain host-managed and excluded from portable passive packs.

## 3. Hardened Output Verifier

Implemented [portability/verifier.mjs](../portability/verifier.mjs) to address all Phase 007 verifier findings:
- Rejects duplicate JSON object keys (including Unicode-escaped keys) via `hasDuplicateJsonKeys`.
- Separates strict protocol compliance (`strict.completed`, `strict.correct`) from diagnostic equivalence (`diagnostic.readable`, `diagnostic.exactContent`, `diagnostic.correct`).
- Preserves `finishReason`, `outputTokens`, `maxOutputTokens`, `truncated`, `retainedText`, and `retainedSha256` in `evidence`.
- Enforces a correctness floor and non-regression in `evaluateEfficiencyGate` before accepting `>=30%` token savings.

## 4. Executable Tool Runner Security Review

The prototype `portability/tool-runner.mjs` on `antigravity/phase-008-stable` was reviewed for path traversal, symlink attacks, dependency substitution, environment leakage, unauthorized network access, filesystem side effects, and permission bypasses. Because `execFileSync(process.execPath, ...)` inherits `process.env`, permits unrestricted host network/filesystem access, and does not pin transitive imports, **it is excluded from the `main` release candidate** until runtime/OS sandboxing is established.

## 5. Isolated Antigravity Demonstration & Verification

`tests/phase-008.test.mjs` verifies:
- `antigravity` profile preview, install, and rollback in an isolated scratch workspace.
- Discovery and application of the `manual`, `tested` catalog skill `automated-regression-verification` to an isolated boundary/negative-control test fixture, followed by clean rollback.
- All Phase 008 verifier and efficiency-gate invariants.

## 6. Release Candidate Scope

The release candidate (`antigravity/phase-008-rc`) from `main` includes only the stable, reviewed deliverables:
- Phase 005 passive portability (`scripts/portability.mjs`, `portability/contracts.mjs`, `portability/capability-interface.schema.json`, `docs/phase-005.md`, `tests/portability.test.mjs`, and the 3 `portable-*` reference entries in `skills/` bringing the catalog to 280 entries)
- `portability/profiles.json` (Antigravity profile)
- `portability/verifier.mjs` (hardened output verifier & efficiency gate)
- `docs/operating-guide.md` & `docs/phase-008.md`
- `tests/phase-008.test.mjs` & `package.json` test registration

## 7. Windows 8.3 Short-Path Lesson (PR #23 CI Fix)

- **Root cause:** On Windows runners where the account name exceeds 8 characters (e.g., `runneradmin`), `os.tmpdir()` returns an 8.3 short path (`C:\Users\RUNNER~1\AppData\Local\Temp`). `fs.realpathSync()` preserves 8.3 short names, whereas `fs.realpathSync.native()` (`GetFinalPathNameByHandleW`) expands them to long names (`runneradmin`), causing `real.toLowerCase() === resolved.toLowerCase()` in `scripts/portability.mjs` `safeDirectory()` to fail on legitimate paths.
- **Fix:** `safeDirectory()` now walks every ancestor directory via `fs.lstatSync` (`isDirectory() && !isSymbolicLink()`) to fail closed on symlinks and NTFS junctions, while validating `fs.realpathSync(resolved)` and drive-prefix parity on Windows so legitimate 8.3 short-path aliases succeed without weakening link or traversal protections.
