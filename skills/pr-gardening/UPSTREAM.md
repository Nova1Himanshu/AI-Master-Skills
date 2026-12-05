---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/pr-gardening
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Paperclip checkout at the pinned revision
  - Node.js 24.11+
  - pnpm 9.15.4
  - Git and gh if needed for live repository inspection
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds repository-specific operating or
  development guidance beyond the prior Batch 001-A entries.
validation: Pinned upstream fixture tests passed on Windows with networking,
  writes and subprocesses disabled. Live Paperclip and GitHub actions remain
  unverified.
review: Inspected the pinned entry and mapped resource types, external calls,
  access to credentials and potential workspace side effects. Use reviewed
  upstream checkout dependencies for app commands. Source license does not cover
  model weights or separately licensed assets.
catalog:
  kind: skill
  capabilities:
    - pr gardening
    - Discover the pull requests this Paperclip instance opened (never community
      contributions), report what each is for and how confident we are that it
      is merge-ready, and automatically drive the non-read
  compatibility:
    - Codex
    - Paperclip
    - Windows
  entryPoints:
    - SKILL.md
  verification: tested
  resources:
    scripts/check-readiness.mjs:
      type: script
      description: check readiness from the pinned upstream tree.
      requires:
        - scripts/lib.mjs
    scripts/find-candidates.mjs:
      type: script
      description: find candidates from the pinned upstream tree.
      requires:
        - scripts/lib.mjs
    scripts/lib.mjs:
      type: script
      description: lib from the pinned upstream tree.
    scripts/pr-gardening.test.mjs:
      type: script
      description: pr gardening.test from the pinned upstream tree.
      requires:
        - scripts/check-readiness.mjs
        - scripts/find-candidates.mjs
        - scripts/lib.mjs
        - scripts/render-report.mjs
    scripts/render-report.mjs:
      type: script
      description: render report from the pinned upstream tree.
      requires:
        - scripts/lib.mjs
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for pr gardening.
      requires:
        - scripts/check-readiness.mjs
        - scripts/find-candidates.mjs
        - scripts/lib.mjs
        - scripts/render-report.mjs
  omittedResources:
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/pr-gardening/SKILL.md
    mode: "100644"
    sha256: 6156f49728c84d169335b47ca98416245cdd755060508aff59edb6c6b1ef0451
  scripts/check-readiness.mjs:
    sourcePath: .agents/skills/pr-gardening/scripts/check-readiness.mjs
    mode: "100755"
    sha256: 49f921b3013bed4413d8fff1124a1ceb62ec6bd40a8777c62f7ab315ae84c1b9
  scripts/find-candidates.mjs:
    sourcePath: .agents/skills/pr-gardening/scripts/find-candidates.mjs
    mode: "100755"
    sha256: 09259ad78a209509551130b0d5bb0c519b0dd3e1683ba6449d8445962b1540d6
  scripts/lib.mjs:
    sourcePath: .agents/skills/pr-gardening/scripts/lib.mjs
    mode: "100644"
    sha256: 712fffd3630a669de51abaec7f3174882f692beef7b1cf381f3f3c528f91cc2a
  scripts/pr-gardening.test.mjs:
    sourcePath: .agents/skills/pr-gardening/scripts/pr-gardening.test.mjs
    mode: "100644"
    sha256: 038fb6e99a735f07602d0cb7ee8a848b4935111df3f93d8ee1f2d776e653de5e
  scripts/render-report.mjs:
    sourcePath: .agents/skills/pr-gardening/scripts/render-report.mjs
    mode: "100755"
    sha256: 8b18f96d8ccf4c31e25dc3e1607ff45cc6a2c14c46b7c95aab332d960b9a08a4
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
---

# Upstream
