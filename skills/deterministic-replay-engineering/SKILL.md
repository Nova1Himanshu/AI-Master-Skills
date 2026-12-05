---
name: deterministic-replay-engineering
description: "Design reproducible replay with virtual clocks, recorded inputs, stable event ordering, and checkpoints. Use when reproducing firmware-adjacent failures or comparing runs of a simulator or event processor."
---

# Deterministic Replay Engineering

Choose a replay boundary before choosing a tool. Use an application event log to re-run a known state machine, a virtual platform such as Renode for modeled peripherals, QEMU replay for a supported guest machine, and rr for a supported Linux userspace process. Record the pin and limits of the selected model.

1. Define an initial snapshot and an event contract with a schema version, clock domain, integer tick, source, stable sequence, event type, and payload. Capture ingress at the boundary, including external replies, RNG results when relevant, and explicit loss markers.
2. Record a total order for simultaneous events as part of the contract. Preserve source timestamps as evidence. When sources use independent clocks, record alignment uncertainty before inferring cross-source ordering.
3. Replace wall-clock waits and device reads in replay with clock and I/O adapters. Pin the firmware image, replay engine, model configuration, initial state, event log and seed where used.
4. Compare a baseline run against repeated replay at named state or output checkpoints. A mismatch should report the first differing tick, sequence, and affected checkpoint. Distinguish unknown or missing observations from confirmed divergence.
5. Keep the raw capture immutable. Add a second, derived replay fixture for redaction or minimization and record its lineage and checksum.

Run the [offline replay experiment](examples/replay.test.mjs) with `node --test examples/replay.test.mjs` from this skill folder. It exercises integer ticks, same-tick ordering, and duplicate identity rejection. It does not model hardware timing.
