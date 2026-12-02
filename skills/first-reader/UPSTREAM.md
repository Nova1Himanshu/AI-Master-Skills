---
kind: vendored
repository: https://github.com/Shubhamsaboo/awesome-llm-apps
commit: 416f8569c805fcde6125a2531760637be690f678
sourcePath: agent_skills/first-reader
licenses:
  - Apache-2.0
licenseFiles:
  - LICENSE
dependencies:
  - Python 3 for local reading helpers
  - A browser for the optional local room
changes: Omitted the repository-oriented README; kept the native workflow and
  the skill resources. Scoped delegation and the loopback preview to the active
  host and task.
validation: Checked pinned regular Git blobs, Windows paths, skill metadata and
  local references. Live agent sessions and external services require their
  respective hosts. Python syntax checked on Windows.
review: Retained the repository license. Optional local helpers need task-scoped
  file access. Agent delegation and external side effects follow the active user
  and host scope.
---

# Upstream
