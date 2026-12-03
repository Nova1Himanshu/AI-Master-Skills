---
kind: dependency
repository: https://github.com/fastapi/fastapi
commit: 1db4e39e2df369fa6a008c138d20e2052f93086f
sourcePath: docs_src/first_steps/tutorial001.py
sourceKind: blob
licenses:
  - MIT (external reference only)
licenseFiles: []
dependencies:
  - Node.js 22+ for the offline assertion fixture
changes: Authored original instructions and synthetic fixtures. The pinned source is a technical
  dependency or design reference.
validation: Node.js 24.19.0 offline assertions checked missing and stale mandatory evidence and
  approval after accepting current revisions.
review: Reviewed the original fixture as local computation using only built-in Node.js modules and
  synthetic inputs.
catalog:
  kind: skill
  capabilities:
    - manufacturing economics
    - pilot release gate
    - requirements traceability
    - field deployment
    - rollback evidence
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
        - manufacturing economics
        - pilot release gate
        - requirements traceability
        - field deployment
        - rollback evidence
---

# Sources and verification

The primary Git source above is retained as a pinned external reference. See [NASA Systems Engineering Handbook, Rev. 2, NASA/SP-2016-6105](https://ntrs.nasa.gov/citations/20170001761) for the underlying technical method or engineering guidance.

Behavioral verification covers the included [synthetic example](scripts/example.mjs). Hardware, live buses, and deployment gates require independent verification with the intended system.
