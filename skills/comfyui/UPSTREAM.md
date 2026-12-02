---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/comfyui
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
    - comfyui
    - Use when working with ComfyUI workflows in OpenMontage, including
      comfyui_image/comfyui_video/comfyui_music, custom
      workflow_json/workflow_path inputs, output_node selection, missing model
      setup, LoRA
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/docs/PROVIDERS.md:
      description: PROVIDERS from the pinned upstream tree.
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
      description: Entry point for comfyui.
  omittedResources:
    - sourcePath: .agents/skills/provider-model-refresh/SKILL.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .agents/skills/provider-refresh-oct23/SKILL.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: docs/provider-update-plan-2026-10-03.md
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/comfyui/SKILL.md
    mode: "100644"
    sha256: 729387378f026de95af5c71957c196c193c75db3310e664a7bad664bbe244ad8
  references/upstream/.node-version:
    sourcePath: .node-version
    mode: "100644"
    sha256: 0c4bf84f9bedd485b2c4eac05f59e35addc86ce7dbf0d90435528e04384c6314
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
  references/upstream/docs/PROVIDERS.md:
    sourcePath: docs/PROVIDERS.md
    mode: "100644"
    sha256: b22c48964e87711a7150b8bb5ad800661d41f02ce8f667e2c3ed04adf4151b05
  references/upstream/requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 2c3389f5baab3b017d61147f7728e8547acdcd317f044375f993012541f44a9a
---

# Upstream
