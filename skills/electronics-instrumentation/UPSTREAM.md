---
kind: dependency
repository: https://github.com/scipy/scipy
commit: fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5
sourcePath: scipy/signal/__init__.py
sourceKind: blob
licenses:
  - BSD-3-Clause source with separate bundled notices (external reference only)
licenseFiles: []
dependencies:
  - Node.js 22+ for the offline assertion fixture
changes: Authored original instructions and synthetic fixtures. The pinned source is a technical
  dependency or design reference.
validation: Node.js 24.19.0 offline assertions checked ideal sampling aliasing, two-point
  calibration, invalid reference spacing, and independent combined uncertainty.
review: Reviewed the original fixture as local computation using only built-in Node.js modules and
  synthetic inputs.
catalog:
  kind: skill
  capabilities:
    - measurement
    - sampling bandwidth
    - calibration
    - aliasing
    - probe loading
    - uncertainty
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
        - measurement
        - sampling bandwidth
        - calibration
        - aliasing
        - probe loading
        - uncertainty
---

# Sources and verification

The primary Git source above is retained as a pinned external reference. See [Analog Devices MT-002 Rev A, October 2008](https://www.analog.com/media/en/training-seminars/tutorials/mt-002.pdf) for the underlying technical method or engineering guidance.

Behavioral verification covers the included [synthetic example](scripts/example.mjs). Hardware, live buses, and deployment gates require independent verification with the intended system.
