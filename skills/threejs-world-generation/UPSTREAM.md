---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/threejs-world-generation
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
    - threejs world generation
    - Build deterministic, editable, free-viewpoint Three.js worlds from text or
      structured briefs
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/world-spec.md:
      description: world spec from the pinned upstream tree.
    references/worldclaw-principles.md:
      description: worldclaw principles from the pinned upstream tree.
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
      description: Entry point for threejs world generation.
  omittedResources:
    - sourcePath: docs/PROVIDERS.md
      reason: Provider overview is retained by the OpenMontage provider refresh
        entries.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/threejs-world-generation/SKILL.md
    mode: "100644"
    sha256: e968e59d528ef57dd361492c3e697ddbac82407b21d5d7aad62b6798a8ff8c37
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/threejs-world-generation/agents/openai.yaml
    mode: "100644"
    sha256: daf5d5ae36d19215dcfa20eced2e499a803b7a53448c58a67239e4b4b3543001
  references/world-spec.md:
    sourcePath: .agents/skills/threejs-world-generation/references/world-spec.md
    mode: "100644"
    sha256: 86d2c11126bc04e59b26b0a53e8218f5ebb88a89bdaf2ea98ea7e773927a7725
  references/worldclaw-principles.md:
    sourcePath: .agents/skills/threejs-world-generation/references/worldclaw-principles.md
    mode: "100644"
    sha256: 58758c0414ab517edbba4d326b9549203bfc4d96f414ef481332f3dffd8d8e99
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
