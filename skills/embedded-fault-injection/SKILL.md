---
name: embedded-fault-injection
description: "Validate recovery from simulated timeouts, missing samples, sensor disconnects, and modeled resets using in-memory faults and deterministic traces. Use when testing firmware recovery logic without connecting to or disturbing equipment."
---

# Embedded Fault Injection

1. Start with one requirements-linked recovery invariant such as bounded retries, explicit stale-data signaling, or restart into a known state. Establish a passing no-fault run first.
2. Place an adapter at the sensor, transport, timer or reset boundary. Use an in-memory stub or a simulator model. Represent fault onset, duration, and clearance in virtual ticks, and separate the exogenous fault schedule from the unit's observed state.
3. Exercise each fault independently. For timeouts, check the deadline edge and one tick on both sides. For missing data, check that the system reports age and quality instead of treating a missing sample as zero. For a model reset, verify the initialization epoch and preserved state explicitly.
4. Check both the fault response and post-fault recovery, including no duplicate use of stale data and bounded return to normal operation. Publish the initial state, fixture ID, schedule, expected state transitions, and actual trace.
5. Use this workflow on software and virtual targets. Escalate a request for electrical, timing-glitch, or live-network experiments to the equipment owner and fixture safety review before any bench session.

Run the [offline dropout experiment](examples/dropout.test.mjs) with `node --test examples/dropout.test.mjs`. It tests freshness, fail-safe reporting and recovery in a synthetic sensor consumer.
