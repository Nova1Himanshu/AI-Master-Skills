---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/3d-asset-generation
licenses:
  - AGPL-3.0-only (repository)
licenseFiles:
  - LICENSE
dependencies:
  - OpenMontage source at the pinned revision
  - Python 3.10+ and only the required backend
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
    - 3d asset generation
    - Generate, reconstruct, inspect, and route production 3D assets for
      OpenMontage worlds using Atlas Cloud, fal.ai, licensed catalogs, and
      Blender.
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/upstream/skills/creative/3d-world-generation.md:
      description: 3d world generation from the pinned upstream tree.
    references/upstream/requirements.txt:
      type: dependency
      description: requirements.txt from the pinned upstream tree.
    references/upstream/.node-version:
      type: dependency
      description: .node version from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for 3d asset generation.
  omittedResources:
    - sourcePath: docs/PROVIDERS.md
      reason: Provider overview is retained by the OpenMontage provider refresh
        entries.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/3d-asset-generation/SKILL.md
    mode: "100644"
    sha256: 331817c6f484b926d4f91254af2e4aca6ad28ff4140912836fd10c4b29fb7f1c
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/3d-asset-generation/agents/openai.yaml
    mode: "100644"
    sha256: 53cd286dd87314385c07f355b0aec27cba427827f610a293d9e831696f6ee435
  references/upstream/.node-version:
    sourcePath: .node-version
    mode: "100644"
    sha256: 0c4bf84f9bedd485b2c4eac05f59e35addc86ce7dbf0d90435528e04384c6314
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
  references/upstream/requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 2c3389f5baab3b017d61147f7728e8547acdcd317f044375f993012541f44a9a
  references/upstream/skills/creative/3d-world-generation.md:
    sourcePath: skills/creative/3d-world-generation.md
    mode: "100644"
    sha256: 700a03bece1533ef28987742c93f1b7f1d57acad4ab8ca9d4dd4f1a7a804b402
---

# Upstream
