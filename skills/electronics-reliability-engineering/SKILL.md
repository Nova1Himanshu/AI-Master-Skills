---
name: electronics-reliability-engineering
description: Turn field failures and no-fault-found returns into traceable reliability hypotheses, test evidence, and uncertainty bounds.
---

# Electronics reliability engineering

Use this skill when a field fault is intermittent, a returned unit passes intake, or a reliability claim needs evidence.

1. Define a failure by observable criteria, exposure, detection sensitivity, and unit of analysis. Keep lot, fixture, environment, cycle count, firmware and repair chronology. A no-fault-found outcome preserves the complaint and uncertainty with the exact intake conditions.
2. Use a lightweight FMEA to link failure mode, effects, evidence, competing mechanisms, severity, detectability, and owner. Use a fault tree only when it clarifies relationships among hypotheses. Record common-cause paths and avoid ranking decisions by a single numeric score.
3. Choose safe operating envelopes and acceptance thresholds with the bench owner. Reproduce the original operating covariates and include a control, stopping rule, measurement plan, and randomization or blocking when relevant.
4. Report failures, test counts and exposure, censoring, resets, clustering, and uncertainty. A repeated test on one board does not provide independent unit-level trials. Track whether a corrective action changes a reproducible mechanism and whether field evidence confirms the improvement.

Run the [zero-failure upper-bound fixture](scripts/example.mjs) with `node scripts/example.mjs`. Its bound assumes independent Bernoulli trials of equal risk and zero observed failures.
