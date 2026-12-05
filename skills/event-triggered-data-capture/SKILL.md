---
name: event-triggered-data-capture
description: Design loss-aware event-triggered acquisition with bounded pre-trigger and post-trigger windows, monotonic timestamps, and replayable capture artifacts.
---

# Event-triggered data capture

Use this skill when a fault is intermittent and continuous raw recording is impractical.

1. Define sample cadence, units, stream IDs, where timestamps are assigned, trigger condition and polarity, and explicit pre- and post-trigger bounds. Distinguish hardware-clock ticks from host receipt and UTC. Keep the raw clock domain, clock mapping, and estimated alignment uncertainty.
2. Size each buffer from the worst-case validated byte throughput and pre-trigger retention time, including headers and burst margin. Make overflow, disconnect, truncation, and reordered inputs distinct outcomes. Record source sequence counters and explicit missing spans. Keep acquisition separate from decoding and persistence.
3. Decide whether re-triggers extend, queue, or produce separate events. Include the trigger sample once. Freeze or snapshot prehistory before reusing it, then seal the artifact with settings, device and fixture IDs, units, loss counters, schema version, and content digest.
4. Replay nominal, trigger-at-start, overwritten history, missed sequence, and overlapping-trigger fixtures. Check retention, event boundaries, triggering cause, and incomplete-capture labeling. Qualify device timestamp accuracy, queue bounds, and calibration in a separate bench run.

Run the [offline capture example](scripts/example.mjs) with `node scripts/example.mjs` from this skill folder. It uses one synchronous stream, fixed sample-count windows and a first-trigger-only policy.
