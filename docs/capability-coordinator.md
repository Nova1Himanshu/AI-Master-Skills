# CAP-COORD-001 — integrated role-based execution

The coordinator connects the existing router, fixture mesh skill, execution and geometry evaluator, deterministic critic, experience store and failure-proposal engine. These are software roles in one process, not independent AI agents or neural model calls. It uses Node 22+ without GPU, network or provider credentials.

```powershell
node --test capabilities/coordinator/coordinator.test.mjs
node capabilities/coordinator/cli.mjs capabilities/coordinator/example.json capability-memory coordinator-run-1
node capabilities/coordinator/cli.mjs capabilities/coordinator/example.json capability-memory coordinator-run-2
```

Use a new output directory per run and reuse the private memory directory. The CLI accepts a structured task, not arbitrary natural language. Box input is limited to 1–12 axis-aligned boxes with bounded integer coordinates. The only implemented executor is the existing procedural fixture-union profile. A different routed profile is explicitly blocked rather than silently substituted. No arbitrary shell commands, provider access, or automatic activation.

Roles: architect records the objective and task; router enforces existing policy; researcher loads reviewed scoped lessons and pins the fixture skill instructions; executor runs the known union method; evaluator re-reads the saved OBJ; critic checks connectivity, bounds, silhouette fidelity, topology defects and triangle budget; memory records the result; learning proposes hypotheses from recorded failures. The critic and evaluator share the existing geometry definitions and are not independently developed. Lesson text is advisory and does not affect execution in this prototype. The workflow does not run the learning gate automatically; use CAP-LEARN-001 on predeclared paired experiments before promotion.

The output contains input.json, ordered trace.jsonl, mesh.obj, evidence.json, proposals.json and report.json when execution reaches each stage. The experience record links to the evidence hash and source revision. Exit codes: 0 pass, 2 blocked or quality failure, 1 input/I/O/execution error. Blocked and exception outcomes are retained in the run trace, not added to the experience store. An interrupted run may contain partial artifacts; do not interpret them as a completed result. Use private local paths, avoid secrets, and keep evidence alongside the store. No authenticated reviewer identity or tamper-proof log is provided.

## Validation

11 pure controls cover bounded inputs and critic rejection conditions. Integration tests exercise a real mesh run, retrieval of a synthetic reviewed lesson on a second run, unsupported task rejection, invalid input, disconnected meshes and recurring failure proposals. Windows and Ubuntu CI run these tests and upload example evidence.

This stage demonstrates coordination, not autonomous learning or superior general-purpose performance. Next: independently reviewed provider adapters and cross-domain tasks; compare matched tasks with and without reviewed lessons. No LLM provider is configured and no actual multi-agent AI system is claimed.
