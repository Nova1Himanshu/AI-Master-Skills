---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/executing-plans
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Sibling skill finishing-a-development-branch
  - Sibling skill requesting-code-review
  - Sibling skill subagent-driven-development
  - Sibling skill systematic-debugging
  - Sibling skill test-driven-development
  - Sibling skill using-git-worktrees
  - Sibling skill verification-before-completion
  - Sibling skill writing-plans
changes: Mapped plugin-qualified names to registry names and clarified host
  precedence and optional plugin hooks. Linked repository-level references at
  the pinned upstream commit. Retained standalone registry entry point.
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
    sourcePath: skills/executing-plans/SKILL.md
    mode: "100644"
    sha256: deaf176fa179827e80f2ea3101db3ea90fdf562ebef340eba761e4687940f5f5
  scripts/task-done:
    sourcePath: skills/executing-plans/scripts/task-done
    mode: "100755"
    sha256: ac0b5ebafc7d471507b7e94d88da77a11f187ba277c8d48fefaf8ff3e4fee50e
  scripts/task-start:
    sourcePath: skills/executing-plans/scripts/task-start
    mode: "100755"
    sha256: 4ae7ce3b6777c3240af786197836a6b4bbf3b0ee831c25f147c149ea8db54a21
catalog:
  kind: skill
  capabilities:
    - plan execution
    - test evidence
    - regression verification
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
