---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/paperclip-create-plugin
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
    - paperclip create plugin
    - Create and develop external Paperclip plugins with the CLI-first workflow
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/doc/plugins/PLUGIN_AUTHORING_GUIDE.md:
      description: PLUGIN AUTHORING GUIDE from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for paperclip create plugin.
  omittedResources:
    - sourcePath: doc/AGENT-LIFECYCLE.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/DATABASE.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plugins/DISTRIBUTION-PLUGINS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plugins/LOCAL_PLUGIN_DEVELOPMENT.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plugins/PLUGIN_ENVIRONMENT_TASKS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plugins/PLUGIN_RUNNER_EXECUTION.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plugins/PLUGIN_SPEC.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: packages/plugins/sandbox-providers/boxd/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/plugins/sandbox-providers/createos/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/paperclip-create-plugin/SKILL.md
    mode: "100644"
    sha256: 6318d09f9d3aa64d583c577d1e5be2c75173a03d56d9b548db6d2318facf472a
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/plugins/PLUGIN_AUTHORING_GUIDE.md:
    sourcePath: doc/plugins/PLUGIN_AUTHORING_GUIDE.md
    mode: "100644"
    sha256: d9cbdbc97f6f3c5a2ce7b7777d7c2faf2cd021be63f2f44c87c8e6dde9e3694d
---

# Upstream
