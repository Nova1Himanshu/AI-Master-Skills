---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/company-creator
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
    - company creator
    - Create agent company packages that conform to agentcompanies/v1
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/companies-spec.md:
      description: companies spec from the pinned upstream tree.
    references/example-company.md:
      description: example company from the pinned upstream tree.
    references/from-repo-guide.md:
      description: from repo guide from the pinned upstream tree.
    references/upstream/docs/companies/companies-spec.md:
      description: companies spec from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for company creator.
  omittedResources:
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/company-creator/SKILL.md
    mode: "100644"
    sha256: de1239af214b1e1c55e3d92cf9ed68258bf312b2ab400641ae77dadeabf615bc
  references/companies-spec.md:
    sourcePath: .agents/skills/company-creator/references/companies-spec.md
    mode: "100644"
    sha256: 19938d5888ad9b1e3d07488d746056edb747c49eb7529b5b55c66709cf09ee7b
  references/example-company.md:
    sourcePath: .agents/skills/company-creator/references/example-company.md
    mode: "100644"
    sha256: c2958bbb85d047c13365c7b30adb077bce5377c1d8937de863eecf7d758206f2
  references/from-repo-guide.md:
    sourcePath: .agents/skills/company-creator/references/from-repo-guide.md
    mode: "100644"
    sha256: 1e0adcec7db84da1af3415d5532a7051a2d50750e5fe9b931649fce950c7b54b
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/docs/companies/companies-spec.md:
    sourcePath: docs/companies/companies-spec.md
    mode: "100644"
    sha256: 842593181cea94789997da9de4a56e84bc348490a95c8332404352274adf6d28
---

# Upstream
