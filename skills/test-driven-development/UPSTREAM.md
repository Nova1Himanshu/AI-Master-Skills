---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/test-driven-development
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
    sourcePath: skills/test-driven-development/SKILL.md
    mode: "100644"
    sha256: 64b03fce4aee5a97a93160cea8111f3ba13a17b7c001db4bd5836d67fd10705d
  writing-good-tests.md:
    sourcePath: skills/test-driven-development/writing-good-tests.md
    mode: "100644"
    sha256: 51471c853306ff92ca8bb41dcaea05f31c0e46b03651f8f3c99754b7172f4ae1
catalog:
  kind: skill
  capabilities:
    - TDD
    - red green refactor
    - regression tests
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
