---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/maintain-storybook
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
    - maintain storybook
    - Keep Paperclip stories and their downstream catalog aligned with the
      feature map and production UI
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
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for maintain storybook.
  omittedResources:
    - sourcePath: DESIGN.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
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
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: maps/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/storybook-map/README.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: scripts/storybook-catalog.mjs
      reason: App-wide executable is available from the pinned Paperclip checkout;
        standalone behavioral verification is pending.
    - sourcePath: scripts/storybook-catalog.test.mjs
      reason: App-wide executable is available from the pinned Paperclip checkout;
        standalone behavioral verification is pending.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/maintain-storybook/SKILL.md
    mode: "100644"
    sha256: 66d685b88d28350f4223cd07bec639db17bfdca30abd22dba8c8193ac7d3c503
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/maintain-storybook/agents/openai.yaml
    mode: "100644"
    sha256: 2810bcfc7f38e49d40c23effff43c6e03a68ecd08f87ca3d7f6d3839d8a3a4f3
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/DEVELOPING.md:
    sourcePath: doc/DEVELOPING.md
    mode: "100644"
    sha256: 5c011ee8eacab8afb4858c53a7082a8f245944da3cc2a8b05c2c33647cf77e81
---

# Upstream
