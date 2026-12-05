---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: packages/adapters/hermes/skills/paperclip-task-bridge
licenses:
  - MIT (Hermes adapter)
licenseFiles:
  - LICENSE
dependencies:
  - Node.js 22+
  - Paperclip at the pinned revision
  - Hermes bridge with task_bridge scoped key
changes: Preserved native guidance with an authorization and Windows invocation
  note. Copied the pinned helper and adapter license.
validation: Checked native help and missing-credential handling with networking
  denied and an empty test environment. Live API calls require a separately
  configured Hermes bridge.
review: The Node helper reads explicit body input and sends scoped requests to
  the configured Paperclip API. No credential values are bundled. Review body
  files and scope before writes.
---

# Upstream
