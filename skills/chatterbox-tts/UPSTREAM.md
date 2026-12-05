---
kind: vendored
repository: https://github.com/resemble-ai/chatterbox
commit: ab55923c27757c90cfcc407baa57dc25a7d25217
sourcePath: .
licenses:
  - MIT (source)
licenseFiles:
  - LICENSE
dependencies:
  - Python 3.11
  - chatterbox-tts 0.1.7 from the source pin
  - torch==2.6.0
  - torchaudio==2.6.0
changes: Original registry instructions. Copied only the upstream source license.
validation: Checked the pinned setup documentation, relevant manifests and
  Windows notes. Registry metadata, paths and reviewed blob hashes checked by
  the importer. Runtime and inference require a separate smoke test.
review: No upstream executable or model artifacts are bundled. Runtime artifacts
  and service access require separate review.
---

# Upstream
