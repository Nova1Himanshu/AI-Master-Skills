---
name: hardware-safety-review
description: "Prepare a desk-based electrical and fixture hazard review for prototype commissioning. Use when checking whether documentation, ratings and evidence are adequate for a competent operator to review a test bench."
---

# Hardware Safety Review

1. Inventory the device, approved fixture, instruments, intended mode, interfaces, and all energy paths. Include supply, battery, USB backfeed, protection earth, capacitors, actuators, and fault energy where present.
2. Gather manufacturer limits for the exact revisions and measurement setup. Record unresolved voltage, current, isolation, enclosure, thermal, and stored-energy questions as holds. Treat absolute maximum ratings separately from recommended operating conditions.
3. Identify credible mistakes such as reversed connections, shared grounds, an incorrect probe category, unintended motion, or energizing an unverified assembly. Assign each hazard an owner, an approved prevention measure and a physical verification method.
4. Perform documentation checks with equipment disconnected. Classify the review as ready for operator review or blocked. Physical commissioning requires a competent authorized operator, an approved procedure, and any site-specific protections or permissions.
5. Retain a revisioned checklist with instrument identity, calibration, verified limits, stop conditions, required supervision and unresolved items. A written checklist or passing fixture simulation does not authorize energization.

Run the [offline review gate](examples/review-gate.test.mjs) with `node --test examples/review-gate.test.mjs`. It exercises fail-closed classification with synthetic paperwork and performs no measurement or equipment control.
