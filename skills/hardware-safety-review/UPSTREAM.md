---
kind: dependency
repository: https://github.com/espressif/esp-idf
commit: ea1c174c1cbb7348bd8ba0ff1eb306246938dd80
sourcePath: "docs/en/hw-reference/index.rst"
sourceKind: blob
licenses: ["Apache-2.0 (repository default)"]
licenseFiles: []
dependencies: ["Node.js 22+ (bundled synthetic example only)"]
changes: Original TestGrid workflow and synthetic fixture; external sources are referenced without copying upstream material.
validation: Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised.
review: Local examples use only synthetic in-memory records and Node assertions. They make no external calls and perform no device I/O.
catalog:
  kind: skill
  capabilities: ["hardware safety review","test fixture","bench commissioning evidence","electrical hazards"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    examples/review-gate.test.mjs:
      type: "example"
      description: "Offline behavior check for the workflow."
---

# Research sources

The [ESP-IDF hardware reference](https://github.com/espressif/esp-idf/blob/ea1c174c1cbb7348bd8ba0ff1eb306246938dd80/docs/en/hw-reference/index.rst) routes to the actual datasheet and schematic. The [Tektronix operator-protection brief, 51W-10640-1](https://download.tek.com/document/51W_10640_1.pdf) explains ground and probe limitations. Obtain the current manual for the specific instrument.
