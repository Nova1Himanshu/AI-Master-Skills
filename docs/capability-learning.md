# CAP-LEARN-001 — evidence-gated learning

A dependency-free Node 22+ learning prototype. It scans validated experience records, groups exact task/profile/strategy/observation failures, deduplicates evidence hashes, and marks recurring failure hypotheses when at least two distinct hashes exist. This is a deterministic heuristic; different hashes alone do not establish independent evidence. It does not invent source code, launch arbitrary commands or activate skills.

```powershell
node capabilities/learning/cli.mjs --self-test
node capabilities/learning/cli.mjs propose capability-runs/experience proposals.json
node capabilities/learning/demo.mjs learning-evidence
node capabilities/learning/cli.mjs gate plan.json EXPECTED_PLAN_SHA256 results.json gate.json
```

## Gate contract

Predeclare the exact baseline/candidate revision hashes, rubric hash, unique case IDs/input hashes, development and holdout assignment (at least two each), integer minimum mean score gain, maximum per-case loss and direct cost cap in micro-USD. Score 0–100 under the predeclared rubric. Record both variants under the same input, environment and rubric for each case, with evidence hash, execution status and cost. Missing or mismatched observations are invalid. The gate requires improvement on both splits, no loss beyond the declared tolerance, no blocked baseline or failed candidate, and both variants within budget. A passing gate requires subsequent human review; it never activates a recipe. Verify actual artifact content, signatures, reviewer authority and independence separately. Hashes and operator-supplied scores do not authenticate evidence or prove a plan was genuinely committed before the experiment. Input file hash is checked against the supplied commitment.

## Real mesh demonstration

The demo creates four original box fixtures (bridge, tee, frame, pedestal) and a predeclared binary geometry rubric. It records actual development failures of the disconnected-parts negative control in the experience store, groups them into a recurring hypothesis, and only then tests a known, allowlisted union alternative. The holdout cases are not used to decide whether to try that alternative. Both methods execute the existing CAP-3D-001 mesh code. It preserves OBJ files, measured metrics, hashes, records, proposals and paired results. This is not a new improvement over the already-active union recipe, nor an independent sealed holdout or general reasoning benchmark. It is an execution test of a closed loop on a limited domain. Cost excludes hardware and electricity.

## Verification

16 synthetic control assertions cover successful and failed gates, missing observations, duplicate inputs, revision mismatch, inconsistent environment, budget and regressions, and recurrence detection. Windows/Ubuntu CI runs the actual demo as well and uploads evidence. No neural training or model execution, automatic approval, external provider calls, semantic diagnosis or automatic candidate authoring. The next experiment should compare a genuinely new strategy against the current active strategy on independently held-out tasks.
