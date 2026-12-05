---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/seedance-2-5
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
    - seedance 2 5
    - Generate 4-30 second cinematic video with ByteDance Seedance 2.5 through
      fal.ai, Volcengine Ark, Runway, or ComfyUI Partner Nodes
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    reference/techniques.md:
      description: techniques from the pinned upstream tree.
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
      description: Entry point for seedance 2 5.
  omittedResources:
    - sourcePath: docs/PROVIDERS.md
      reason: Provider overview is retained by the OpenMontage provider refresh
        entries.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/seedance-2-5/SKILL.md
    mode: "100644"
    sha256: 64742d7acd63d1faaa56ce612d4b5d454c70f4ce36557add667d4fd9051f8745
  reference/techniques.md:
    sourcePath: .agents/skills/seedance-2-5/reference/techniques.md
    mode: "100644"
    sha256: 81c3bce470ae3b905704f94e10801904605b80c364a0b98dc78d737c45f39557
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
---

# Upstream
