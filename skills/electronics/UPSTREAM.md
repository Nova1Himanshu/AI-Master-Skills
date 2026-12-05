---
kind: vendored
repository: https://github.com/magnus919/agent-skills
commit: 62effe6a354a41eb9352905dce21b592ac7e037d
sourcePath: electronics
licenses:
  - MIT
licenseFiles:
  - LICENSE.md
dependencies: []
changes: Preserved the entire upstream skill directory and the repository MIT license.
validation: Pinned source modes, contents, local routing and MIT license
  reviewed. No circuit assembly or measurements were performed.
review: Skill contains prose, templates and inert eval scenarios. Electrical
  work requires exact component evidence and authorized equipment; no commands
  ran.
catalog:
  kind: skill
  compatibility:
    - Codex
  capabilities:
    - Magnus Agent Skills
    - electronics engineering
    - tolerance budgets
    - power protection
    - I2C integration
    - component selection
  verification: static
  entryPoints:
    - SKILL.md
  omittedResources: []
sourceKind: tree
fileMap:
  LICENSE.md:
    sourcePath: LICENSE.md
    mode: "100644"
    sha256: 22fa3b1ec405fe440e86d0d293ce21de0c637ebc37f263dbe3032ee47215cfe2
  README.md:
    sourcePath: electronics/README.md
    mode: "100644"
    sha256: b98af48202f6dc584d3406e3ffe90f77cbcc5f38b374206098ffd5a270aa95fb
  SKILL.md:
    sourcePath: electronics/SKILL.md
    mode: "100644"
    sha256: 3be28cb66bf313628e1260c7c74b291a3bfa3610b7ea26c18f61079323b76d97
  evals/evals.json:
    sourcePath: electronics/evals/evals.json
    mode: "100644"
    sha256: 293cf8cb50d98d79e083bc528d2f8e715f09e9ced4f9297d7f45b103813eda43
  references/analog-and-digital-building-blocks.md:
    sourcePath: electronics/references/analog-and-digital-building-blocks.md
    mode: "100644"
    sha256: 8cfa9c0104b8a9174819d125e7c33d588de1d61fdc0680f4080b40e39c6e3626
  references/assembly-and-verification.md:
    sourcePath: electronics/references/assembly-and-verification.md
    mode: "100644"
    sha256: b812db3ed5ad70c2db90d63f0cdb01b5cce65696911b1b0f730979d7e77e6889
  references/component-selection.md:
    sourcePath: electronics/references/component-selection.md
    mode: "100644"
    sha256: 16b0e4757679860b62ecc8cd403c6524c3684d836fddcf5875ee203b5beb6797
  references/fault-isolation.md:
    sourcePath: electronics/references/fault-isolation.md
    mode: "100644"
    sha256: 044f65cb1b6d62def08a603e6ef88b9bf29857e40841b7e2edb7e950273a3f7b
  references/i2c-integration.md:
    sourcePath: electronics/references/i2c-integration.md
    mode: "100644"
    sha256: cea7a935a4a927d2ad8da8da9636682c81f1c1758c465dc554a61c9d2186aa57
  references/measurement-and-instrumentation.md:
    sourcePath: electronics/references/measurement-and-instrumentation.md
    mode: "100644"
    sha256: 7295af303871b069a81d774c55669e5176770d0a98d19884685022c0e0e17ca0
  references/power-thermal-and-protection.md:
    sourcePath: electronics/references/power-thermal-and-protection.md
    mode: "100644"
    sha256: 24827b405b180e5174e955deb6d926ac915a1c43a4821c72e2fba8ac0e7b3424
  references/schematic-to-bench.md:
    sourcePath: electronics/references/schematic-to-bench.md
    mode: "100644"
    sha256: 0a1e0d76e3c84250565e7850d3df2146bba6c82641662af162b5690740e57d10
  references/sensors-and-conditioning.md:
    sourcePath: electronics/references/sensors-and-conditioning.md
    mode: "100644"
    sha256: 17455185ea0539e780631b1a38ae7eb63e99bd008c4d5c153e2121ae0f7030fc
  references/tolerances-and-error-budgets.md:
    sourcePath: electronics/references/tolerances-and-error-budgets.md
    mode: "100644"
    sha256: d5fac3d7270b466a262eb07e3700ddb2c7340d6d6559b2da7a27e5f1f9d4a60e
  templates/assembly-acceptance.md:
    sourcePath: electronics/templates/assembly-acceptance.md
    mode: "100644"
    sha256: 6ae47fa972adead287cf4f651ece7b5ea4df9c70eac0e76ec024a312443a36c6
  templates/bus-electrical-budget.md:
    sourcePath: electronics/templates/bus-electrical-budget.md
    mode: "100644"
    sha256: 610318acb0c9203799fb0d0e8773f8b62a88e623b30f9ddabe79bd83bccf9dff
  templates/component-contract.md:
    sourcePath: electronics/templates/component-contract.md
    mode: "100644"
    sha256: 4a9b69b11c307fe651211e7a25ca017921c730bcf07dff0abd04351a4bc3ac15
  templates/design-calculation-record.md:
    sourcePath: electronics/templates/design-calculation-record.md
    mode: "100644"
    sha256: 948adc1d39cd40ed30c8d83bb7d2f8233b3658e1a856ea07ef9e510a0b52ad39
  templates/fault-ledger.md:
    sourcePath: electronics/templates/fault-ledger.md
    mode: "100644"
    sha256: e68e185ca745f210d13a33c7c284ed111f36f00e684a1e84dc4893dedf132abf
  templates/measurement-plan.md:
    sourcePath: electronics/templates/measurement-plan.md
    mode: "100644"
    sha256: e61cd5ab7912db55e908a298367efb3d3ad43271ce5fc6beaa6c4f2ed6500263
  templates/schematic-review.md:
    sourcePath: electronics/templates/schematic-review.md
    mode: "100644"
    sha256: 368936076822fe5fe123b754d263507f1b7efa64872c0130741c7d0fc3f173e0
  templates/sensor-calibration-plan.md:
    sourcePath: electronics/templates/sensor-calibration-plan.md
    mode: "100644"
    sha256: c7218fce1a9f031d4014da0ff0d1cceddd5371fd00b22b7df2dd8afbb53fa6a8
---

# Upstream
