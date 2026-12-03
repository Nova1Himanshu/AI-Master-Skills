---
kind: dependency
repository: https://github.com/KiCad/kicad-source-mirror
commit: 29e507923544a9845dbef6d4acaa2bbbfa542160
sourcePath: README.md
sourceKind: blob
licenses: ["GPL-3.0 family (KiCad); separate components and assets have their own terms"]
licenseFiles: []
dependencies: ["None to read guide","Chosen CAD or simulation runtime for reproductions","Versioned symbol and device model libraries"]
changes: Original annotated source guide. Individual references and their revisions are recorded in README.md.
validation: Statically checked project identities, selected source paths and available terms; no upstream programs or physical setup ran.
review: External links only. No external code or artifacts are redistributed or automatically executed.
catalog:
  kind: project
  description: "Select KiCad, ngspice, CircuitJS1 and SKiDL for fixture schematics, analog hypotheses and reproducible netlist workflows."
  capabilities: ["KiCad","ngspice","CircuitJS1","SKiDL","PCB design","SPICE","programmable netlists","circuit simulation"]
  compatibility: [Codex]
  verification: static
  entryPoints: [README.md]
  resources:
    README.md:
      type: project
      description: Annotated pinned source inventory with dependencies, workflow guidance and verification limits.
---
