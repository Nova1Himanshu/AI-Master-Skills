---
name: industrial-product-development
description: Develop industrial diagnostics products with traceable requirements, pilot evidence, manufacturing costs, and field deployment controls.
---

# Industrial product development

Use this skill to turn an industrial prototype into a pilotable product with measurable acceptance criteria.

1. Identify the operator and purchaser, affected workflow, current failure backlog, exposure and downtime measurement. State the observed baseline and uncertainty. Give every critical requirement an owner, scope, acceptance threshold, test method, and evidence locator.
2. Design for commissioning and recovery. Record firmware and schema versions plus device, fixture and calibration identity. Define the product behavior when local capture, time synchronization, update, storage or data export fails. Decide which field artifacts contain sensitive process information before exporting them.
3. Estimate recurring and non-recurring cost separately. Include sourcing variability, incoming inspection, assembly, test time, rework, spares, calibration, and deployment labor. Document pilot assumptions and compute ranges rather than deriving production economics from one prototype.
4. Compare pilot outcomes with requirements using evidence from each environment. Require reproducible packaging and rollback evidence before field promotion. A missing mandatory check leaves the gate open. Keep a separate record for waived, failed, inconclusive and passed checks.

Run the [offline pilot gate fixture](scripts/example.mjs) with `node scripts/example.mjs`. It checks one evidence rule and does not publish deployment changes.
