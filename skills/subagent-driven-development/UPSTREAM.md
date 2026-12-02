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
  names to standalone names.
validation: Checked pinned regular Git blobs, Windows paths, skill metadata and
  local references. Live agent sessions and external services require their
  respective hosts. Ran Bash syntax checks on its packaged shell helpers on
  Windows.
review: Retained the repository license. Optional local helpers need task-scoped
  file access. Agent delegation and external side effects follow the active user
  and host scope.
---

# Upstream
