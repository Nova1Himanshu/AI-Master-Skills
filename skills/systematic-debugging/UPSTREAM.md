---
kind: vendored
repository: https://github.com/obra/superpowers
commit: 22f0b463e7a5e579904dd6211a520321035526f7
sourcePath: skills/systematic-debugging
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Sibling skill test-driven-development
  - Sibling skill verification-before-completion
  - Bash for shell helpers; Node.js for JavaScript helpers where applicable
changes: Mapped plugin-qualified names to registry names and clarified host
  precedence and optional plugin hooks.
validation: Checked Git modes, pinned blobs, Windows-portable paths, metadata
  and local references. Engine, browser, package installation and hosted
  workflows require their respective runtimes.
review: Repository license and selected resources reviewed. No symlinks,
  submodules or nested agent instructions are installed. External tools operate
  within the requested project and host permissions.
---

# Upstream
