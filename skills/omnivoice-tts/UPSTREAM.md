---
kind: vendored
repository: https://github.com/k2-fsa/OmniVoice
commit: 4d5ed0f0621507e8aebd4560bde316549e85c553
sourcePath: .
licenses:
  - Apache-2.0 (source)
licenseFiles:
  - LICENSE
dependencies:
  - Python 3.10+
  - OmniVoice 0.2.1 from the source pin
  - uv.lock
  - matching PyTorch and TorchAudio builds
changes: Original registry instructions. Copied only the upstream source license.
validation: Checked the pinned setup documentation, relevant manifests and
  Windows notes. Registry metadata, paths and reviewed blob hashes checked by
  the importer. Runtime and inference require a separate smoke test.
review: No upstream executable or model artifacts are bundled. Runtime artifacts
  and service access require separate review.
---

# Upstream
