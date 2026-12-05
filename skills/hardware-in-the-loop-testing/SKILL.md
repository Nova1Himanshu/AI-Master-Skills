---
name: hardware-in-the-loop-testing
description: "Design repeatable hardware-in-the-loop test plans with fixture contracts, safe lease and teardown semantics, and portable verdicts. Use when promoting host and simulation tests to an approved physical test bench."
---

# Hardware In The Loop Testing

1. Pin the device revision, firmware image, fixture revision, interface type, instrument calibration state, and topology. Define what the host and model previously verified, and list target-only uncertainties such as DMA ordering, actual sensor response, or calibration drift.
2. Write a fixture contract with exclusive reservation, identity check, operator approval, explicit signal permissions, bounded timeout, and teardown that does not depend on a healthy device under test.
3. Verify the sequence on a virtual adapter first. Separate tooling and fixture errors from device assertion failures. A skipped test, missing fixture or open interlock is not a device pass.
4. For an authorized bench, use the documented fixture and physical safeguards. Request a review when part or supply limits, grounding, or permitted commands are unknown. Leave the rig in its approved idle state after success, failure and cancellation.
5. Archive firmware hashes, fixture manifests, approved limits, test verdicts, observed clock domain, and calibration status. Compare nominal outcomes across host, simulated and physical stages while keeping latency thresholds specific to each stage.

Run the [offline fixture contract](examples/fixture-contract.test.mjs) with `node --test examples/fixture-contract.test.mjs`. It exercises a virtual adapter with no ports, network, or hardware access.
