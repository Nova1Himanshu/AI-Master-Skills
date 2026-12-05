# CAP-ADAPTIVE-001

This experiment exercises adaptive assistance with native subagents. It reuses the capability router, reviewed experience store, and offline intelligence scorer. The protocol schedules native turns and chooses a source using public checks. An independent evaluator reads the hidden checks after selections are sealed.

## Matched arms

| Arm | Execution |
| --- | --- |
| A | One primary agent, with ordinary self-repair by follow-up when its public result fails |
| B | One fixed specialist call before the primary, with reviewed retrieval and specialist advice |
| C | The same specialist and retrieval only when a public probe reports failure, including the common starter before the first primary call |

All arms have an initial primary response and a maximum of three native calls, including assistance. Native turns have the same inherited settings, 8,192 response bytes, at most two instructed file tools, and a 180-second observed per-call limit. The deterministic scorer gives each public check a 100 ms execution limit. Native model token and billing telemetry are unavailable. Agent wall observations include coordination and scheduling.

Compare the public starter and each public response. Early stop on a passing primary result. Keep a candidate only if it preserves each previously passing public check. The first valid primary can replace a tied starter. Later ties retain the earlier selected answer. Hidden scores are never a selection input. The hidden-only imperfect starter and genuinely clean starter are separate negative controls for escalation. Specialist calls without a public signal and calls on the fully passing clean starter are reported separately.

## Run and resume

Install the repository's pinned dependency with `npm ci --ignore-scripts`. Use the four hash-pinned CAP-PRODUCT-001 evidence files as `PRODUCT_EVIDENCE`. An independent evaluator can supply `CASE_ROOT` from a separate worktree. Keep the case bank's private JSON, references, and mutants out of solver inputs.

```text
node capabilities/adaptive-study/workbench.mjs prepare NEW_OUTPUT PRODUCT_EVIDENCE CASE_ROOT
node capabilities/adaptive-study/workbench.mjs next OUTPUT CASE_ID A
node capabilities/adaptive-study/workbench.mjs dispatch OUTPUT CASE_ID A ATTEMPT AGENT_ID
node capabilities/adaptive-study/workbench.mjs collect OUTPUT CASE_ID A ATTEMPT reviewed 2
node capabilities/adaptive-study/workbench.mjs finish OUTPUT CASE_ROOT
node --test capabilities/adaptive-study/protocol.test.mjs
```

Follow each frozen case's arm order. Give a fresh native solver the path to its exact `request.md`, read once, with write ownership of `response.js` or `advice.txt` only. The primary remains the same agent within the arm for self-repair. A specialist is a separate fresh agent. Preserve the request, dispatch marker, response, observation and immutable state rows. If interrupted, compare the existing dispatch marker with native agent state before acting. Never replace a completed response or repeat a dispatched call. Record missing, timed-out, malformed or unreviewed output as a failed attempted call. The scorer executes only reviewed benign source. Its VM is a convenience for evaluation and can miss transient mutation. It is not a security boundary for arbitrary untrusted code.

After all decisions exist, use the exact hidden bytes referenced in `freeze.json`. Differing Git line-ending conversion can break raw hidden digests. Keep copies from the original freeze. The final report compares starter/final correctness, recovered private checks, regressions, call counts, specialist use and visible resource consumption. Promotion requires the adaptive arm to gain at least ten mean correctness points over both controls, with no case loss, no regression and fewer specialist calls than fixed. Passing would still require human review. The runner always leaves activation false.

## Preserved run

Two separate development pilots repaired instrument focus from 6/7 to 7/7 and offline telemetry from 5/7 to 7/7. The frozen holdouts deliberately included two visible starter failures, a hidden-only failure and a clean starter. All four reference implementations passed private checks (40/40). Four targeted mutants passed their public checks and each failed one private check. Starter scores on the private checks were 7/10 for archive aliases, 10/10 for inspection focus, 8/10 for settlement and 5/10 for telemetry.

The adaptive arm skipped fixed specialist calls on the two public-pass cases. One was genuinely clean. The other contained a hidden alias defect that all three primary solvers repaired. Each arm recovered ten starter failures and passed 40/40 private checks with zero regressions. A used four native calls, B used eight, and C used six. The adaptive arm reduced assistance against B, with zero correctness gain over either control. The promotion gate held.

The [sanitized research evidence](../capabilities/adaptive-study/research-evidence.json) contains reviewed primary source, checks, decisions, resource fields, and hashes. It omits machine paths, native agent IDs, full private discussion and wall-clock timestamps. To reproduce the selection and correctness outcomes without calling a model, manually review the bundled source and run:

```text
node capabilities/adaptive-study/replay.mjs --reviewed
```

The replay uses the existing scorer, verifies the source and fixture hashes, and counts the captured native attempts. It cannot estimate inference cost or reproduce the provider's sampling. The observed scoring ceiling, one solver per arm per task, and public gate's blind spot limit the finding to these four tasks.
