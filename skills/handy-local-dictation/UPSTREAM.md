---
kind: vendored
repository: https://github.com/cjpais/Handy
commit: e95d488805ed95268f5f0e7482b806c4d9851d51
sourcePath: .
licenses:
  - MIT (source)
licenseFiles:
  - LICENSE
dependencies:
  - Bun and Rust/Tauri from the pinned checkout
  - bun.lock and Cargo.lock
  - Windows MSVC C++ tools, WebView2 and CMake
changes: Original registry instructions. Copied only the upstream source license.
validation: Checked the pinned setup documentation, relevant manifests and
  Windows notes. Registry metadata, paths and reviewed blob hashes checked by
  the importer. Runtime and inference require a separate smoke test.
review: No upstream executable or model artifacts are bundled. Runtime artifacts
  and service access require separate review.
---

# Upstream
