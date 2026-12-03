# CAP-AGENT-004 — deterministic-first execution

## Observed evidence

User-reported local Llama 3.2 3B, RTX 2050 4 GiB, run llama-test-3: fixed baseline passed 5/5 with 15 calls and 7716 recorded tokens; adaptive passed 4/5 with 7 calls and 3184 recorded tokens. Offset-bench failed after three calls, each rejected for nonpositive dimensions. The first reply omitted negative coordinates and included two degenerate boxes; the next two repeated the same invalid box array. The exact arrays from the supplied trace are replayed in agents.test.mjs. The baseline produced the correct three boxes, 44 triangles and zero bounds error. Do not promote V3 as a default.

## Decision

These five tasks are fully specified coordinate transcription problems. A trusted benchmark declaration enables deterministic extraction, geometry generation and verification without inference. The explicit coordinates are parsed from the public task text, not read from the benchmark reference. The final reference is used only for scoring. No general natural language classifier is implemented. A task without a complete declared explicit contract is blocked; even a declared contract is limited to the existing grammar, bounded coordinates, positive dimensions, unique boxes and connected manifold quality checks. This is not a general parser for additional prose constraints. Nonpassing artifacts are diagnostic, not approved deliverables.

The optional diagnostic repairWithFallback function replays the adaptive route with at most three model calls before using the deterministic alternative if needed. It is tested by replaying the recorded offset-bench failure and a simulated offline provider; the normal direct benchmark never starts a model. Prior commands remain unchanged.

## Run

```powershell
npm test
npm run brain -- agents-v4 capability-runs/llama-test-4
```

No Ollama server or GPU is required for this command. Use a fresh output directory. The result records all five original V3 tasks, OBJ meshes and SHA-256 values, metrics and acceptance checks. The target is 5/5 accepted and passing at zero model calls. The V3 results above are historical user-reported measurements rather than a newly paired run; the direct run has no model tokens but still uses CPU and elapsed time. This experiment does not measure AI reasoning improvement, and the public fixtures are not independent holdouts.

Tests cover all five real procedural fixtures, exact offset-bench failure replay, deterministic recovery, a simulated provider outage, missing declaration, unsupported prompt, disconnected geometry and reference-blind selection. The V4 implementation commit d4cef5b872388770d18fd089be10f6916431dadf passed [agent CI](https://github.com/Nova1Himanshu/AI-Master-Skills/actions/runs/47196553246) and [general capability CI](https://github.com/Nova1Himanshu/AI-Master-Skills/actions/runs/47196553170). No automatic promotion or changes to main.

## V4 local result (user-reported)

The user supplied the PowerShell summary for run `llama-test-4`:

```json
{"planned":5,"completed":5,"passed":5,"accepted":5,"attempts":0,"inputTokens":0,"outputTokens":0}
```

All predefined acceptance targets were met on the five public fixtures. Compared with the historical fixed single-agent run, model calls fell from 15 to zero and recorded model tokens from 7716 to zero, with the same five passing tasks. Compared with V3 adaptive, passing tasks increased from four to five and calls fell from seven to zero. These are user-reported summary values; local raw artifacts and wall-clock timing have not been independently inspected. This supports the deterministic route for the declared explicit-coordinate contract only; it does not establish generalized AI intelligence improvement. Recommendation: retain the direct strategy for this narrow contract, preserve model-based workflows for research, and seek review before merging or enabling it as a default.

## Next research

Stop iterating on coordinate copying as a proxy for intelligence. Define new tasks where important dimensions or strategies must genuinely be inferred, e.g. from constraints or natural language without explicit coordinate pairs. Compare deterministic solvers, small-model execution, and hybrid execution at matched budgets on independently held-out cases.
