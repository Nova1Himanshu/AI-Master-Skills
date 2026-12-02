---
kind: dependency
repository: https://github.com/yt-dlp/yt-dlp
commit: 6f73a8d1664a58cdef8c25f01ffb5ab9cf730408
sourcePath: .
release: https://github.com/yt-dlp/yt-dlp/releases/tag/2026.11.23
licenses:
  - Unlicense (source and base PyPI distributions)
  - GPLv3+ (PyInstaller binaries)
  - ISC and MIT notices (some bundled releases)
licenseFiles: []
dependencies:
  - yt-dlp[default]==2026.11.23
  - Python 3.11+
  - FFmpeg and FFprobe for merging and audio extraction
  - Supported JavaScript runtime for full YouTube access
changes: Original local instructions use an external dependency.
validation: Registry metadata and local references checked. Media operations were outside the initialization scope.
review: The registry contains the existing written guide and carries no upstream code or release assets.
catalog:
  capabilities:
    - preview media formats
    - save authorized video and audio
    - save publisher-provided subtitles
  compatibility: [Windows, macOS, Linux]
---

# Upstream

See the [existing skill](SKILL.md) for distribution-specific licensing and usage.
