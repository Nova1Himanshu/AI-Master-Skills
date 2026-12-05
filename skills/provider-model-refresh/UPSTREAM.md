---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/provider-model-refresh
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
    - provider model refresh
    - Use the September 2026 image, video, speech and Avatar V adapters with
      explicit model/host contracts.
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/docs/provider-update-plan-2026-10-03.md:
      description: provider update plan 2026 10 03 from the pinned upstream tree.
    references/upstream/requirements.txt:
      type: dependency
      description: requirements.txt from the pinned upstream tree.
    references/upstream/.node-version:
      type: dependency
      description: .node version from the pinned upstream tree.
    references/upstream/docs/PROVIDERS.md:
      description: PROVIDERS from the pinned upstream tree.
    references/upstream/tools/provider_contracts/atlas_refresh.json:
      description: atlas refresh from the pinned upstream tree.
    references/upstream/tools/provider_contracts/bfl_flux3.json:
      description: bfl flux3 from the pinned upstream tree.
    references/upstream/tools/provider_contracts/fal_models.json:
      description: fal models from the pinned upstream tree.
    references/upstream/tools/provider_contracts/heygen_catalog.json:
      description: heygen catalog from the pinned upstream tree.
    references/upstream/tools/provider_contracts/ltx_refresh.json:
      description: ltx refresh from the pinned upstream tree.
    references/upstream/tools/provider_contracts/pika_h3_flex.json:
      description: pika h3 flex from the pinned upstream tree.
    references/upstream/tools/provider_contracts/replicate_refresh.json:
      description: replicate refresh from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for provider model refresh.
  omittedResources:
    - sourcePath: .agents/skills/provider-refresh-oct23/SKILL.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/provider-model-refresh/SKILL.md
    mode: "100644"
    sha256: c114cba6d39a59b8ee964f7fbf3dc492e3e9eb3a39ee6e5015d229dbd19e22ea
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
  references/upstream/docs/provider-update-plan-2026-10-03.md:
    sourcePath: docs/provider-update-plan-2026-10-03.md
    mode: "100644"
    sha256: a03c26936b7b28e9ff3225b712831f101e65e7bc11ab40781a0cc6a999d92f6c
  references/upstream/requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 2c3389f5baab3b017d61147f7728e8547acdcd317f044375f993012541f44a9a
  references/upstream/tools/provider_contracts/atlas_refresh.json:
    sourcePath: tools/provider_contracts/atlas_refresh.json
    mode: "100644"
    sha256: a5c8bfeae2b7bb53ec83da0c0a81466c19bd5c31e248afd4d3ce711155579fb6
  references/upstream/tools/provider_contracts/bfl_flux3.json:
    sourcePath: tools/provider_contracts/bfl_flux3.json
    mode: "100644"
    sha256: fbc2d1f90814fb1280fac4b573eeba536749e10fa24a381cb9cf563818abd2ca
  references/upstream/tools/provider_contracts/fal_models.json:
    sourcePath: tools/provider_contracts/fal_models.json
    mode: "100644"
    sha256: e0578ad493f671a48df76c3afa7d3035f38e42ec42af85da5fd12dec67a7a9f7
  references/upstream/tools/provider_contracts/heygen_catalog.json:
    sourcePath: tools/provider_contracts/heygen_catalog.json
    mode: "100644"
    sha256: d7cdfe0cc199aacd7825dfa539fa203dbf2a5e2878e3e0ee5e2f4ad01cd8dcc5
  references/upstream/tools/provider_contracts/ltx_refresh.json:
    sourcePath: tools/provider_contracts/ltx_refresh.json
    mode: "100644"
    sha256: fcbf59e112ad41d1923317629d24a4e240e9a46038b653e8f935b7890d6ff972
  references/upstream/tools/provider_contracts/pika_h3_flex.json:
    sourcePath: tools/provider_contracts/pika_h3_flex.json
    mode: "100644"
    sha256: 135ecc223c2186b00ef484c47070bfb012b444ffe03f3b8481c7b20886b640b7
  references/upstream/tools/provider_contracts/replicate_refresh.json:
    sourcePath: tools/provider_contracts/replicate_refresh.json
    mode: "100644"
    sha256: 7a020fd0fe50362821b7f4c0bf2c1b28bd101b6fd1af61e8dfa361eacc79d423
---

# Upstream
