# CAP-AGENT-003 — adaptive agent execution

User-reported CAP-AGENT-002 retest on llama3.2:3b and RTX 2050 4 GiB: all six trials structurally completed, five passed; single-agent 3/3 and multi-role 2/3. Total recorded tokens 4629 single and 4668 multi. Tee multi-role failure: planner emitted [[-100,-100,-100,2,0,0],[3,2,3,5,2,4]] (zero Y extent in second part). Critic and finalizer both emitted [[0,0,3,2,2,4],[2,0,0,3,2,3]]; intended beam is [0,0,3,5,2,4]. Reported bounds error 2, XY IoU 0.6111, XZ IoU 0.6333, one non-manifold edge. This is a regression fixture derived from the supplied trace, not fabricated model output.

## Strategy

Start with one model call. Validate schema, positive extents, exact multiset of explicitly requested box-coordinate pairs and intrinsic geometry. Stop when all checks pass; otherwise send bounded corrective feedback for up to two additional calls. Retain the best valid candidate by unmatched part count, then intrinsic issue count, then earliest attempt. If no candidate passes the explicit contract and intrinsic gate, accepted=false; retained candidate is diagnostic only, not an approved deliverable. Provider exceptions terminate further calls. Hidden benchmark reference is used only after selection, not in prompt, feedback or selection.

The contract parser is intentionally narrow: explicit integer triples linked by "to", as in the fixtures. It does not understand general natural language, and exact part-multiset matching disallows equivalent alternative decompositions. The explicit coordinates could be converted to boxes directly without an LLM; this benchmark measures control-flow reliability and resource use, not general reasoning or artistic ability.

## Retest

```powershell
npm test
npm run brain -- agents-v3 llama3.2:3b capability-runs/brain-demo/memory capability-runs/llama-test-3
```

Compare the fixed three-call CAP-AGENT-002 single-agent control against adaptive, with identical model, schema, context, maximum three calls per variant and final geometric scoring rubric. Alternates trial order. Three original development fixtures and two additional public retest fixtures; neither is a sealed holdout. Record score, completion, accepted status for adaptive, attempted calls and recorded tokens. Provider failure can leave token usage incomplete. This candidate combines task contract checking, feedback, candidate selection and early stopping; it does not isolate their individual effects. Desired result: no fewer passing trials than the fixed baseline, lower total attempted calls, and every adaptive passing result also accepted by its task contract. No automatic activation.

Regression tests replay the supplied tee arrays, verify the unchanged faulty trace is rejected, exercise synthetic correction, early exit, reference-blind selection and best-candidate retention. Actual inference and cross-platform CI still require verification. Previous strategies remain available.
