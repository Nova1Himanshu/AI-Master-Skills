# Universal Agent Operating Guide

This guide explains how any AI agent (Antigravity, Codex, Claude Code, Cursor, Gemini CLI, or a local LLM harness) can discover, select, use, and verify capabilities from the `AI-Master-Skills` catalog without loading unnecessary context or activating unreviewed code.

## 1. Discover (Metadata-First)

Always query the V2 index (`SKILL_INDEX.json`) before opening skill bodies:

```powershell
npm run --silent skill:discover -- <keywords> --limit 5
npm run --silent skill:discover -- --kind skill --compatibility Antigravity
npm run --silent portability -- discover --profile antigravity <keywords>
```

- Match only the top relevant entry. Do not inject full or unrelated catalog entries into prompts (Phase 006/007 showed irrelevant or full-body context reduces accuracy).
- Check `activation`:
  - `manual`: Eligible for direct use or `skill:sync`.
  - `reference`: Held for review in `catalog-activation.json`; read passively as reference only.
- Check `verification`: `tested`, `static`, or `unverified`.

## 2. Select & Inspect

Inspect the chosen entry's dependencies, compatibility, and license scope before loading files:

```powershell
npm run --silent skill:inspect -- <entry-name>
```

For portable delivery into a target workspace, preview a passive pack first (read-only, emits a `PREVIEW_SHA256` digest):

```powershell
npm run portability -- profiles
npm run portability -- install --profile antigravity --id <pack-id> --target <workspace> <entry-name>
npm run portability -- install --profile antigravity --id <pack-id> --target <workspace> <entry-name> --apply <PREVIEW_SHA256>
```

- Passive packs stage only `.md`, `.txt`, `.json`, and `LICENSE*` files under `<workspace>/.agent-portability/<profile>/<pack-id>/`.
- `SKILL.md` is staged as `skill-instructions.md`.
- Scripts, configurations, hooks, and assets are blocked from passive packs.
- To roll back cleanly: `npm run portability -- rollback --profile antigravity --id <pack-id> --target <workspace> --apply <PREVIEW_SHA256>`.

## 3. Use (Explicit & Permission-Controlled)

- **Passive instructions & knowledge:** Read only the returned entry point (`SKILL.md` or `skill-instructions.md`) and its declared `requires` files.
- **Executable tools (`script` / `example`):** Never auto-execute archived scripts, hooks, or host configurations. Use `runVerifiedTool` (`portability/tool-runner.mjs`), which requires:
  1. `verification.status === 'tested'`
  2. Explicit human/host confirmation (`grant.confirmed === true`)
  3. Valid `authorizeIntent` role/action/revision match (`portability/contracts.mjs`)
  4. Exact SHA-256 digest match against the reviewed file bytes (`grant.scriptSha256`)

## 4. Verify Outputs & Efficiency

Use `verifyOutput` and `evaluateEfficiencyGate` (`portability/verifier.mjs`) to evaluate model outputs:

- **Duplicate JSON keys:** Rejected at any nesting depth (`style: 'duplicate-keys'`).
- **Strict vs. diagnostic scoring:** Strict compliance requires bare JSON, exact keys/types, and non-truncated completion; diagnostic scoring separately tracks unwrapped/normalized content equivalence.
- **Truncation evidence:** Always preserve `finishReason`, `outputTokens`, `maxOutputTokens`, `truncated`, `retainedText`, and `retainedSha256`.
- **Efficiency gate:** Never accept token-efficiency improvements unless `candidate.strictCorrect >= minCorrectnessFloor` and `candidate.strictCorrect >= baseline.strictCorrect`.
