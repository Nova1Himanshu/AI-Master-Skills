---
kind: dependency
repository: https://github.com/pymodbus-dev/pymodbus
commit: 080cf3a87eddc4b946e279c236ff334fbb8cdbde
sourcePath: pymodbus/framer/rtu.py
sourceKind: blob
licenses:
  - BSD-3-Clause (external reference only)
licenseFiles: []
dependencies:
  - Node.js 22+ for the offline assertion fixture
changes: Authored original instructions and synthetic fixtures. The pinned source is a technical
  dependency or design reference.
validation: Node.js 24.19.0 offline assertions checked an inert Modbus read response, truncation,
  and incorrect CRC.
review: Reviewed the original fixture as local computation using only built-in Node.js modules and
  synthetic inputs.
catalog:
  kind: skill
  capabilities:
    - UART
    - SPI
    - I2C
    - CAN
    - RS-485
    - Modbus
    - passive diagnostic capture
  compatibility:
    - Windows
    - Linux
    - macOS
    - Node.js
    - offline
  entryPoints:
    - SKILL.md
  verification: tested
  resources:
    scripts/example.mjs:
      type: example
      description: Deterministic offline assertions for the documented engineering method.
      capabilities:
        - UART
        - SPI
        - I2C
        - CAN
        - RS-485
        - Modbus
        - passive diagnostic capture
---

# Sources and verification

The primary Git source above is retained as a pinned external reference. See [Modbus Serial Line Specification and Implementation Guide V1.02](https://www.modbus.org/file/secure/modbusoverserial.pdf) for the underlying technical method or engineering guidance.

Behavioral verification covers the included [synthetic example](scripts/example.mjs). Hardware, live buses, and deployment gates require independent verification with the intended system.
