---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/finishing-a-development-branch
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies: []
changes: Mapped plugin-qualified names to registry names and clarified host
  precedence and optional plugin hooks. Retained standalone registry entry
  point.
validation: Compared upstream tree and MIT license at v7.0.2; checked packaged
  files, registry metadata and link resolution. Helper source was reviewed
  separately; live agent or browser behavior was not exercised.
review: Reviewed packaged regular Git blobs and local instructions. Plugin hooks
  and installers are kept upstream; opt-in helpers inherit host authorization
  and task-scoped access.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: a37e0e9697144819e1d965176ac4ae5bc3fa02d11e7812036bbcadf6dafe2400
  SKILL.md:
    sourcePath: skills/finishing-a-development-branch/SKILL.md
    mode: "100644"
    sha256: 8db5a922b242dd4e1bf824cb91c13b3e8d8e8a86d6ceaf7f0774eb9cce909d65
catalog:
  kind: skill
  capabilities:
    - integration options
    - branch cleanup
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
