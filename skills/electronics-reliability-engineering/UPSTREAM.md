---
kind: dependency
repository: https://github.com/scipy/scipy
commit: fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5
sourcePath: scipy/stats/_binomtest.py
sourceKind: blob
licenses:
  - BSD-3-Clause source with separate bundled notices (external reference only)
licenseFiles: []
dependencies:
  - Node.js 22+ for the offline assertion fixture
changes: Authored original instructions and synthetic fixtures. The pinned source is a technical
  dependency or design reference.
validation: Node.js 24.19.0 offline assertions checked the exact one-sided zero-failure binomial
  upper bound, monotonicity, and invalid trial count.
review: Reviewed the original fixture as local computation using only built-in Node.js modules and
  synthetic inputs.
catalog:
  kind: skill
  capabilities:
    - FMEA
    - field failures
    - no fault found
    - binomial confidence bound
    - test evidence
  compatibility:
    - Windows
    - Linux
    - macOS
    - Node.js
    - offline
  entryPoints:
    - SKILL.md
  verification: tested
  resources:
    scripts/example.mjs:
      type: example
      description: Deterministic offline assertions for the documented engineering method.
      capabilities:
        - FMEA
        - field failures
        - no fault found
        - binomial confidence bound
        - test evidence
---

# Sources and verification

The primary Git source above is retained as a pinned external reference. See [NIST exact one-sided binomial interval reference](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm) for the underlying technical method or engineering guidance.

Behavioral verification covers the included [synthetic example](scripts/example.mjs). Hardware, live buses, and deployment gates require independent verification with the intended system.
