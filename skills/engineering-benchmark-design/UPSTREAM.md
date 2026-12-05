---
kind: dependency
repository: https://github.com/google/googletest
commit: 52eb8108c5bdec04579160ae17225d66034bd723
sourcePath: "docs/primer.md"
sourceKind: blob
licenses: ["BSD-3-Clause"]
licenseFiles: []
dependencies: ["Node.js 22+ (bundled synthetic example only)"]
changes: Original TestGrid workflow and synthetic fixture; external sources are referenced without copying upstream material.
validation: Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised.
review: Local examples use only synthetic in-memory records and Node assertions. They make no external calls and perform no device I/O.
catalog:
  kind: skill
  capabilities: ["paired benchmark","measurement repeatability","baseline comparison","uncertainty reporting"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    examples/paired-deltas.test.mjs:
      type: "example"
      description: "Offline behavior check for the workflow."
---

# Research sources

[NIST/SEMATECH E-Handbook §7.3.1.1](https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm) gives paired-observation assumptions. [§2.5.2.1](https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc521.htm) describes evaluation of uncertainty; the site sections are identified by number and have no public Git pin.
