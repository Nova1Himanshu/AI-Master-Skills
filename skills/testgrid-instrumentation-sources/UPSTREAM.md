---
kind: dependency
repository: https://github.com/sigrokproject/libsigrok
commit: 0bc2487778e660f4d3116729b6f4aee2b1996bb0
sourcePath: src/session.c
sourceKind: blob
licenses:
  - GPL-3.0 family. Check per-file notices. (external reference only)
licenseFiles: []
dependencies:
  - None for the catalog
  - External runtime, adapters, or VISA backends vary by project
changes: Authored an original selection and integration guide. Retained upstream artifacts as pinned
  external references.
validation: Verified each exact Git commit, named source file, and documented license path.
  Referenced workloads were not executed.
review: Read-only inspection of upstream files and dependency manifests. No upstream code, hardware
  drivers, or installer scripts were copied.
references:
  - name: libsigrok
    priority: P0
    repository: https://github.com/sigrokproject/libsigrok
    commit: 0bc2487778e660f4d3116729b6f4aee2b1996bb0
    sourcePath: src/session.c
    licensePath: COPYING
    license: GPL-3.0 family. Check per-file notices.
    disposition: external-reference
    verification: static
  - name: libsigrokdecode
    priority: P0
    repository: https://github.com/sigrokproject/libsigrokdecode
    commit: 71f451443029322d57376214c330b518efd84f88
    sourcePath: decoders/uart/pd.py
    licensePath: COPYING
    license: GPL-3.0 family. Check decoder headers.
    disposition: external-reference
    verification: static
  - name: PySerial
    priority: P0
    repository: https://github.com/pyserial/pyserial
    commit: a5c48d445fbc1943d4fabf8d9090a50fda3172fd
    sourcePath: documentation/url_handlers.rst
    licensePath: LICENSE.txt
    license: BSD-3-Clause
    disposition: external-reference
    verification: static
  - name: PulseView
    priority: P1
    repository: https://github.com/sigrokproject/pulseview
    commit: af02198741b4e57c9f9b796bd5e6c0f2ae9f2f2b
    sourcePath: README
    licensePath: COPYING
    license: GPL-3.0 family. Check per-file notices.
    disposition: external-reference
    verification: static
  - name: Sigrok Agent Skill
    priority: P1
    repository: https://github.com/jguy/sigrok-skill
    commit: 51f9223935cf29ee3b61799a37a79263d82ba334
    sourcePath: SKILL.md
    licensePath: LICENSE
    license: MIT
    disposition: reference-native-held
    verification: static
  - name: PyVISA
    priority: P1
    repository: https://github.com/pyvisa/pyvisa
    commit: a2997728d484764fbd13c0157e4a98a74ceba103
    sourcePath: docs/source/introduction/configuring.rst
    licensePath: LICENSE
    license: MIT
    disposition: external-reference
    verification: static
  - name: python-can
    priority: P1
    repository: https://github.com/hardbyte/python-can
    commit: 86e70bc4ba5d3e8b8198cba2aa16b5894158039f
    sourcePath: can/interfaces/virtual.py
    licensePath: LICENSE.txt
    license: LGPL-3.0 family. Check module notices.
    disposition: external-reference
    verification: static
  - name: Pymodbus
    priority: P1
    repository: https://github.com/pymodbus-dev/pymodbus
    commit: 080cf3a87eddc4b946e279c236ff334fbb8cdbde
    sourcePath: examples/simple_sync_client.py
    licensePath: LICENSE
    license: BSD-3-Clause
    disposition: external-reference
    verification: static
  - name: python-udsoncan
    priority: P2
    repository: https://github.com/pylessard/python-udsoncan
    commit: 07d7be1fcfd17e41af9a30f1c5573774e45bcdbd
    sourcePath: doc/source/index.rst
    licensePath: LICENSE.txt
    license: MIT
    disposition: external-reference
    verification: static
catalog:
  kind: knowledge
  description: Review pinned acquisition, logic analyzer, waveform inspection, serial, CAN, VISA,
    Modbus and UDS sources against offline TestGrid fixtures.
  capabilities:
    - logic analyzer
    - data acquisition
    - offline decode
    - VISA instrument simulation
    - UART CAN Modbus RTU
    - RS-485
    - libsigrok
    - libsigrokdecode
    - PySerial
    - PulseView
    - Sigrok Agent Skill
    - PyVISA
    - python-can
    - Pymodbus
    - python-udsoncan
  compatibility:
    - Windows
    - Linux
    - macOS
    - offline
  entryPoints:
    - README.md
  verification: static
  resources:
    README.md:
      type: documentation
      description: Review pinned acquisition, logic analyzer, waveform inspection, serial, CAN, VISA,
        Modbus and UDS sources against offline TestGrid fixtures.
      capabilities:
        - logic analyzer
        - data acquisition
        - offline decode
        - VISA instrument simulation
        - UART CAN Modbus RTU
        - RS-485
        - libsigrok
        - libsigrokdecode
        - PySerial
        - PulseView
        - Sigrok Agent Skill
        - PyVISA
        - python-can
        - Pymodbus
        - python-udsoncan
---

# Upstream references

Individual paths, compatibility, and verification boundaries are documented in the [selection guide](README.md).
