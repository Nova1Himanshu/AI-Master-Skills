---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/character-animation-qa
licenses:
  - AGPL-3.0-only (repository)
  - MIT (upstream SKILL.md declaration; repository notice preserved)
licenseFiles:
  - LICENSE
dependencies:
  - Playwright
  - FFmpeg and ffprobe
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
    - character animation qa
    - Review local character animation with schema checks, Playwright browser
      previews, frame sampling, and FFmpeg/ffprobe final output checks.
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    SKILL.md:
      type: instructions
      description: Entry point for character animation qa.
  omittedResources: []
sourceKind: tree
fileMap:
  SKILL.md:
    sourcePath: .agents/skills/character-animation-qa/SKILL.md
    mode: "100644"
    sha256: 5f53eb7125349c7fb62d30eb450cb887d0c0e0cc4ebdb47cccbca51146c76371
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
---

# Upstream
