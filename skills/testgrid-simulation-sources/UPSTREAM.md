---
kind: dependency
repository: https://github.com/renode/renode-docs
commit: 80537fc4de8fb7b41ea42bf66a295940b00d0cc0
sourcePath: source/introduction/testing.md
sourceKind: blob
licenses: ["Upstream documentation terms not verified for redistribution; external reference only"]
licenseFiles: []
dependencies: ["None to read guide","Selected upstream simulator, pinned firmware or guest image and host toolchain for reproduction"]
changes: Original annotated source guide. Individual references and their revisions are recorded in README.md.
validation: Statically checked project identities, selected source paths and available terms; no upstream programs or physical setup ran.
review: External links only. No external code or artifacts are redistributed or automatically executed.
catalog:
  kind: knowledge
  description: "Select between Renode virtual hardware, QEMU record and replay, rr Linux process debugging, SimPy event modeling, NASA F Prime and Wokwi."
  capabilities: ["Renode","Renode documentation","QEMU","QEMU replay documentation","rr","SimPy","NASA F Prime","Wokwi Documentation","deterministic replay","virtual hardware","simulation testing"]
  compatibility: [Codex]
  verification: static
  entryPoints: [README.md]
  resources:
    README.md:
      type: documentation
      description: Annotated pinned source inventory with dependencies, workflow guidance and verification limits.
---
