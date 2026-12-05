---
kind: dependency
repository: https://github.com/qemu/qemu
commit: ae35f033b874c627d81d51070187fbf55f0bf1a7
sourcePath: "docs/system/replay.rst"
sourceKind: blob
licenses: ["GPL-2.0 (QEMU distribution; individual files and firmware may differ)"]
licenseFiles: []
dependencies: ["Node.js 22+ (bundled synthetic example only)"]
changes: Original TestGrid workflow and synthetic fixture; external sources are referenced without copying upstream material.
validation: Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised.
review: Local examples use only synthetic in-memory records and Node assertions. They make no external calls and perform no device I/O.
catalog:
  kind: skill
  capabilities: ["virtual clock","event ordering","replay divergence","deterministic replay"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    examples/replay.test.mjs:
      type: "example"
      description: "Offline behavior check for the workflow."
---

# Research sources

The [QEMU record/replay manual](https://github.com/qemu/qemu/blob/ae35f033b874c627d81d51070187fbf55f0bf1a7/docs/system/replay.rst) explains the external event log, virtual clocks and snapshots. The [rr README](https://github.com/rr-debugger/rr/blob/f248913aa51ccf61932145a67e08a1e811953a2b/README.md) describes supported Linux process recording.
