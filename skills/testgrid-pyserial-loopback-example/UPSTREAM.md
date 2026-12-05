---
kind: vendored
repository: https://github.com/pyserial/pyserial
commit: 0e7634747568547b8a7f9fd0c48ed74f16af4b23
sourcePath: documentation/url_handlers.rst
licenses:
  - BSD-3-Clause
licenseFiles:
  - LICENSE.txt
dependencies:
  - Python 3.13 checked on Windows
  - pySerial 3.5 from its pinned release
  - Python unittest standard library
changes: Relocated the exact upstream handler documentation, virtual-port test,
  and license. The runtime remains a separate dependency.
review: Checked Git modes, source notices, URL dispatch and the loopback
  implementation. The selected test hardcodes a virtual port. Documentation
  covers other handler schemes; it is retained as a reference.
validation: The exact upstream context-manager test passed on Windows with
  CPython 3.13.15 using the pinned virtual loopback implementation, isolated
  imports, and socket and process guards. Physical ports and remote handlers
  were outside the test.
catalog:
  kind: example
  description: Exercise repeatable virtual serial acquisition through pySerial
    loopback and inspect the upstream handler documentation.
  capabilities:
    - PySerial
    - serial acquisition
    - virtual UART loopback
    - serial context manager regression
  compatibility:
    - Windows
    - Python 3.13
    - pySerial 3.5
  entryPoints:
    - examples/test_context.py
    - references/url_handlers.rst
  verification: tested
  resources:
    examples/test_context.py:
      type: example
      description: Exact upstream unittest for reopening the local loopback context.
      capabilities:
        - virtual serial loopback
      licenses:
        - BSD-3-Clause
    references/url_handlers.rst:
      type: documentation
      description: Exact upstream pySerial handler reference covering loopback and
        other serial backends.
      capabilities:
        - pySerial URL handlers
      licenses:
        - BSD-3-Clause
  omittedResources:
    - sourcePath: serial
      reason: Use the separate pinned pySerial runtime.
    - sourcePath: test/test_rfc2217.py
      reason: Remote serial behavior is outside this virtual fixture.
sourceKind: blob
fileMap:
  LICENSE.txt:
    sourcePath: LICENSE.txt
    mode: "100644"
    sha256: f91cb9813de6a5b142b8f7f2dede630b5134160aedaeaf55f4d6a7e2593ca3f3
  references/url_handlers.rst:
    sourcePath: documentation/url_handlers.rst
    mode: "100644"
    sha256: 2b73cdc43fabe1185d1873d4ab177960539aed5ab3d3518661b1650295fb92e7
  examples/test_context.py:
    sourcePath: test/test_context.py
    mode: "100755"
    sha256: 13eb23539cc7b339c0f50b7ea7522b33dc13bfb7ba37a85d7b208da1fa9a4c88
---

# Upstream
