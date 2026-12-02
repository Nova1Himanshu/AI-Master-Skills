---
kind: vendored
repository: https://github.com/ollama/ollama
commit: 07798c63ed74a0ec8bfec0d825b01df8350f9bdc
sourcePath: .
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Ollama v0.40.19 (upstream Windows release)
  - PowerShell 5.1 or newer for the Windows API examples
changes: Wrote a local reference workflow and linked the pinned upstream material.
validation: Checked Windows PowerShell syntax and the documented version,
  model-list, and non-streaming chat request shapes. Model generation requires
  an existing local installation and model. Both PowerShell examples passed with
  a mocked API. A live Windows Ollama 0.40.19 server answered version and
  model-list requests, while the local chat request timed out. No model was
  downloaded.
review: Repository license and selected resources reviewed. No symlinks,
  submodules or nested agent instructions are installed. External tools operate
  within the requested project and host permissions.
---

# Upstream
