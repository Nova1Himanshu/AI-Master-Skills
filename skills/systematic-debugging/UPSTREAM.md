---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/systematic-debugging
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Sibling skill test-driven-development
  - Sibling skill verification-before-completion
  - Bash for shell helpers; Node.js for JavaScript helpers where applicable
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
    sourcePath: skills/systematic-debugging/SKILL.md
    mode: "100644"
    sha256: 51c6435d98c83c42c96ba7c35725a0b2c376cd487fb1a4e6bd0ddbe7e33ef202
  condition-based-waiting-example.ts:
    sourcePath: skills/systematic-debugging/condition-based-waiting-example.ts
    mode: "100644"
    sha256: 40ae5ebe497fdf310200e43fe986552546d0a22837c0d39e855db1cfd33eb88e
  condition-based-waiting.md:
    sourcePath: skills/systematic-debugging/condition-based-waiting.md
    mode: "100644"
    sha256: e89fec8400d6cd50f43407cec9fab50976ba4d55d0ec2eb51c0bd68036b54c26
  defense-in-depth.md:
    sourcePath: skills/systematic-debugging/defense-in-depth.md
    mode: "100644"
    sha256: 1e175fb86fc357e58c6aebf5441e481e1b7868b4380c0456b63a17eefbd18ba7
  find-polluter.sh:
    sourcePath: skills/systematic-debugging/find-polluter.sh
    mode: "100755"
    sha256: dd7b8f13c4cc2a24b33ff87b18da9248f3e1c80a085c3316224f69ff0fa5c43c
  root-cause-tracing.md:
    sourcePath: skills/systematic-debugging/root-cause-tracing.md
    mode: "100644"
    sha256: 75b933b6a8c40bdb2031b10f21654395b56ec6ab6bc7b018c18d3fe57aeb7fb8
catalog:
  kind: skill
  capabilities:
    - failure reproduction
    - root cause analysis
    - diagnostics
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
