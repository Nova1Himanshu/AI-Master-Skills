---
name: engineering-benchmark-design
description: "Design repeatable engineering benchmarks with pinned baselines, paired measurements, repeatability and uncertainty records. Use when comparing timing, throughput, resource use or reliability across two builds or measurement configurations."
---

# Engineering Benchmark Design

1. State the decision and minimum practically useful difference. Record the workload, version, unit, clock source, environment, calibration state, warm-up policy and number of runs.
2. Collect paired observations under matched workload and environment. Alternate or randomize order to reduce drift. Use explicit invalid-run rules before inspecting the result, and retain all raw accepted and excluded measurements with reasons.
3. Compute per-pair differences or ratios with an unambiguous direction. Report the summary, spread and sample count. Treat repeatability and instrument calibration uncertainty as separate evidence. Use a domain-appropriate interval or uncertainty model when making a decision near the threshold.
4. Keep failure rates, tail latency and throughput separate. Define the quantile convention and sample size for tail claims, and report exclusions and throughput/quality tradeoffs.
5. Publish all raw rows, commands, version pins, environmental details and the result interpretation. Repeat on representative target hardware before generalizing a host or simulator benchmark.

Run the [offline paired analysis](examples/paired-deltas.test.mjs) with `node --test examples/paired-deltas.test.mjs`. It checks matched workload pairing and signed units using synthetic observations.
