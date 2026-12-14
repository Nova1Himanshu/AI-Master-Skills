# Quota-Aware Execution Workflow — AI-Master-Skills

**Purpose:** Minimize token consumption while preserving correctness.
**Branch:** `antigravity/token-efficiency-001` (baseline `1487aa4`)
**Constraint:** Do not modify Codex specialist-agent worktrees/branches. Do not merge `main`.

---

## Diagnosis: Major Sources of Unnecessary Token Consumption

| # | Source | Size | Waste Pattern |
|---|--------|------|---------------|
| 1 | `SKILL_INDEX.json` | 3.9 MB | Full load per catalog query instead of metadata-first filtering |
| 2 | `skills/` directory | 54.7 MB / 284 dirs / 5,758 files | Repeated full-tree glob/grep scans |
| 3 | Largest skill dirs | up to 14 MB / 997 files | Loading entire skill dirs when only specific resources needed |
| 4 | `AIES.md` | 24 KB | Full master instruction loaded instead of ~100-200 token router |
| 5 | `AIES-ROUTER.md` | 1.1 KB | Minimal — this is what should be used |
| 6 | Test suite | 126 KB / 8 files | Full `npm test` runs all tests every time |
| 7 | Scripts | 135 KB / 13 files | Unnecessary re-reads of unchanged scripts |

---

## Quota-Aware Workflow Rules

### Rule 1: Metadata-first retrieval
- Query `SKILL_INDEX.json` via `scripts/discover.mjs` (deterministic, metadata-only)
- Never paste full skill contents into prompts — only names, descriptions, and entry points
- Use `scripts/skills.mjs discover` / `inspect` for catalog navigation

### Rule 2: Minimal framework loading
- Load `AIES-ROUTER.md` only (~100-200 tokens)
- Skip `AIES.md` (24 KB) unless the router's guidance is insufficient
- Load individual framework `.md` files only when explicitly selected by the router

### Rule 3: Deterministic tools over LLM reasoning
- Use `scripts/discover.mjs` for skill discovery
- Use `scripts/registry.mjs` for catalog validation
- Use `scripts/skills.mjs` for skill operations
- Use Node built-ins (`fs`, `path`, `child_process`) for diagnostics

### Rule 4: Targeted verification during development
- Run only affected test files during development: `node --test tests/<affected>.test.mjs`
- Targeted tests save context tokens but do NOT replace full-suite checks
### Rule 5: Full-suite verification before integration
- `npm test` (full suite) is MANDATORY before any integration or merge
- Targeted tests are permitted during development only
- Do not merge `main` without full-suite verification passing

### Rule 5: Excerpt-based prompts
- Include only relevant code sections, never whole files
- Reference files by path; paste only the lines needed

### Rule 6: No unnecessary delegation
- Do not spawn subagents for tasks that deterministic scripts can handle
- Codex specialist-agent work is off-limits — do not touch its branches/worktrees

---

For managed assignments, use the [resource-aware coordination workflow](docs/orchestration/coordination.md) to persist eligibility, checkpoint progress and measured or estimated consumption. A deterministic tool route can execute locally without a child model call.

## Matched Task Protocol

For each comparison task:

1. **Standard mode:** Full loads, broad scans, LLM reasoning, full test suites
2. **Optimized mode:** Metadata-first, deterministic scripts, minimal loads, targeted tests
3. **Measure:** Token estimate, execution time, correctness (pass/fail), human interventions
4. **Record:** Results written to `results/<task-id>-<mode>.json`
5. **Verify:** Correctness must be identical between modes (optimized must not regress)

---

## Files Created

| File | Purpose |
|------|---------|
| `scripts/token-diagnostic.mjs` | Diagnoses token-waste sources (deterministic) |
| `scripts/measure-task.mjs` | Shared measurement infrastructure |
| `scripts/task-1-discovery.mjs` | Matched task: skill catalog discovery |
| `scripts/task-2-framework.mjs` | Matched task: AIES framework selection |
| `scripts/task-3-tests.mjs` | Matched task: targeted test verification |
| `TOKEN-EFFICIENCY-LEDGER.md` | Handover ledger (update on resume) |
| `QUOTA-AWARE-WORKFLOW.md` | This document |
| `results/` | Measurement output directory |
