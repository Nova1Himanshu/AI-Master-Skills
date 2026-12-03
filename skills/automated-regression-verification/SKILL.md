---
name: automated-regression-verification
description: "Convert recorded engineering failures into repeatable regression fixtures with negative controls, explicit oracles, and versioned evidence. Use when a preserved trace, payload, event timeline or device symptom needs a durable regression test."
---

# Automated Regression Verification

1. Record the affected behavior as an observable requirement. Keep the original captured data with its access restrictions, then select or generate a minimal fixture with no customer data or secrets.
2. Capture the original failure, known-good behavior, and version pins. Build an oracle that distinguishes the required outcome from an incidental artifact such as log wording or wall-clock runtime.
3. Retain a failing negative control to prove the oracle can detect the original failure. Add a nearby passing case and one boundary that exercises a distinct decision in the implementation.
4. Replace wall-clock sleeps with virtual scheduling or explicit bounded condition checks. Separate fixture failures and unsupported environments from regression verdicts.
5. Store the fixture schema, units, provenance, expected and observed outputs, and reproduction command. Re-run after the fix and record whether validation was host-only, simulated, or observed on the actual target.

Run the [offline regression oracle](examples/oracle.test.mjs) with `node --test examples/oracle.test.mjs`. It compares deadline-edge behavior with a failing negative control.
