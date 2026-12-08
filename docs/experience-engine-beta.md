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

# Delete all project experiences, candidates, sessions, and optionally remove hooks
npm run experience -- delete --project /path/to/your-project --actor your-id --remove-hooks
```

To bypass hooks temporarily for a single command or environment without editing files, set `EXPERIENCE_DISABLED=1`.

## Safety, Privacy, and Approval Boundaries

- **Fail-safe host execution**: When disabled, unconsented, or encountering unreadable files or malformed payloads, `scripts/antigravity-hook-observer.mjs` returns `{}` and exits `0` so ordinary tasks are never blocked.
- **Privacy gate**: Secrets, API tokens, private keys, emails, local home paths, and unsafe object keys (`__proto__`, `constructor`, `prototype`) are redacted or rejected before persistence.
- **Verification tiers**: Outcomes distinguish `completed_unverified` (no automated check), `self_checked` (in-session tests or quantitative script exit `0`), and `independently_verified` (held-out sandbox verification via `verifyCandidateInIsolation` under Node `--permission`).
- **Human approval**: Generated candidates are stored locally with `requiresHumanApproval: true` and `autoPromoted: false`. Promotion to `collective/approved-lessons.json` requires passing `verifyCandidateInIsolation` and explicit `approveCandidateToCollective(..., { reviewerId })`.
- **Local LLM disabled**: Deterministic analysis is the default; `analyzeWithLocalModel` is never invoked by default hooks.

## Pilot Evidence Provenance

- **Native host-generated sessions**: Recorded automatically by Antigravity `.agents/hooks.json` in `Learning-Lab/.experience-store/` (`8c25762e7561dc5c` through `72c7c60fdc95400a`).
- **Manually processed transcript pilot**: The `allocateBudget` -> `cand-4666c1e8d3` -> `apportionSeats` cycle was executed by invoking `handleAntigravityHook` directly on real subagent outputs and synthesized/copied transcript fixtures, because subagent sibling logs are sandbox-isolated from direct file reads.
