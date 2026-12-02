---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/diagnose-why-work-stopped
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
    - diagnose why work stopped
    - Compatibility entry point for failed, stalled, looping, or over-recovered
      Paperclip work
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/upstream-agents/skills/fix-failed-paperclip-run/upstream-instructions.md:
      type: documentation
      description: SKILL from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for diagnose why work stopped.
  omittedResources:
    - sourcePath: .agents/skills/fix-failed-paperclip-run/references/failure-patterns.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: skills/paperclip/references/run-diagnostics.md
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/diagnose-why-work-stopped/SKILL.md
    mode: "100644"
    sha256: e0de2685a6610718bfea6acacc9f59d154744948acfa227bc6a995c15f9106db
  references/upstream/upstream-agents/skills/fix-failed-paperclip-run/upstream-instructions.md:
    sourcePath: .agents/skills/fix-failed-paperclip-run/SKILL.md
    mode: "100644"
    sha256: 6047bc841950ec7a52a1e2ee9990bc76af1789a57efdeb3413f31bad42527fb9
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
---

# Upstream
