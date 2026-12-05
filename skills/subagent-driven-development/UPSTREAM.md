---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/subagent-driven-development
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Git and Bash for the packaged worktree helpers
  - Sibling skills requesting-code-review, using-git-worktrees, and
    finishing-a-development-branch
changes: Folded the final-review reference into the entry point and routed the
  review template to the installed sibling skill. Mapped plugin-qualified skill
  names to standalone names. Retained standalone registry entry point. Replaced
  unconditional workspace deletion with host-approved cleanup and evidence
  retention. Retained the original final-review reference as an archival text
  resource.
validation: Compared upstream tree and MIT license at v7.0.2; checked packaged
  files, registry metadata and link resolution. Helper source was reviewed
  separately; live agent or browser behavior was not exercised.
review: Reviewed packaged regular Git blobs and local instructions. Plugin hooks
  and installers are kept upstream; opt-in helpers inherit host authorization
  and task-scoped access.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: a37e0e9697144819e1d965176ac4ae5bc3fa02d11e7812036bbcadf6dafe2400
  SKILL.md:
    sourcePath: skills/subagent-driven-development/SKILL.md
    mode: "100644"
    sha256: 1baf70e307bde682c462513c86116333f1f066168c6710f45145bf5f0b00828d
  implementer-prompt.md:
    sourcePath: skills/subagent-driven-development/implementer-prompt.md
    mode: "100644"
    sha256: 81dd9d5a3fb0b09b96b5829f03b9796842f3199ef7591d1ba1c2db2a515f64d0
  re-review-prompt.md:
    sourcePath: skills/subagent-driven-development/re-review-prompt.md
    mode: "100644"
    sha256: ad54d0a10f1c2c8e656456e0a46e654af5dfe5ee6bcef63428cfd69b8dcd9311
  references/batching.md:
    sourcePath: skills/subagent-driven-development/references/batching.md
    mode: "100644"
    sha256: b54dc7e23dbfb90db89bcb2fb3af591aabf6a271a165fbc0da4c6f9439980eac
  references/cannot-verify.md:
    sourcePath: skills/subagent-driven-development/references/cannot-verify.md
    mode: "100644"
    sha256: e698713a15e0eabf1a2ab26ffe1bb04bf70c9d6d2e2060d44a0f9a1bdd4408bf
  references/fix-loop.md:
    sourcePath: skills/subagent-driven-development/references/fix-loop.md
    mode: "100644"
    sha256: 1938ce707915efc44021e563ebc29666329e20ad861b6c50b89f305b8f4e8d8b
  references/handling-reports.md:
    sourcePath: skills/subagent-driven-development/references/handling-reports.md
    mode: "100644"
    sha256: 8f759cdd4936220c38aab05b6d6c48c6df8ac8f146b0f37a6d2facbf87133c67
  references/preflight.md:
    sourcePath: skills/subagent-driven-development/references/preflight.md
    mode: "100644"
    sha256: 3ea21c5fc1af1a190ac8a9d19ceb0849b47bf2ffe27b87dffcc21b6a0539776c
  references/resuming.md:
    sourcePath: skills/subagent-driven-development/references/resuming.md
    mode: "100644"
    sha256: ff6e38bde2276faa2a7e93513086caded0ea10edbf2ec7f349a7e3b0d7c668c4
  scripts/review-package:
    sourcePath: skills/subagent-driven-development/scripts/review-package
    mode: "100755"
    sha256: aed7c6e09fc660417d28898ed975e84651cb9f18f4675141cd475edfb7037f3d
  scripts/sdd-repo:
    sourcePath: skills/subagent-driven-development/scripts/sdd-repo
    mode: "100755"
    sha256: 6f8256a776968d394bae679572e41ce572fd45c72074b98f9a8eb8b4f160e06f
  scripts/sdd-workspace:
    sourcePath: skills/subagent-driven-development/scripts/sdd-workspace
    mode: "100755"
    sha256: de3af5252fa595fc2000ba05cf69e06187d5c8aae9d283cced4c167ad1813061
  scripts/task-brief:
    sourcePath: skills/subagent-driven-development/scripts/task-brief
    mode: "100755"
    sha256: 0f244a12e146393c552ba62069d3eedcc85cb3f76de67b01f4e11219e5ebbcd8
  task-reviewer-prompt.md:
    sourcePath: skills/subagent-driven-development/task-reviewer-prompt.md
    mode: "100644"
    sha256: 61a04c2fb29907887d8babee1594f5e35ae26d461e7e584f5b7c283215165e08
  references/upstream-final-review.txt:
    sourcePath: skills/subagent-driven-development/references/final-review.md
    mode: "100644"
    sha256: 6c9e12093e46c4ad0a203bc07709c17e3470f855f1b78e55c5e7b722a012a32c
catalog:
  kind: skill
  capabilities:
    - parallel agent development
    - review gates
    - worktree helpers
  compatibility:
    - Codex
  entryPoints:
    - SKILL.md
  verification: static
  omittedResources: []
  resources:
    references/upstream-final-review.txt:
      type: documentation
      description: Original upstream final-review reference for comparison; use the
        standalone entry point for cleanup.
---

# Upstream
