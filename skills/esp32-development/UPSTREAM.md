---
kind: vendored
repository: https://github.com/magnus919/agent-skills
commit: 62effe6a354a41eb9352905dce21b592ac7e037d
sourcePath: esp32-development
licenses:
  - MIT
licenseFiles:
  - LICENSE.md
dependencies:
  - Python 3.10+ for optional preflight
  - Target-specific SDK and supported board for authorized firmware tests
changes: Preserved the entire upstream skill directory and the repository MIT license.
validation: Pinned source modes and paths reviewed and preflight --self-test
  passed on Python 3.13 without device access. Firmware, templates, and physical
  setup were not run.
review: Preflight only discovers executable and candidate device paths; config
  examples use secret placeholders. Commissioning, flash, bus probes, and
  transport tests require an authorized fixture.
catalog:
  kind: skill
  compatibility:
    - Codex
    - ESP32
    - ESP-IDF
    - PlatformIO
    - Arduino
    - Zephyr
    - Windows
    - Linux
    - macOS
  capabilities:
    - Magnus Agent Skills
    - ESP32 development
    - firmware bringup
    - hardware testing
    - board preflight
    - ESP-IDF
  verification: tested
  entryPoints:
    - SKILL.md
  omittedResources: []
sourceKind: tree
fileMap:
  LICENSE.md:
    sourcePath: LICENSE.md
    mode: "100644"
    sha256: 22fa3b1ec405fe440e86d0d293ce21de0c637ebc37f263dbe3032ee47215cfe2
  README.md:
    sourcePath: esp32-development/README.md
    mode: "100644"
    sha256: f57caf75f3452455c73e233eac387b591bd96db57a1084106b1713530dfe5a8a
  SKILL.md:
    sourcePath: esp32-development/SKILL.md
    mode: "100644"
    sha256: 7359851f8ba8ecf6c4d5389fba8aed69e76132a10589c7115ce3a0d0e64ad01c
  evals/evals.json:
    sourcePath: esp32-development/evals/evals.json
    mode: "100644"
    sha256: bb176b797ae3c62bd90a70ffe22c4c780fdb763ed7406375bc099af7910cd9a2
  references/connectivity-power-and-ota.md:
    sourcePath: esp32-development/references/connectivity-power-and-ota.md
    mode: "100644"
    sha256: 32963e22c6a7fec6ac9393da2764fe940d53565051f9f96097d247bc6105ebb6
  references/debugging-recovery-and-security.md:
    sourcePath: esp32-development/references/debugging-recovery-and-security.md
    mode: "100644"
    sha256: 149ea59175e358633f77e2e2e2b3733af8942aae220295fe8c5901ebf5878696
  references/decisions-and-preflight.md:
    sourcePath: esp32-development/references/decisions-and-preflight.md
    mode: "100644"
    sha256: da935c7ed49cc3fa104edceb2266f58ca04dc4ae2dd0da9a7c53bb4ca152ea7e
  references/esp-mosaico.md:
    sourcePath: esp32-development/references/esp-mosaico.md
    mode: "100644"
    sha256: 3d2b9f0bcbbd3a0fcffa1f2e42b2440176c4e07958426d3126ab2f944a720631
  references/firmware-frameworks.md:
    sourcePath: esp32-development/references/firmware-frameworks.md
    mode: "100644"
    sha256: e5fe73e0ae573eee7b1cff6498a313262697532f4b8f818c9cad0f670a1e17e5
  references/hardware-and-electrical-safety.md:
    sourcePath: esp32-development/references/hardware-and-electrical-safety.md
    mode: "100644"
    sha256: 8e1983c854da1a364952cc7862ad21cc4370ed4fd4bc0df0db056b063239f069
  references/hardware-test-automation.md:
    sourcePath: esp32-development/references/hardware-test-automation.md
    mode: "100644"
    sha256: 621a27259cf2525ed5f9c14fd0142f192208bc86a5e79d1d0a41ff79ff9d55f5
  references/native-tool-workflows.md:
    sourcePath: esp32-development/references/native-tool-workflows.md
    mode: "100644"
    sha256: 0812a4e61b374c54a33aecbc62151620a74355dbdbcb5b2475611ea3cfcdce4c
  references/peripherals-and-buses.md:
    sourcePath: esp32-development/references/peripherals-and-buses.md
    mode: "100644"
    sha256: 73730cc94a0e2a9d833012731c46297cc92dceca3a451d3df6bd076530700aba
  references/sensors-actuators-and-calibration.md:
    sourcePath: esp32-development/references/sensors-actuators-and-calibration.md
    mode: "100644"
    sha256: f5e0be61a5bdba4d470bfbf2a648c9772bd4cf9fc5e9b77eccef384566ab3f8d
  references/source-index.md:
    sourcePath: esp32-development/references/source-index.md
    mode: "100644"
    sha256: 87a9128a98387fd50342a8edc85b9d99e349fc943142ef720bd7a8acba4c0acf
  scripts/esp32-preflight.py:
    sourcePath: esp32-development/scripts/esp32-preflight.py
    mode: "100755"
    sha256: 900461278e8e22d92d43b66834820565b6d7aa009cfcebf8f6276df34f3727dc
  templates/component-contract.md:
    sourcePath: esp32-development/templates/component-contract.md
    mode: "100644"
    sha256: 945bb63cff2c4150dd88517f3cffe9b5be7ccd5f2f6eabe17b542dfae2499501
  templates/esp-idf-main.c:
    sourcePath: esp32-development/templates/esp-idf-main.c
    mode: "100644"
    sha256: 250567e2a9813734e5e4a8298f4322d97510a3e4439b22f5d8589b81eef38169
  templates/esphome-device.yaml:
    sourcePath: esp32-development/templates/esphome-device.yaml
    mode: "100644"
    sha256: 3422baef58f68527087f2040ddbe73c62b1881f0ecd5c0267e6095fd38e3cc4a
  templates/esphome-secrets.yaml.example:
    sourcePath: esp32-development/templates/esphome-secrets.yaml.example
    mode: "100644"
    sha256: 15606b6b52d2aa1307bdcc39855d69b07ab98b3cb345f303dbf37fb8763feda4
  templates/hardware-bringup.md:
    sourcePath: esp32-development/templates/hardware-bringup.md
    mode: "100644"
    sha256: 8bc9eb3540837011ac26c37607a8279210b91b6a584cfe4e3495fc2156511933
  templates/hardware-test-plan.md:
    sourcePath: esp32-development/templates/hardware-test-plan.md
    mode: "100644"
    sha256: 1469137c1003ae6adecb789138ae2be0ec2a4fde21ab80c212b7c308cdbcc0b5
  templates/micropython-i2c-scan.py:
    sourcePath: esp32-development/templates/micropython-i2c-scan.py
    mode: "100644"
    sha256: 99d52ceae80057ca6b57cf34f324d61e82376d39f59c78fbb98f2b36afd1ea7d
  templates/platformio.ini:
    sourcePath: esp32-development/templates/platformio.ini
    mode: "100644"
    sha256: f65e70c9a0191a43e0ade888647e83fd2a4757a96eafe392b1952d55b44b3334
  templates/zephyr-esp32.overlay:
    sourcePath: esp32-development/templates/zephyr-esp32.overlay
    mode: "100644"
    sha256: 6d0f3c6f1dbf02e87dee0cd88f3bc85548eb3a1aae7b8f19e2e764c9e154cb6d
---

# Upstream

The MicroPython I2C scan template actively probes the bus when configured. Keep it unexecuted until the operator approves a separate hardware run on an isolated bench and verifies the exact board, pins, bus limits and device safety. Prefer passive or previously exported evidence when it answers the diagnostic question. Flash, reset, GPIO, radio and security-provisioning examples also require individually appropriate bench authorization and recovery scope.
