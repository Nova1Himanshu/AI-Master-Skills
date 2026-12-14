# Automatic Experience & Continuous Learning Engine — Controlled Beta

Project-scoped, opt-in learning observer for Antigravity workspaces. Global hooks and local LLM calls remain **disabled by default**.

## Quick Opt-In Installation (Project-Scoped)

Run from the `AI-Master-Skills` repository root, targeting your project directory:

```bash
# 1. Install project-scoped .agents/hooks.json and opt-in consent
npm run experience -- init --project /path/to/your-project --actor your-id

# Optional: also create a project-scoped AGENTS.md reflection rule (if none exists)
npm run experience -- init --project /path/to/your-project --actor your-id --with-reflection
```

Add `.experience-store/` to your project's `.gitignore` so local experience logs remain private.

See [reviewed learning](experience-learning-lifecycle.md) for scoped discovery, evidence review, versioning and withdrawal.

## Managing Local Learning Data

```bash
# Check consent, hook status, and record counts
npm run experience -- status --project /path/to/your-project

# Inspect sanitized experiences and pending candidates
npm run experience -- inspect --project /path/to/your-project

# Temporarily disable collection (revokes consent and sets enabled: false)
npm run experience -- disable --project /path/to/your-project --actor your-id

# Re-enable collection
npm run experience -- enable --project /path/to/your-project --actor your-id

# Delete all project experiences, candidates, sessions, approved/rejected project lessons, hooks, and engine-installed reflection rules
npm run experience -- delete --project /path/to/your-project --actor your-id --remove-hooks --remove-reflection
```

To bypass hooks temporarily for a single command or environment without editing files, set `EXPERIENCE_DISABLED=1`.

## Safety, Privacy, and Approval Boundaries

- **Fail-safe host execution**: When disabled, unconsented, or encountering unreadable files or malformed/oversized payloads (`> 128 KiB`), `scripts/antigravity-hook-observer.mjs` returns `{}` and exits `0` so ordinary tasks are never blocked. Hook commands in `.agents/hooks.json` quote executable paths safely.
- **Trusted transcript & canonical path enforcement**: Transcript reads are restricted to canonical paths inside trusted host directories (`~/.gemini/antigravity*` or `EXPERIENCE_TRUSTED_TRANSCRIPT_DIRS`), rejecting symlinks, linked ancestors, and files `> 2 MiB`.
- **Strict consent & complete deletion**: Consent requires `optedIn === true` matching the project's `projectHash`. Deletion removes project experiences, candidates, sessions, and project-owned entries in `collective/approved-lessons.json` and `rejected/lessons.jsonl`, while preserving unrelated hooks and user-authored `AGENTS.md` content.
- **Privacy & storage bounds**: Secrets, API tokens, private keys, emails, local home paths, and unsafe object keys (`__proto__`, `constructor`, `prototype`) are redacted or rejected before persistence; local `experiences.jsonl` (`5 MiB`) and `candidates.jsonl` (`1 MiB`) are size-bounded.
- **Verification tiers & execution safety**: Outcomes distinguish `completed_unverified`, `self_checked`, and `independently_verified`. Execution of untrusted generated candidate scripts is **disabled by default** (`reviewed: false`); `verifyCandidateInIsolation` only runs statically screened tests (`child_process`, network, `vm`, `worker_threads`, and dynamic `eval`/`Function` blocked) when `reviewed: true` is explicitly passed.
- **Human approval & integrity hash**: Generated candidates are stored locally with `requiresHumanApproval: true` and `autoPromoted: false`. Promotion to `collective/approved-lessons.json` defaults `confirmedHumanReview` to `false` and requires explicit `confirmedHumanReview: true`, a non-automated human `reviewerId`, and an unkeyed integrity hash (`verificationSeal`, not authentication) binding `id`, `action`, `targetSkill`, `title`, `summary`, `instructions`, `testSha256`, and `evidenceSha256`. Shared catalog promotion remains gated by explicit human review through the protected GitHub workflow.
- **Local-only by default**: Local LLM analysis (`analyzeWithLocalModel`) and Benchmark Arena synchronization (`ARENA_URL` / `MAINTAINER_TOKEN`) are both **disabled by default**.

## Pilot Evidence Provenance

- **Native host-generated sessions**: Recorded automatically by Antigravity `.agents/hooks.json` in `Learning-Lab/.experience-store/` (`8c25762e7561dc5c` through `72c7c60fdc95400a`).
- **Manually processed transcript pilot**: The `allocateBudget` -> `cand-4666c1e8d3` -> `apportionSeats` cycle was executed by invoking `handleAntigravityHook` directly on real subagent outputs and synthesized/copied transcript fixtures, because subagent sibling logs are sandbox-isolated from direct file reads.
