---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/fix-failed-paperclip-run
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
    - fix failed paperclip run
    - Diagnose and fix failed, stuck, slow, or incorrectly blocked Paperclip
      tasks and runs
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/failure-patterns.md:
      description: failure patterns from the pinned upstream tree.
    references/upstream/skills/paperclip/references/run-diagnostics.md:
      description: run diagnostics from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for fix failed paperclip run.
  omittedResources:
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/fix-failed-paperclip-run/SKILL.md
    mode: "100644"
    sha256: 6047bc841950ec7a52a1e2ee9990bc76af1789a57efdeb3413f31bad42527fb9
  references/failure-patterns.md:
    sourcePath: .agents/skills/fix-failed-paperclip-run/references/failure-patterns.md
    mode: "100644"
    sha256: 9ed7938392dda9d061cbf9c6da5a98e4546741e75ccad735c5a3426ea52cdaeb
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/skills/paperclip/references/run-diagnostics.md:
    sourcePath: skills/paperclip/references/run-diagnostics.md
    mode: "100644"
    sha256: 4885f3be1356eca3c5c952a7773935438606651fd67aa38c1fd6293aa6b331a3
---

# Upstream
