---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/writing-plans
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Sibling skill executing-plans
  - Sibling skill subagent-driven-development
  - Sibling skill using-git-worktrees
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
    sourcePath: skills/writing-plans/SKILL.md
    mode: "100644"
    sha256: a6c67c1900064347c2a329990dd3c555657c51c3ec53b259a08aa01a2c26139a
catalog:
  kind: skill
  capabilities:
    - implementation plans
    - test steps
    - review criteria
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
