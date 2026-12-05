---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/canvas-procedural-animation
licenses:
  - AGPL-3.0-only (repository)
  - MIT (upstream SKILL.md declaration; repository notice preserved)
licenseFiles:
  - LICENSE
dependencies:
  - p5.js or Canvas
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds workflow-specific instructions
  separate from the OpenMontage production guide.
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
    - canvas procedural animation
    - "Use p5.js/canvas for local procedural character effects: particles,
      weather, squash/stretch, walk cycles, and environmental motion."
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for canvas procedural animation.
  omittedResources: []
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/canvas-procedural-animation/SKILL.md
    mode: "100644"
    sha256: 8bcfbc770b8d5a7ca31582d804821677ddc46e38df02f60166faf497df2b5c62
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
---

# Upstream
