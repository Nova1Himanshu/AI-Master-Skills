---
kind: vendored
repository: https://github.com/OpenMontageInc/OpenMontage
commit: 2e003e65fa99a0f329478a2c1cdcf26bc481933a
sourcePath: .
licenses:
  - AGPL-3.0-only (repository source)
licenseFiles:
  - LICENSE
dependencies:
  - OpenMontage at the pinned revision
  - Python 3.10+
  - Node.js 22.23.4 or compatible patched version
  - FFmpeg and ffprobe
  - Pinned inputs from the dependency manifests for the selected pipeline
changes: Original reference guide for the pinned distribution. Copied only the
  upstream source license.
validation: Checked pinned setup docs, dependency manifest, source paths and
  repo license. Provider calls and media rendering require a separate smoke
  test.
review: Preserved the repository AGPL license and source pin. Model terms and
  asset notices are independent. No model files, upstream executables, or
  third-party assets are distributed.
---

# Upstream
