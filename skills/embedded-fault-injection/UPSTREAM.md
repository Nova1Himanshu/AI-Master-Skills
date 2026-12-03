---
kind: dependency
repository: https://github.com/renode/renode
commit: 20ad06d9379997829df309c5724be94ba4effedd
sourcePath: "tests"
licenses: ["MIT (Renode code; third-party libraries carry their own terms)"]
licenseFiles: []
dependencies: ["Node.js 22+ (bundled synthetic example only)"]
changes: Original TestGrid workflow and synthetic fixture; external sources are referenced without copying upstream material.
validation: Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised.
review: Local examples use only synthetic in-memory records and Node assertions. They make no external calls and perform no device I/O.
catalog:
  kind: skill
  capabilities: ["simulated fault injection","sensor dropout","timeout recovery","stale-data detection"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    examples/dropout.test.mjs:
      type: "example"
      description: "Offline behavior check for the workflow."
---

# Research sources

The [Renode tests](https://github.com/renode/renode/tree/20ad06d9379997829df309c5724be94ba4effedd/tests) and [Renode test API](https://github.com/renode/renode-docs/blob/80537fc4de8fb7b41ea42bf66a295940b00d0cc0/source/basic/renode-testing-api.md) are reference points for virtual fixtures.
