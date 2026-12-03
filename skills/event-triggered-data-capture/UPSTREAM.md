---
kind: dependency
repository: https://github.com/sigrokproject/libsigrok
commit: 0bc2487778e660f4d3116729b6f4aee2b1996bb0
sourcePath: src/session.c
sourceKind: blob
licenses:
  - GPL-3.0 family. Check per-file notices. (external reference only)
licenseFiles: []
dependencies:
  - Node.js 22+ for the offline assertion fixture
changes: Authored original instructions and synthetic fixtures. The pinned source is a technical
  dependency or design reference.
validation: Node.js 24.19.0 offline assertions checked retained windows, trigger inclusion, missing
  sequences, incomplete capture, empty capture, and invalid order.
review: Reviewed the original fixture as local computation using only built-in Node.js modules and
  synthetic inputs.
catalog:
  kind: skill
  capabilities:
    - data acquisition
    - ring buffer
    - event trigger
    - pre-event post-event
    - loss counters
    - timestamps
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
        - data acquisition
        - ring buffer
        - event trigger
        - pre-event post-event
        - loss counters
        - timestamps
---

# Sources and verification

The primary Git source above is retained as a pinned external reference. See [libsigrok acquisition API and lifecycle](https://github.com/sigrokproject/libsigrok/blob/0bc2487778e660f4d3116729b6f4aee2b1996bb0/src/session.c) for the underlying technical method or engineering guidance.

Behavioral verification covers the included [synthetic example](scripts/example.mjs). Hardware, live buses, and deployment gates require independent verification with the intended system.
