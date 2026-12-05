---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/review-storybook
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
    - review storybook
    - Review Paperclip stories for a feature or change using the Storybook
      catalog, production source, and existing browser tests
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/upstream/doc/DEVELOPING.md:
      description: DEVELOPING from the pinned upstream tree.
    references/upstream/tests/storybook-visual/storybook-visual.spec.ts:
      type: example
      description: storybook visual.spec.ts from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for review storybook.
  omittedResources:
    - sourcePath: doc/AGENT-ARTIFACTS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/case-handoffs.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/chat-connector-development.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/ci-workflows.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/database-backups.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/DATABASE.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/heartbeat-internals.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/hot-restart-deploys.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/instance-configuration.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/integration-api-notes.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/ISSUE-PRIVACY.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/RUNNER-INTEGRATION-PLAYBOOK.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/runner-internals.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/skills-and-teams-catalog.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/STORYBOOK-DEPLOYMENT.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/test-infrastructure.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/ui-internals.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/workspace-repositories.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/workspace-restore-locks.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/workspace-storage.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/worktrees.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/agent-access-map/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/feature-map/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/storybook-map/README.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/review-storybook/SKILL.md
    mode: "100644"
    sha256: 17b8db7d9696e99bb48b7d23c460aac4f541e2a6803cba71a61483c629184e3d
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/review-storybook/agents/openai.yaml
    mode: "100644"
    sha256: 561230bac795bb9acf74fad8be7cd1a6e99927176e3a60396173bdd1c9f4a385
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/DEVELOPING.md:
    sourcePath: doc/DEVELOPING.md
    mode: "100644"
    sha256: 5c011ee8eacab8afb4858c53a7082a8f245944da3cc2a8b05c2c33647cf77e81
  references/upstream/tests/storybook-visual/storybook-visual.spec.ts:
    sourcePath: tests/storybook-visual/storybook-visual.spec.ts
    mode: "100644"
    sha256: 29380f2649665907a6be2e6cc02b1c76ed83139b6de7b93598317517f3409eef
---

# Upstream
