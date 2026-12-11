# Universal Agent Operating Guide

This guide explains how any AI agent (Antigravity, Codex, Claude Code, Cursor, Gemini CLI, or a local LLM harness) can discover, select, use, and verify capabilities from the `AI-Master-Skills` catalog without loading unnecessary context or activating unreviewed code.

Before substantial work, follow the AIES v2.0 bootstrap in [AGENTS.md](../AGENTS.md): discover and read [`AIES.md`](../AIES.md) (repository root), the single canonical source of the AIES v2.0 master instruction governing reasoning, capability selection, planning, execution, verification, and delivery. Then understand the actual objective and acceptance criteria, select the smallest sufficient thinking frameworks, and inspect relevant capabilities.

## 1. Discover (Metadata-First)

Always query the V2 index (`SKILL_INDEX.json`) before opening skill bodies:

```powershell
npm run --silent skill:discover -- <keywords> --limit 5
npm run --silent skill:discover -- --kind skill --compatibility Antigravity
npm run --silent portability -- discover --profile antigravity <keywords>
```

- Match only the top relevant entry. Do not inject full or unrelated catalog entries into prompts (Phase 006/007 showed irrelevant or full-body context reduces accuracy).
- Check `activation`:
  - `manual`: Eligible for verified native skill activation or `skill:sync` after review.
  - `reference`: Held for review in `catalog-activation.json`; read passively as reference only.
- Check `verification`: `tested`, `static`, or `unverified`.

## 2. Passive Portability vs. Verified Native Skill Activation

`AI-Master-Skills` separates **passive portability** from **verified native skill activation**:

- **Passive portability (`npm run portability`)**: Stages only passive `.md`, `.txt`, `.json`, and `LICENSE*` files under `<workspace>/.agent-portability/<profile>/<pack-id>/` (`SKILL.md` is renamed to `skill-instructions.md`). Scripts, configurations, hooks, and assets are blocked, and no host registration occurs.

```powershell
npm run portability -- profiles
npm run portability -- install --profile antigravity --id <pack-id> --target <workspace> <entry-name>
npm run portability -- install --profile antigravity --id <pack-id> --target <workspace> <entry-name> --apply <PREVIEW_SHA256>
npm run portability -- rollback --profile antigravity --id <pack-id> --target <workspace> --apply <PREVIEW_SHA256>
```

- **Verified native skill activation**: Controlled by the host platform (e.g., Antigravity `.agents/skills/<id>/SKILL.md` progressive disclosure, Codex `npm run skill:sync` into `~/.codex/skills`, Claude Code `.claude/skills/`, Gemini CLI `.gemini/skills/`). Only `manual` skills are eligible; `reference` entries and archived scripts, hooks, or configurations must never be auto-activated.

## 3. Select & Inspect

Inspect the chosen entry's dependencies, compatibility, and license scope before loading files:

```powershell
npm run --silent skill:inspect -- <entry-name>
```

Read only the returned entry point (`SKILL.md` or `skill-instructions.md`) and its declared `requires` files. Do not execute archived scripts or host configurations automatically; any local execution requires explicit human/host review and sandboxing outside the passive pack.

## 4. Verify Outputs & Efficiency

Use `verifyOutput` and `evaluateEfficiencyGate` (`portability/verifier.mjs`) to evaluate model outputs:

- **Duplicate JSON keys:** Rejected at any nesting depth (`style: 'duplicate-keys'`).
- **Strict vs. diagnostic scoring:** Strict compliance requires bare JSON, exact keys/types, and non-truncated completion; diagnostic scoring separately tracks unwrapped/normalized content equivalence.
- **Truncation evidence:** Always preserve `finishReason`, `outputTokens`, `maxOutputTokens`, `truncated`, `retainedText`, and `retainedSha256`.
- **Efficiency gate:** Never accept token-efficiency improvements unless `candidate.strictCorrect >= minCorrectnessFloor` and `candidate.strictCorrect >= baseline.strictCorrect`.
