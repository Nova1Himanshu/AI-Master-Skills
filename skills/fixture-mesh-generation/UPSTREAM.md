---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 2d8b12f06b914986097883bd33760fd5ff77daf4
sourcePath: "skills/engineering-benchmark-design/SKILL.md"
sourceKind: blob
licenses: ["LicenseRef-Repository-Owner"]
licenseFiles: []
dependencies: ["Node.js 22+"]
changes: Original repository skill and procedural recipe. The pinned repository workflow informed evaluation. No external material was copied or separately relicensed.
validation: CAP-3D-001 exercises the recipe on four original synthetic fixture designs.
review: Recipe is declarative and chooses a fixed procedural mesh implementation.
catalog:
  kind: skill
  capabilities: ["fixture mesh generation", "3d modeling", "mesh topology"]
  compatibility: [Codex, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
  resources:
    active.json:
      description: Active recipe version and activation evidence.
    versions/v1.json:
      description: Exterior union recipe for connected hard-surface fixtures.
---
