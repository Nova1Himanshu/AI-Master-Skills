# CAP-INTELLIGENCE-002

This local experiment compares a fresh native agent with no experience context, with a relevant reviewed lesson, and with a reviewed lesson from an unrelated mechanism. The three holdout engineering tasks request executable pure JavaScript reducers. Each answer is evaluated against independently authored core, regression, and shifted-input checks. The development tasks and holdout fixtures are separate.

## Run

From this checkout on Node 22 or newer, install the lockfile dependency using `npm ci --ignore-scripts`. Use the four hash-pinned CAP-PRODUCT-001 artifacts as `PRODUCT_EVIDENCE`. Their expected paths and digests are in `capabilities/intelligence/product-lessons.mjs`.

```text
node capabilities/intelligence-v2/study.mjs prepare NEW_OUTPUT PRODUCT_EVIDENCE
node capabilities/intelligence-v2/study.mjs score OUTPUT
node capabilities/intelligence-v2/study.mjs report OUTPUT
node --test capabilities/intelligence/score.test.mjs capabilities/intelligence-v2/runner.test.mjs
```

The prepare command creates a new directory with a frozen manifest and one isolated response directory per case and arm. Dispatch the contents of each `prompt.txt` to a fresh native subagent in the predeclared order. Use the same inherited model settings, one final response, no tool calls, and the response limit in the prompt. Keep fixtures and evaluator files out of the solver context.

Before using the score command, retain each original answer as `response.js` and record an agent ID, observed tool count, scheduler-inclusive wall time in milliseconds, and final native status in `metadata.json`. The records use the fields `agent`, `toolCalls`, `elapsedMs` and `nativeStatus`. After reviewing the source as a benign, pure function, set `reviewedSourceSha256` to its exact UTF-8 SHA-256. Unreviewed responses are not executed. Missing, malformed and rejected answers remain in the denominator. The VM is used to isolate ordinary state; it is not a security boundary for arbitrary untrusted code.

The frozen manifest binds task specs, acceptance fixtures, route, skill context, lessons, prompt hashes, budget, and order. The report records all scores and preserves negative cases. The active strategy is never changed by these commands. The exploratory promotion gate requires at least a ten-point mean advantage over both controls without case, regression or shifted-input loss. A passing gate still requires replication and approval.

To replay a preserved run across checkouts, set `CAP_INTELLIGENCE_CASE_ROOT` to the archived directory of exact frozen case JSON files. Different Git line-ending settings can change raw file hashes. The study deliberately refuses to score or report when the fixture bytes differ from the manifest.

The measurements expose source and prompt bytes, observed agent wall bounds, and local evaluator CPU usage. Native token and billing telemetry are not available from the experiment runner.
