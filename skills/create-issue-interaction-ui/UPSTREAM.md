---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/create-issue-interaction-ui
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
    - create issue interaction ui
    - Add a new Paperclip issue-thread interaction kind end-to-end
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/packages/shared/src/constants.ts:
      type: example
      description: constants.ts from the pinned upstream tree.
    references/upstream/packages/shared/src/types/issue.ts:
      type: example
      description: issue.ts from the pinned upstream tree.
    references/upstream/packages/shared/src/types/index.ts:
      type: example
      description: index.ts from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for create issue interaction ui.
  omittedResources:
    - sourcePath: doc/connections/CONNECTOR-PLAYBOOK.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/create-issue-interaction-ui/SKILL.md
    mode: "100644"
    sha256: 8d64dd458b80585f9b95d78afbabeda08de47fed4bb2328707156d7874249ca8
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/packages/shared/src/constants.ts:
    sourcePath: packages/shared/src/constants.ts
    mode: "100644"
    sha256: 84211d46c90ef21965bca6a5c5023f60d5529b0051662c97b7de4da91f7dbd13
  references/upstream/packages/shared/src/types/index.ts:
    sourcePath: packages/shared/src/types/index.ts
    mode: "100644"
    sha256: f54d10af91e2bfe167ae535baf886e03560d73eec7c2ba0f8d65586a01fdfea7
  references/upstream/packages/shared/src/types/issue.ts:
    sourcePath: packages/shared/src/types/issue.ts
    mode: "100644"
    sha256: b5ffcd3ba58f56447103110626066244cb15fcddaaab2e5f21eaf67e10ce0fc5
---

# Upstream
