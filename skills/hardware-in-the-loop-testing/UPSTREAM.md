---
kind: dependency
repository: https://github.com/espressif/pytest-embedded
commit: 9a853b2cfa736afd7519ef9d76bfc85376c1e590
sourcePath: "README.md"
sourceKind: blob
licenses: ["Mixed; CC0-1.0 for examples and per-package licenses"]
licenseFiles: []
dependencies: ["Node.js 22+ (bundled synthetic example only)"]
changes: Original TestGrid workflow and synthetic fixture; external sources are referenced without copying upstream material.
validation: Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised.
review: Local examples use only synthetic in-memory records and Node assertions. They make no external calls and perform no device I/O.
catalog:
  kind: skill
  capabilities: ["hardware-in-the-loop","fixture contract","test bench automation","test teardown"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    examples/fixture-contract.test.mjs:
      type: "example"
      description: "Offline behavior check for the workflow."
---

# Research sources

The [pytest-embedded plugin structure](https://github.com/espressif/pytest-embedded/blob/9a853b2cfa736afd7519ef9d76bfc85376c1e590/README.md) shows target-service separation. [NASA SP-2016-6105 Rev2](https://ntrs.nasa.gov/citations/20170001761), chapter 5, distinguishes verification and validation evidence.
