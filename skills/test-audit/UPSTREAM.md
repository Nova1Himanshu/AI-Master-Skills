---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/test-audit
licenses:
  - MIT
  - MIT (upstream notice)
licenseFiles:
  - LICENSE
  - NOTICE.md
dependencies:
  - Paperclip checkout at the pinned revision
  - Node.js 24.11+
  - pnpm 9.15.4
changes: Preserved the native entry point byte-for-byte. Adds
  repository-specific operating or development guidance beyond the prior Batch
  001-A entries.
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
    - test audit
    - Garden the test suite by finding and removing redundant, vacuous, or
      implementation-coupled tests while preserving useful regression coverage
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    CAMPAIGN.md:
      description: CAMPAIGN from the pinned upstream tree.
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/audit.md:
      description: audit from the pinned upstream tree.
    references/paperclip.md:
      description: paperclip from the pinned upstream tree.
    references/validation.md:
      description: validation from the pinned upstream tree.
    SKILL.md:
      type: instructions
      description: Entry point for test audit.
  omittedResources:
    - sourcePath: doc/DEVELOPING.md
      reason: Shared development guide is retained with the Storybook maintenance and
        review entries.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  CAMPAIGN.md:
    sourcePath: .agents/skills/test-audit/CAMPAIGN.md
    mode: "100644"
    sha256: 3c5c5c72db5e6ca7e08c22b49684972ed95e69620f95e0ee45d6b046417aab6c
  NOTICE.md:
    sourcePath: .agents/skills/test-audit/NOTICE.md
    mode: "100644"
    sha256: c217f65624af160839e56980720c7953bb61f4f7ad844143da41773539253b55
  SKILL.md:
    sourcePath: .agents/skills/test-audit/SKILL.md
    mode: "100644"
    sha256: 5944c84f8afd09d4cfbc7df6e2992da702e7eb089d1f219aad54f82442e45b2e
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/test-audit/agents/openai.yaml
    mode: "100644"
    sha256: 886c9a7be2f96df13affd246d1b2ba60ac3c6acc483e6bf3c67c937219ebe3bb
  references/audit.md:
    sourcePath: .agents/skills/test-audit/references/audit.md
    mode: "100644"
    sha256: 7328755ef48a279bdead6c45b148cbfc3007057f27b9a5988352d10ea2e3dc45
  references/paperclip.md:
    sourcePath: .agents/skills/test-audit/references/paperclip.md
    mode: "100644"
    sha256: 226dd44b05d0672fb4dd83d85d10b9ee34fd4610e030a75a7b26e07806e4a090
  references/validation.md:
    sourcePath: .agents/skills/test-audit/references/validation.md
    mode: "100644"
    sha256: 9ba1c0b46509a032b405642978cf0cc2c5dc891780533ac671faa3bcb4276394
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
---

# Upstream
