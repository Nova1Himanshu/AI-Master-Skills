---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/brainstorming
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Sibling skill writing-plans
  - Bash for shell helpers; Node.js for JavaScript helpers where applicable
changes: Mapped plugin-qualified names to registry names and clarified host
  precedence and optional plugin hooks. Retained standalone registry entry
  point. Tightened routing and documented loopback, privacy, and remote branding
  controls for the optional visual companion.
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
    sourcePath: skills/brainstorming/SKILL.md
    mode: "100644"
    sha256: 2c9ca71f94886f9ca9f4aef055f7cafb3e1a9bdf3aeebf8f4cb547c69405d207
  builder-check-prompt.md:
    sourcePath: skills/brainstorming/builder-check-prompt.md
    mode: "100644"
    sha256: 36d51a4723d6f0a3ce5811a0ea3b3a8424f07533947e1355f5d8cb8cce40c55e
  scripts/frame-template.html:
    sourcePath: skills/brainstorming/scripts/frame-template.html
    mode: "100644"
    sha256: 6a8a4e58bd6a44b904e2e3c57de774481d909204597e1498de53f1b2fecc4c4e
  scripts/helper.js:
    sourcePath: skills/brainstorming/scripts/helper.js
    mode: "100644"
    sha256: 43c6d69954a46ec34a2a262bcc62a9a7e83e839c739f199cb72646d397c686e3
  scripts/server.cjs:
    sourcePath: skills/brainstorming/scripts/server.cjs
    mode: "100644"
    sha256: 763abf96510e0b892a1141397b31aa82ef900cf87ed34dde94bc8782baf4a7ca
  scripts/start-server.sh:
    sourcePath: skills/brainstorming/scripts/start-server.sh
    mode: "100755"
    sha256: 314dd68dc00e8dd94c7491aca8a5f004c7fddffc161e2b07482f29f48d13659a
  scripts/stop-server.sh:
    sourcePath: skills/brainstorming/scripts/stop-server.sh
    mode: "100755"
    sha256: 0b5ccbbd57f62d3ed88993f7940b5ee0e5c0fc9b21c550c623da4f6292e47daf
  visual-companion.md:
    sourcePath: skills/brainstorming/visual-companion.md
    mode: "100644"
    sha256: 6ffcb038b53254bd31debaa15e12dcd4ff24bd63d690e0b644ac6396701cf2e2
catalog:
  kind: skill
  capabilities:
    - requirements discovery
    - design tradeoffs
    - design review
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
---

# Upstream
