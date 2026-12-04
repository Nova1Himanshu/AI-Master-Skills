# CAP-CODE-002 — format-only offline replay

## Observed failure

The user reported code-llama-1 on llama3.2:3b: 18 attempted calls, 0 completed evaluations, 0 full passes. Recorded input/output tokens: baseline 1126/136, skill 1510/291, transfer 1822/306. The subsequent trace showed valid repair logic wrapped in a return keyword or trailing punctuation, unsupported assignments, Python syntax, loose equality, oversized/repetitive expressions and genuine logical defects. Examples and negative controls are in replay.test.mjs.

## Experiment

Replay the original stored replies without inference. The original strict benchmark and original artifacts remain unchanged. Only a single leading return followed by horizontal whitespace and one trailing semicolon or comma are removed, within the original 384-character limit. The same restricted expression interpreter and same test cases score the result. No equality conversion, assignments, comments, Python translation, semantic fixes, test changes or arbitrary JavaScript execution. An absent or invalid response remains a failure. A provider error remains a provider error.

The CLI verifies task and test hashes against the original run plan, hashes the original files and writes a separate result directory. This is a post-hoc diagnostic replay, not a new prospective comparison or a model improvement. Original reported usage is retained separately from zero new model calls/tokens. The files are local evidence, not independently authenticated. The test suite includes replay of supplied representative expressions, wrong-logic controls, forbidden syntax, original record preservation and provider failure.

```powershell
npm test
npm run brain -- code-replay capability-runs/code-llama-1 capability-runs/code-replay-1
```

From the supplied trace, seven repairs appear logically correct after these limited changes (baseline 3, skill 2, transfer 2). This is a prediction, not a verified local replay result. Long replies shown in PowerShell need not be transcribed; the command reads the original stored values. The original strict result remains the record of protocol compliance. Do not interpret replay improvements as improved model capability. A prospective test of a revised protocol would be a separate experiment.

Previous CAP-CODE-001 implementation CI completed successfully: https://github.com/Nova1Himanshu/AI-Master-Skills/actions/runs/47197916004. New replay CI and the actual local replay are pending at submission. No automatic promotion or memory writes.
