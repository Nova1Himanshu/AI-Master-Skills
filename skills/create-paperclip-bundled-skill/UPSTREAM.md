---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/create-paperclip-bundled-skill
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Paperclip source or matching instance at the pinned revision
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds repository-specific operating or
  development guidance beyond the prior Batch 001-A entries.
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
    - create paperclip bundled skill
    - Turn an idea, tweet, or task into a skill in the Paperclip skills catalog
      (packages/skills-catalog)
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    examples/external-reference.md:
      description: external reference from the pinned upstream tree.
    examples/new-local-skill.md:
      description: new local skill from the pinned upstream tree.
    references/upstream/packages/skills-catalog/package.json:
      type: dependency
      description: package from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for create paperclip bundled skill.
  omittedResources:
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/create-paperclip-bundled-skill/SKILL.md
    mode: "100644"
    sha256: edbb178cd4d5cc903c692e5716e5be89395b566b2c89959346cb44ad13dc7ee6
  examples/external-reference.md:
    sourcePath: .agents/skills/create-paperclip-bundled-skill/examples/external-reference.md
    mode: "100644"
    sha256: 6d340e62dfbe8de467c03312511b2c5ec795ace0f682228be0ad8ce5c20b386a
  examples/new-local-skill.md:
    sourcePath: .agents/skills/create-paperclip-bundled-skill/examples/new-local-skill.md
    mode: "100644"
    sha256: 3e1c3b5cbeecb3cca4a5aa896145c3599a732d002add12f82abdbd6e4a250343
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/packages/skills-catalog/package.json:
    sourcePath: packages/skills-catalog/package.json
    mode: "100644"
    sha256: cb55092a6df4c094e766c393e0f41e079c79faceeae3c59bf1cd298c9ce2a76c
---

# Upstream
