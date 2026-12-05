---
name: trail-of-bits-defensive-audit-guide
description: Route authorized defensive source reviews to Trail of Bits context-building, static analysis, standards, severity and remediation skills.
---

# Trail of Bits defensive audit guide

Use this sequence for an authorized repository or existing evidence. Record the project revision and trust boundaries first. Pick one independent source reviewer to verify control flow and cited lines. Record assumptions, confidence and missing evidence.

1. Use audit-context-building and entry-point-analyzer for source structure, invariants and trust boundaries.
2. Select language or concern-specific guidance, such as c-review, dimensional-analysis, or code-maturity-assessor. Use SARIF parsing for existing tool evidence.
3. Compare findings with requirements using spec-to-code-compliance. Review likely false positives from cited controls, permissions, and reachable code. Keep unresolved findings distinct.
4. Use cvss-scoring to classify severity from existing evidence. Explain remediation and assess whether the patch enforces the intended control on ordinary supported inputs.

Workflow and references from Trail of Bits and contributors are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This local routing guide adds a source-only review scope.
