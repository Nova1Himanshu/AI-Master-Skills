---
kind: vendored
repository: https://github.com/billwuhao/Comfyui_HeyGem
commit: 88a6b44642d9a2996671baa1eaea1a67083221ea
sourcePath: .
licenses:
  - Apache-2.0 (source)
licenseFiles:
  - LICENSE
dependencies:
  - HeyGem node 1.0.4 from the source pin
  - separately reviewed ComfyUI revision, WSL2 and Docker on Windows
  - reproducible image digest required to enable inference
changes: Original registry instructions. Copied only the upstream source license.
validation: Checked the pinned setup documentation, relevant manifests and
  Windows notes. Registry metadata, paths and reviewed blob hashes checked by
  the importer. Runtime and inference require a separate smoke test.
review: No upstream executable or model artifacts are bundled. Runtime artifacts
  and service access require separate review. Hold inference until image and
  model terms and image digest are independently verified.
---

# Upstream
