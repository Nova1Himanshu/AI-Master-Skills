---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/honeycomb-tracing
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
    - honeycomb tracing
    - Trace Paperclip runs, requests, and full CI suites in Honeycomb
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/ci.md:
      description: ci from the pinned upstream tree.
    references/runtime.md:
      description: runtime from the pinned upstream tree.
    references/trace-design.md:
      description: trace design from the pinned upstream tree.
    references/upstream/doc/browser-performance-tracing.md:
      description: browser performance tracing from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for honeycomb tracing.
  omittedResources:
    - sourcePath: .agents/skills/fix-slow-queries/SKILL.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: doc/ci-profiling.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/observability.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: server/src/instrumentation.ts
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/honeycomb-tracing/SKILL.md
    mode: "100644"
    sha256: 455c06a713467e176d4e3e4cb1e91a056f784faa02541aaf8a1782f29ef94bdf
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/honeycomb-tracing/agents/openai.yaml
    mode: "100644"
    sha256: 631c058777a891206e7deb436c00a3449cb19d335ff57fc2196943515b822f55
  references/ci.md:
    sourcePath: .agents/skills/honeycomb-tracing/references/ci.md
    mode: "100644"
    sha256: bbdd02ca76512b01df599af587acbc30590647d9be6285817d00e25d9f801bd5
  references/runtime.md:
    sourcePath: .agents/skills/honeycomb-tracing/references/runtime.md
    mode: "100644"
    sha256: 55de6d1679f49e15e4d01bae6f3c94f5e62a38fdef9336099aee7f33ac12cd61
  references/trace-design.md:
    sourcePath: .agents/skills/honeycomb-tracing/references/trace-design.md
    mode: "100644"
    sha256: 7e5cb8cd14dcdc223cb40e1781a305ca079a5b7609e1a4abb9adf147fd02eb67
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/browser-performance-tracing.md:
    sourcePath: doc/browser-performance-tracing.md
    mode: "100644"
    sha256: 0977ee0586ec01b2a666785bf4ac1c5290929f9fa762b4fac01533c054f0217b
---

# Upstream
