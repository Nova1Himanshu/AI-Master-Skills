# CAP-AGENT-002 — local reliability candidate

Observed Llama 3.2 3B on RTX 2050, 4 GiB VRAM (user-reported run llama-test-1): portal both modes invalid coordinate arrays; pedestal both modes score 0; tee single 100, multi invalid coordinate arrays. One complete pair of three; one passing trial of six. Raw coordinate arrays and pedestal metric details were not supplied, so regression inputs are synthetic examples of the observed error class, not exact captured model responses.

The opt-in agents-v2 command uses a JSON Schema for Ollama format, explicit flattened coordinate instructions, and validation feedback to the remaining reasoning calls. It retains the same three-call maximum per variant, model settings, fixtures and final rubric. It never supplies reference geometry or reference scores as correction feedback. Intrinsic geometry checks use the candidate itself as reference, so only topology/triangle checks are meaningful during revision. Final validation still uses the original task reference. Persistent invalid output or provider errors fail; no extra calls or silent coordinate repair. A provider exception still terminates the trial. This candidate bundles schema and feedback; any gain cannot be attributed to either component separately.

```powershell
npm run brain -- agents-v2 llama3.2:3b capability-runs/brain-demo/memory capability-runs/llama-test-2
```

Use a fresh output directory, identical model and memory to the original run. Keep the original result.json. Compare completed trial count, passing trial count, complete pairs, per-mode scores and observed token usage. Target all six trials structurally complete and more than one passing trial without increasing maximum calls. Compare token usage cautiously because earlier trials ended prematurely. This is a development retest, not independent generalization. No actual candidate inference has been run by the author. CI covers synthetic regression cases. No automatic promotion or memory writes. The original agents command remains available as the baseline.
