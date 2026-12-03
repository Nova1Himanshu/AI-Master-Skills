# CAP-ROUTER-001 — capability-aware routing

This is an offline planning engine, not an autonomous agent or provider gateway. It accepts a structured task ID, an integer direct provider budget in millionths of a US dollar, explicit network and experimental permissions, and operator-declared RAM, VRAM and ready adapter IDs. It rejects unsupported tasks, missing adapters, insufficient resources, unauthorized network use, unknown costs, budget violations and unauthorized experimental routes. RAM thresholds are conservative planning assumptions, not validated minimum requirements. Availability declarations must be checked by an execution adapter before real execution.

Among eligible profiles, prefer stronger scoped evidence, lower quoted direct cost, configured priority, then ASCII ID. Evidence categories describe validation provenance, not comparable model quality. Costs exclude hardware and electricity. A blocked decision is a normal result and never silently substitutes an unrelated capability.

## Run with Node 22+

```powershell
node capabilities/router/cli.mjs --self-test
node capabilities/router/cli.mjs capabilities/router/example.json router-decision.json
```

Output is created exclusively and includes input and catalog hashes, timestamp, selected route, alternatives and all rejection reasons. Exit code 0 = planned; 2 = blocked; 1 = invalid input or I/O error. No model executes, network is not accessed, and no money is spent.

## Registered tasks

- mesh.fixture.boxes: CAP-3D-001 procedural union benchmark.
- benchmark.blender.render: CAP-3D-002 procedural render benchmark; CI execution succeeded, but the quality gate was not inspected.
- mesh.image.evaluate: experimental external OBJ import, not inference.
- mesh.image.generate: TripoSG is a placeholder and is deliberately blocked until an actual adapter and resource/cost evidence are available.

Use the existing benchmark commands in cap-3d-001.md and cap-3d-002.md after confirming the selected adapter. Never interpret a planning result as actual execution.

## Verification and next steps

The self-test includes 13 assertions for known routes, missing runtime, hardware and budget constraints, experimental permissions, deterministic tie-breaking, unsupported tasks, malformed requests, duplicated catalog identities and no execution. These are policy checks, not an empirical model-routing quality benchmark. Add a trusted runtime probe and typed execution contract, record outcomes in the forthcoming experience engine, then measure routing against held-out task cases. Do not auto-promote profiles based on unreviewed outcomes.
