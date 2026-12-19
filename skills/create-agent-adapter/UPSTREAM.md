---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/create-agent-adapter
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
    - create agent adapter
    - Create or modify Paperclip agent adapters across server, UI, and CLI
      surfaces
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/server/src/adapters/registry.ts:
      type: example
      description: registry.ts from the pinned upstream tree.
    references/upstream/ui/src/adapters/registry.ts:
      type: example
      description: registry.ts from the pinned upstream tree.
    references/upstream/cli/src/adapters/registry.ts:
      type: example
      description: registry.ts from the pinned upstream tree.
    references/upstream/pnpm-workspace.yaml.reference.txt:
      type: dependency
      description: pnpm workspace from the pinned upstream tree.
    references/upstream/package.json.reference.txt:
      type: dependency
      description: package from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for create agent adapter.
  omittedResources: []
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/create-agent-adapter/SKILL.md
    mode: "100644"
    sha256: c6eece6ed7303f5464eb8adecd28f77953906e7a300b0f4052108445fc0747d4
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/cli/src/adapters/registry.ts:
    sourcePath: cli/src/adapters/registry.ts
    mode: "100644"
    sha256: c247596c0bd33e103076996b4c1b0855fced853178eb911d39483cfcfc3e817e
  references/upstream/package.json.reference.txt:
    sourcePath: package.json
    mode: "100644"
    sha256: ae5477c60152b25b91961ca36ba9006f729d250bf70476a0c09d974f8ecbfdab
  references/upstream/pnpm-workspace.yaml.reference.txt:
    sourcePath: pnpm-workspace.yaml
    mode: "100644"
    sha256: 0037fcf2027577d662505981d4df5a6acb5a16c8830da04511c542154862012f
  references/upstream/server/src/adapters/registry.ts:
    sourcePath: server/src/adapters/registry.ts
    mode: "100644"
    sha256: cd2190c3cbd10ef8d6774afc7e5e1a55d7bd81afd13fbfe3c9c874b266a7b4b5
  references/upstream/ui/src/adapters/registry.ts:
    sourcePath: ui/src/adapters/registry.ts
    mode: "100644"
    sha256: 864901743fce81bbfd00aaceb2b50253424f7e0649a6b5b67b9f09efa943911b
---

# Upstream
