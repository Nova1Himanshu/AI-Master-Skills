---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/pose-library-design
licenses:
  - AGPL-3.0-only (repository)
  - MIT (upstream SKILL.md declaration; repository notice preserved)
licenseFiles:
  - LICENSE
dependencies: []
changes: Preserved the native entry point byte-for-byte. Adds workflow-specific
  instructions separate from the OpenMontage production guide.
validation: Verified pinned Git blobs, portable paths, local references and
  license notices. App commands, authenticated services and model execution were
  not run.
review: Inspected the pinned entry and mapped resource types, external calls,
  access to credentials and potential workspace side effects. Use reviewed
  upstream checkout dependencies for app commands. Source license does not cover
  model weights or separately licensed assets.
catalog:
  kind: skill
  capabilities:
    - pose library design
    - Design reusable 2D character pose libraries, action cycles, and expression
      states for data-driven animation.
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    SKILL.md:
      type: instructions
      description: Entry point for pose library design.
  omittedResources: []
sourceKind: tree
fileMap:
  SKILL.md:
    sourcePath: .agents/skills/pose-library-design/SKILL.md
    mode: "100644"
    sha256: a874aaf1b43f25fa9080b89173e356eaa0608c990538336c725969f69d714a3b
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
---

# Upstream
