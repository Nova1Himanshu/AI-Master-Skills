---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/fix-slow-queries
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
    - fix slow queries
    - Diagnose and fix slow Paperclip PostgreSQL queries using Cloud and Neon
      evidence, local reproduction, performance and result comparisons,
      regression tests, and a PR with passing checks
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/cloud-discovery.md:
      description: cloud discovery from the pinned upstream tree.
    references/local-proof.md:
      description: local proof from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for fix slow queries.
  omittedResources:
    - sourcePath: .agents/skills/check-pr/SKILL.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: .agents/skills/prcheckloop/SKILL.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: .agents/skills/prepare-paperclip-pr/SKILL.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/fix-slow-queries/SKILL.md
    mode: "100644"
    sha256: 0904852076325a4148a2020dd171ddec2fe06bccac77889320e78c6d497d4ccd
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/fix-slow-queries/agents/openai.yaml
    mode: "100644"
    sha256: a42c03d26cacbcdd3c89c659cd808cf25c441049f16e9c08b73a5e3f7dbb5b17
  references/cloud-discovery.md:
    sourcePath: .agents/skills/fix-slow-queries/references/cloud-discovery.md
    mode: "100644"
    sha256: 37f4a3744068f131ab4962539fe24e5588594136f95ab2c1fd182ce9bf438779
  references/local-proof.md:
    sourcePath: .agents/skills/fix-slow-queries/references/local-proof.md
    mode: "100644"
    sha256: 3bfc88f9402f1ae50ce740af06e8bdb1e46cdd36fac2366a48251baeb108147f
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
---

# Upstream
