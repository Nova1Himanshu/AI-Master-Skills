---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/svg-character-animation
licenses:
  - AGPL-3.0-only (repository)
  - MIT (upstream SKILL.md declaration; repository notice preserved)
licenseFiles:
  - LICENSE
dependencies:
  - GSAP or the selected frame-driven runtime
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
    - svg character animation
    - Animate SVG character rigs with GSAP, CSS transforms, Remotion frame
      control, and HyperFrames-compatible browser previews.
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    SKILL.md:
      type: instructions
      description: Entry point for svg character animation.
  omittedResources: []
sourceKind: tree
fileMap:
  SKILL.md:
    sourcePath: .agents/skills/svg-character-animation/SKILL.md
    mode: "100644"
    sha256: b6c51f692d0afe547ebdda56c19d4e501664c169f42c96b9245c9d4a0bd95c3c
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
---

# Upstream
