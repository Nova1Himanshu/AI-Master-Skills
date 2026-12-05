---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/maintain-verification-skill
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
    - maintain verification skill
    - Keep a project's verification skill and product/agent access maps aligned
      with current source and real evidence
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/upstream/upstream-agents/skills/create-verification-skill/references/feature-map-example/README.md:
      description: README from the pinned upstream tree.
    references/upstream/upstream-agents/skills/create-verification-skill/references/feature-map-example/create-note.md:
      description: create note from the pinned upstream tree.
    references/upstream/upstream-agents/skills/create-verification-skill/references/feature-map-example/search.md:
      description: search from the pinned upstream tree.
    SKILL.md:
      type: instructions
      description: Entry point for maintain verification skill.
  omittedResources:
    - sourcePath: maps/agent-access-map/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/feature-map/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: maps/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: scripts/check-maps.mjs
      reason: App-wide executable is available from the pinned Paperclip checkout;
        standalone behavioral verification is pending.
    - sourcePath: scripts/check-maps.test.mjs
      reason: App-wide executable is available from the pinned Paperclip checkout;
        standalone behavioral verification is pending.
sourceKind: tree
fileMap:
  references/upstream/upstream-agents/skills/create-verification-skill/references/feature-map-example/README.md:
    sourcePath: .agents/skills/create-verification-skill/references/feature-map-example/README.md
    mode: "100644"
    sha256: cb7bd782cf89968a4ba3d58a5151db837430db92d19a6f52a906973b77b516ba
  references/upstream/upstream-agents/skills/create-verification-skill/references/feature-map-example/create-note.md:
    sourcePath: .agents/skills/create-verification-skill/references/feature-map-example/create-note.md
    mode: "100644"
    sha256: 644a44c74f35d38c2feb7cd05a0121fdebbb623e8dc376c185b565a581d1ccf7
  references/upstream/upstream-agents/skills/create-verification-skill/references/feature-map-example/search.md:
    sourcePath: .agents/skills/create-verification-skill/references/feature-map-example/search.md
    mode: "100644"
    sha256: 6e87b9e7f2791a7776ba1bb83f371cd285c306c67f19d245cc4dd6ca3015c823
  NOTICE.md:
    sourcePath: .agents/skills/maintain-verification-skill/NOTICE.md
    mode: "100644"
    sha256: 59cc9319394825594da2c8f05c9be03919c3fc8373112c89e204f1acb8863ff2
  SKILL.md:
    sourcePath: .agents/skills/maintain-verification-skill/SKILL.md
    mode: "100644"
    sha256: 188080b393cfc8373eee2de49989960f45af6cea39b490251269ec1bad87fd91
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/maintain-verification-skill/agents/openai.yaml
    mode: "100644"
    sha256: a1499d95abd8447558c535fe5554adcc3c9b988a0a39264a6283d430effe1e94
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
---

# Upstream
