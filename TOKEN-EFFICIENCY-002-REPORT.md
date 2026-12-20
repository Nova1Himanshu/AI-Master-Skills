# TOKEN-EFFICIENCY-002 — Intelligent Context Optimization — FINAL

**Candidate branch:** `antigravity/token-efficiency-002`  
**Candidate SHA:** `198c17ddea4dbf2a3e4eacc19380aee6fc372345`  
**Pinned baseline:** `f8d8659` (main, detached HEAD)  
**Baseline prior run (TOKEN-EFFICIENCY-001):** `1487aa4c1e428636e5b7d8b520ad5ba62219fd5c`  
**Restrictions honored:** main and protected release tags untouched; frozen ECC benchmark inputs untouched; security/verification instructions not weakened; no operational learning promotion; no external model calls or unauthorized installations; no claimed model token savings from byte estimates; no merge or push.  
**Status:** Complete — ready for independent Codex acceptance.

---

## 0. Final regression results (full suite)

All test files in `npm test` were executed (in chunks due to shell time caps on the subprocess-heavy suite). Every test passed, 0 failures:

| Test file | Result |
|---|---|
| `tests/registry.test.mjs` | PASS |
| `tests/capability-3d.test.mjs` | PASS |
| `tests/portability.test.mjs` | PASS |
| `tests/phase-008.test.mjs` | PASS |
| `tests/experience-engine.test.mjs` | PASS |
| `tests/experience-lifecycle.test.mjs` | PASS |
| `tests/metacognition.test.mjs` | PASS |
| `tests/aies-integration.test.mjs` | PASS |
| `tests/specialists.test.mjs` | PASS |
| `tests/task-state.test.mjs` | PASS |
| `tests/task-scheduling.test.mjs` | PASS |
| `tests/budget-retrieval.test.mjs` | PASS (7/7 new tests) |

Repository checks: `npm run validate` → PASS (284 skills, no duplicates); `npm run index:check` → PASS (indexes verified for 284 skills).

---

## 1. Audit — all 284 catalog entries

Run `scripts/catalog-audit.mjs` (deterministic, Node built-ins, zero network). Report: `results/catalog-audit.json`.

| Metric | Value |
|---|---|
| Skills audited | 284 |
| Total instruction bytes (SKILL.md) | 2,250,302 B (~562,576 est tokens @ chars/4) |
| Total skills/ directory bytes | 57,357,992 B (~54.70 MB) |
| Average instruction bytes | 8,622 |
| Median instruction bytes | 8,084 |
| Duplicate instruction bodies | 0 groups / 0 skills |

### Largest instructions (top 10)

| Skill | Bytes | Activation |
|---|---|---|
| diagram-design | 34,665 | reference |
| humanizer | 34,132 | reference |
| create-agent-adapter | 33,105 | reference |
| gamedev-router | 26,841 | reference |
| yara-rule-authoring | 25,257 | reference |
| azure-openai-to-responses | 24,393 | reference |
| paperclip-board | 24,165 | reference |
| subagent-driven-development | 22,834 | manual |
| constant-time-testing | 22,443 | reference |
| coverage-analysis | 21,608 | reference |

### Largest skill directories (progressive-disclosure targets)

Many directories are **10–351× larger than their entry-point instruction**. Loading only `SKILL.md` (the declared entry point) instead of the whole directory avoids MBs of unnecessary context.

| Skill | Instruction | Dir | Files | Ratio |
|---|---|---|---|---|
| ecc-harness-runtime | 0 B | 14,284 KB | 997 | — |
| ecc-skills-reference | 0 B | 6,710 KB | 792 | — |
| diagram-design | 34,665 B | 5,869 KB | 329 | 173× |
| hallmark | 18,837 B | 1,880 KB | 147 | 102× |
| ai-agent-course-reference | 3,668 B | 1,257 KB | 110 | 351× |

**Key audit findings:**
1. No duplicate instruction bodies; no overlapping skill names (validate confirms 284 unique).
2. Progressive disclosure is the biggest win — 20+ skill dirs are >5× larger than entry point.
3. `SKILL_INDEX.json` = 3,996,737 B (~4 MB) — largest per-query context waste if loaded fully into prompt.
4. `AIES.md` = 24,743 B vs `AIES-ROUTER.md` = 1,176 B — full master instruction ~21× the minimal router.

---

## 2. Retrieval & routing mechanism inspection

Current mechanisms confirmed by reading source:

- **Metadata-first discovery:** `scripts/discover.mjs` queries `SKILL_INDEX.json` only (no skill bodies). AND semantics; `--limit` 1–20.
- **Task-specific selection:** `scripts/skills.mjs discover`/`inspect` return entry points, descriptions, activation status — not bodies.
- **Context budgeting:** **None existed before this task.** Filled by `scripts/budget-retrieval.mjs`.
- **Duplicate instruction avoidance:** `registry.mjs` rejects duplicate `bodyHash` at validation; per-retrieval dedup now added in budget-retrieval.
- **Specialist activation:** `catalog-activation.json` marks 104 entries `reference` (passive); rest `manual`.
- **Repeated file loading:** no caching; index re-read per invocation (small enough to re-read; the waste is loading it into *prompt context*).

---

## 3. Prototype — budget-aware retrieval

`scripts/budget-retrieval.mjs` — metadata-first, selective entry-point + required-dependency closure loading under a deterministic token budget, with dedup and explicit abstention.

**Mechanism:**
1. Metadata-first: load `SKILL_INDEX.json` only.
2. Task-specific selection: `discover()` AND semantics, `--limit`, optional filters.
3. Selective loading: each candidate's declared `entryPoints[0]` + its transitive `requires` closure (never the whole directory).
4. Deterministic token estimation: `ceil(bytes / 4)` — labeled heuristic, NOT actual model output.
5. Context deduplication: skip candidates whose instruction bodies duplicate already-loaded content.
6. Budget enforcement on the **full closure** (entry point + required deps) — never silently omits a required instruction; skip if it doesn't fit.
7. Explicit abstention: `abstained: true` with `abstainReason` when nothing fits; zero skills selected; totals = 0.
8. `--check` mode: deterministic invariant verification, exits non-zero on violation.

**Required-dependency safety (verified):** 19 skills declare `requires`. `pr-gardening` closure = 41,247 B (10,312 est tokens) across `SKILL.md` + 4 scripts. With budget covering the closure, all deps are loaded; with a tight budget, the run abstains rather than loading `SKILL.md` alone.

**Reference/security-held skills cannot become operational:** retrieval only reads instruction content and reports `activation`. It never installs or activates. `cloudflare-security-review`, `pygame-core`, `threejs-world-generation` all report `activation: reference`.

---

## 4. Comparison — baseline vs optimized (12 identical synthetic tasks)

Baseline = existing workflow (metadata-first discover + read each matched entry-point body fully, no budget/dedup/closure/abstention).  
Optimized = `budget-retrieval.mjs`. Report: `results/synthetic-tasks-12.json`.

| Metric | Baseline total | Optimized total | Delta |
|---|---|---|---|
| Model-facing output bytes | 382,085 | 139,973 | −242,112 (~63.4%) |
| Estimated model-context tokens | 95,523 | 34,998 | −60,525 (~63.4%) |

### Per-task results (all 12 expectations met)

| Task | Domain | Baseline tokens | Optimized tokens | Saved | Result |
|---|---|---|---|---|---|
| t1-web-3d | web/3d | 2,480 | 2,202 | 278 | met |
| t2-game | game | 9,211 | 2,123 | 7,088 | met |
| t3-security | security | 705 | 547 | 158 | met |
| t4-debug | debug/testing | 12,242 | 3,643 | 8,599 | met |
| t5-ci-cd | ci/cd | 21,148 | 3,679 | 17,469 | met |
| t6-ambiguous | ambiguous | 11,694 | 2,804 | 8,890 | met |
| t7-cross-domain | cross-domain | 6,252 | 2,981 | 3,271 | met |
| t8-insufficient-budget | budget | 2,480 | 0 | 2,480 | met (abstained) |
| t9-required-deps | required-deps | 3,614 | 10,312 | −6,698 | met (closure loaded) |
| t10-required-deps-abstain | required-deps | 3,614 | 0 | 3,614 | met (abstained) |
| t11-reference-security | reference | 13,356 | 3,152 | 10,204 | met |
| t12-verification | verification | 8,727 | 3,555 | 5,172 | met |

Coverage: web/3D, game dev, security, debug/testing, CI/CD, ambiguous, cross-domain, insufficient budget, required dependencies, reference-only, verification — all expectations met (12/12).

**Reference skills not operational:** confirmed — retrieval reports `activation` but never activates.  
**Security & verification instructions preserved:** `automated-regression-verification`, `code-maturity-assessor`, `secure-workflow-guide`, `verification-before-completion` all discoverable & selectable.

> All estimates are context-size heuristics (chars/4), NOT actual model token consumption. Real savings depend on the model tokenizer and are not claimed.

---

## 5. Regression tests

`tests/budget-retrieval.test.mjs` — 7 tests, added to `npm test`, all PASS:

1. selects skills within the token budget
2. loads required dependencies within budget (never silently omits)
3. abstains explicitly when budget is too small
4. deduplicates identical instruction bodies
5. check mode exits zero when invariants hold
6. respects the --limit filter
7. result file is written to results/

---

## 6. Metrics summary (Task 4 matched comparison)

| Metric | Standard (baseline) | Optimized | Delta |
|---|---|---|---|
| Token estimate | 1,001,034 | 2,029 | −999,005 (99.8%) |
| Instruction bytes loaded | 4,004,036 | 7,311 | ~99.8% reduction |
| Skills scanned | 284 | 3 | −281 |
| Skills read | 1 | 1 | identical |
| Correctness | pass | pass | identical |
| Within budget / abstained | N/A | true / false | — |

---

## 7. Changed files (committed as 198c17d)

| File | Action | Purpose |
|---|---|---|
| `scripts/budget-retrieval.mjs` | New | Budget-aware selective retrieval (metadata-first, budget, dedup, closure, abstention, `--check`) |
| `scripts/task-4-budget-retrieval.mjs` | New | Matched comparison task (baseline vs optimized) |
| `scripts/catalog-audit.mjs` | New | Deterministic audit of all 284 entries |
| `scripts/synthetic-tasks-12.mjs` | New | 12-task cross-domain measurement harness |
| `tests/budget-retrieval.test.mjs` | New | 7 regression tests |
| `package.json` | Modified | Added budget-retrieval test to `npm test` |
| `TOKEN-EFFICIENCY-002-REPORT.md` | New | This report |
| `results/*` | New | Audit + measurement + per-task reports |

No changes to `main`, protected release tags, frozen ECC benchmark inputs, security/verification instructions, or operational learning settings. No merge or push.

---

## 8. Remaining limitations

1. Estimates are char/byte heuristics, not actual model tokens — do not claim measured model savings.
2. `tokens = ceil(bytes/4)` uses UTF-8 byte length; non-ASCII content differs from char count.
3. Loads `entryPoints[0]` + its `requires` closure; unrelated resources (e.g. `visual-companion.md`) not auto-loaded.
4. Dedup is exact body-hash match only; near-duplicate/overlapping text not detected.
5. Subprocess overhead in benchmarks; production should invoke the module in-process.
6. Caller must handle `abstained: true` (relax budget, broaden query, or accept reduced context).

**Candidate SHA:** `198c17ddea4dbf2a3e4eacc19380aee6fc372345` (branch `antigravity/token-efficiency-002`, committed locally; no merge/push).
