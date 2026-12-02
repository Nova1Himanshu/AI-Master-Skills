---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/garden-inbox
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Paperclip checkout at the pinned revision
  - Node.js 24.11+
  - pnpm 9.15.4
  - Git and gh if needed for live repository inspection
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds repository-specific operating or
  development guidance beyond the prior Batch 001-A entries.
validation: Pinned upstream fixture tests passed on Windows with networking,
  writes and subprocesses disabled. Live Paperclip and GitHub actions remain
  unverified.
review: Inspected the pinned entry and mapped resource types, external calls,
  access to credentials and potential workspace side effects. Use reviewed
  upstream checkout dependencies for app commands. Source license does not cover
  model weights or separately licensed assets.
catalog:
  kind: skill
  capabilities:
    - garden inbox
    - Scan a Paperclip user's Mine inbox, classify reversible archive
      candidates, request checkbox confirmation, and archive only accepted
      selections
  compatibility:
    - Codex
    - Paperclip
    - Windows
  entryPoints:
    - SKILL.md
  verification: tested
  resources:
    scripts/garden-inbox.mjs:
      type: script
      description: garden inbox from the pinned upstream tree.
    scripts/garden-inbox.test.mjs:
      type: script
      description: garden inbox.test from the pinned upstream tree.
      requires:
        - scripts/garden-inbox.mjs
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for garden inbox.
      requires:
        - scripts/garden-inbox.mjs
  omittedResources:
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/garden-inbox/SKILL.md
    mode: "100644"
    sha256: 654c623635faf67cd10ae5bbb4a9a2631a4dc28ce5443f745f141444ddee429c
  scripts/garden-inbox.mjs:
    sourcePath: .agents/skills/garden-inbox/scripts/garden-inbox.mjs
    mode: "100755"
    sha256: a4feb77d6790b87628380cc7c2046986b3be03dfdaa263a5d3b22fd6f673cc75
  scripts/garden-inbox.test.mjs:
    sourcePath: .agents/skills/garden-inbox/scripts/garden-inbox.test.mjs
    mode: "100644"
    sha256: 39820047a1b7c6ceb7149c841488642cb5bdc7994314a056d1b92c1ceb3c47fd
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
---

# Upstream
