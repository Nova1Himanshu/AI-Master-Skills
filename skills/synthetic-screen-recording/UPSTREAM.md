---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .agents/skills/synthetic-screen-recording
licenses:
  - AGPL-3.0-only (repository)
  - MIT (upstream SKILL.md declaration; repository notice preserved)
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
    - synthetic screen recording
    - Synthetic terminal-style screen recording guidance for Remotion
      `TerminalScene`.
  compatibility:
    - Codex
    - OpenMontage
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/remotion-composer/src/components/TerminalScene.tsx:
      type: example
      description: TerminalScene.tsx from the pinned upstream tree.
    references/upstream/remotion-composer/src/components/index.ts:
      type: example
      description: index.ts from the pinned upstream tree.
    references/upstream/remotion-composer/src/Explainer.tsx:
      type: example
      description: Explainer.tsx from the pinned upstream tree.
    references/upstream/remotion-composer/package.json:
      type: dependency
      description: package from the pinned upstream tree.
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
      description: Entry point for synthetic screen recording.
  omittedResources: []
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/synthetic-screen-recording/SKILL.md
    mode: "100644"
    sha256: 352bcc1435ef931bcdcb37422354b4c91bfe117c573f006aaf6db11601db5397
  references/upstream/.node-version:
    sourcePath: .node-version
    mode: "100644"
    sha256: 0c4bf84f9bedd485b2c4eac05f59e35addc86ce7dbf0d90435528e04384c6314
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0
  references/upstream/remotion-composer/package.json:
    sourcePath: remotion-composer/package.json
    mode: "100644"
    sha256: 1fa409e3f5015acf76347c036d3f500c3333ce5f722762e217bba856748d6398
  references/upstream/remotion-composer/src/Explainer.tsx:
    sourcePath: remotion-composer/src/Explainer.tsx
    mode: "100644"
    sha256: 661c1fd1cbcdebd8816578c650d57c441d5d5cc916ce810f65f8e21f3f0b8096
  references/upstream/remotion-composer/src/components/TerminalScene.tsx:
    sourcePath: remotion-composer/src/components/TerminalScene.tsx
    mode: "100644"
    sha256: ae54889d5bb19bbfa351b87d6111932de2771faba4f971c066999967a2e713ad
  references/upstream/remotion-composer/src/components/index.ts:
    sourcePath: remotion-composer/src/components/index.ts
    mode: "100644"
    sha256: 33a1dfc5971eff5314ad0ee36cdb67bee871606571340c698411b03c598e8329
  references/upstream/requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 2c3389f5baab3b017d61147f7728e8547acdcd317f044375f993012541f44a9a
---

# Upstream
