---
name: time-series-fault-diagnosis
description: Detect and investigate transients, level shifts and drift with robust baselines, timestamp uncertainty, and event correlation.
---

# Time-series fault diagnosis

Start with a question tied to a device and operating mode. Record raw units, timestamps, sequence gaps, sensor validity, firmware version, and operating mode. Never silently fill data gaps where a transient could be hidden. Align channels using shared clock information or measured offset and state the error bound.

1. Plot the raw series and compare known healthy runs under comparable load and environment. Estimate a baseline and scale from healthy blocks before the evaluation window. Split or validate by device or run when repeated samples share context.
2. Begin with interpretable statistics suited to the failure shape: robust location and scale, residuals, rate-of-change limits, persistence, and change points. Choose a threshold and minimum useful duration against false alarms and missed detections. Tune on held-out faults and healthy blocks, then freeze thresholds for evaluation.
3. Use filter or FFT outputs only with established sample cadence, units, windowing, and padding assumptions. Check whether timing uncertainty, missing data, power rail movement or mode changes explain the apparent cause. Correlation and lead-lag order propose hypotheses that need separate reproduction.
4. Attach raw windows, derived feature settings, baseline and dataset versions, detection delay, uncertainty, and a repeatable counterfactual or falsifying test.

Run the [synthetic level-shift experiment](scripts/example.mjs) with `node scripts/example.mjs` to compare a sustained shift, an isolated spike, and a missing sample.
