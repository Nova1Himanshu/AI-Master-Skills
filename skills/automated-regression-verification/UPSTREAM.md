---
kind: dependency
repository: https://github.com/pytest-dev/pytest
commit: bfae4224fd554d3d7f2c277a4cc092b6ec6af3ae
sourcePath: "doc/en/how-to/fixtures.rst"
sourceKind: blob
licenses: ["MIT"]
licenseFiles: []
dependencies: ["Node.js 22+ (bundled synthetic example only)"]
changes: Original TestGrid workflow and synthetic fixture; external sources are referenced without copying upstream material. Extended with shared-oracle negative controls for partial rollback and stale-session rejection.
validation: Executed the offline example (3/3 tests) with Node.js 22.16.0 (previously 1/1 on Node.js 24.19.0); no upstream runtime, live databases, or real hardware was exercised.
review: Local examples use only synthetic in-memory records and Node assertions. They make no external calls and perform no device I/O.
catalog:
  kind: skill
  capabilities: ["regression fixture","negative control","trace-derived tests","test oracle"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    examples/oracle.test.mjs:
      type: "example"
      description: "Offline shared-oracle behavior checks with failing negative controls for deadline edge, partial rollback, and stale-session acceptance."
---

# Research sources

The [pytest fixture guide](https://github.com/pytest-dev/pytest/blob/bfae4224fd554d3d7f2c277a4cc092b6ec6af3ae/doc/en/how-to/fixtures.rst) is the primary implementation reference. See [Hypothesis source and docs routing](https://github.com/HypothesisWorks/hypothesis/blob/b1841830afc2504199a6f7d2519f6b9db03742d7/README.md) for property-based generation and shrinking.
