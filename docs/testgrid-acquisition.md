# TestGrid capability acquisition

The catalog covers firmware, replay and simulation, instrumentation, diagnostics, reliability, and product engineering. The upstream guides record acquisition in P0, P1, and P2 order. Each guide distinguishes a vendored skill from a pinned external resource and identifies source names that still need confirmation. Following a reference requires its own environment and review.

## Categorized sources

| Area | Source and compatibility notes |
| --- | --- |
| Embedded firmware and RTOS | [Embedded sources](../skills/testgrid-embedded-sources/README.md), [Magnus ESP32](../skills/esp32-development/SKILL.md), [Magnus electronics](../skills/electronics/SKILL.md) |
| Simulation and deterministic replay | [Simulation sources](../skills/testgrid-simulation-sources/README.md) |
| Embedded tests and engineering assurance | [Verification sources](../skills/testgrid-verification-sources/README.md) |
| Data acquisition and industrial protocols | [Instrumentation sources](../skills/testgrid-instrumentation-sources/README.md), [pySerial loopback fixture](../skills/testgrid-pyserial-loopback-example/examples/test_context.py) |
| Signal processing and diagnostics | [Signal processing sources](../skills/testgrid-signal-sources/README.md) |
| Design, simulation, and electronics reference | [Circuit design sources](../skills/testgrid-circuit-design-sources/README.md), [electronics references](../skills/testgrid-electronics-sources/README.md) |
| Software product engineering | [Product sources](../skills/testgrid-product-sources/README.md), [SQLite replay example](../skills/testgrid-sqlite-replay-example/README.md) |

## Use from Codex

```sh
npm ci --ignore-scripts
npm run --silent skill:discover -- replay --limit 5
npm run --silent skill:discover -- modbus --limit 5
npm run --silent skill:inspect -- deterministic-replay-engineering
npm run skill:sync -- deterministic-replay-engineering
```

Discovery prints entry points and resource paths. Open the matching skill or guide and the specific prerequisite resource it lists. Sync previews the native skill installation. Add `--apply` to install the selected native skill when the destination has no conflict. Consult the catalog for required companion skills. For Superpowers planning and execution, `finishing-a-development-branch` is a required companion.

## Original specialist skills

| Need | Start with |
| --- | --- |
| Repeat a recorded failure | [Deterministic replay engineering](../skills/deterministic-replay-engineering/SKILL.md), [automated regression verification](../skills/automated-regression-verification/SKILL.md) |
| Simulate a failure and design a bench test | [Embedded fault injection](../skills/embedded-fault-injection/SKILL.md), [hardware-in-the-loop testing](../skills/hardware-in-the-loop-testing/SKILL.md), [hardware safety review](../skills/hardware-safety-review/SKILL.md) |
| Collect and interpret measurements | [Event-triggered data capture](../skills/event-triggered-data-capture/SKILL.md), [electronics instrumentation](../skills/electronics-instrumentation/SKILL.md), [industrial protocol engineering](../skills/industrial-protocol-engineering/SKILL.md), [time-series fault diagnosis](../skills/time-series-fault-diagnosis/SKILL.md) |
| Assess operating evidence and release readiness | [Electronics reliability engineering](../skills/electronics-reliability-engineering/SKILL.md), [engineering benchmark design](../skills/engineering-benchmark-design/SKILL.md), [industrial product development](../skills/industrial-product-development/SKILL.md) |

## Review and verification boundaries

- Licensing follows the exact selected source and path. Some projects also apply separate terms to examples, assets, standards, or manuals. Publisher-controlled materials are referenced with an official version or edition when one is available. Their text is not redistributed.
- The standalone Superpowers skills use [v7.0.2](https://github.com/obra/superpowers/commit/22f0b463e7a5e579904dd6211a520321035526f7). The acquisition checked tree contents and license bytes, compared retained support files, and parsed Bash and Node helpers. The optional visual companion is loopback-only in the local guide, with remote branding disabled and private session handling documented. Live agent and browser behavior was outside the tests. Plugin bootstraps and hooks stay upstream.
- Twelve Superpowers paths were reused from Batch 001-B, including the finishing companion. Future integration of that batch should take its remaining skill directories and preserve the versions in `main` for these overlapping paths.
- The Magnus imports retain the complete reviewed skill directories and upstream MIT terms. The ESP32 preflight self-test passed in isolated Python. Physical probes, flashing, and the hardware templates were outside verification.
- Original fixtures use synthetic data and temporary or in-memory state. They exercise software assertions around event ordering, capture boundaries, protocol parsing, verification gates, and diagnostic evidence. Individual provenance records document the commands and tested cases.
- The [SQLite replay example](../skills/testgrid-sqlite-replay-example/README.md) also exercises SQLite 3.53.3 through the local Node runtime. It checks canonical ordering, transaction rollback on duplicate input, and capture truncation.
- The pinned pySerial 3.5 context-manager test passed on CPython 3.13.15. The runner restricted it to `loop://` and blocked socket and process creation. The exact upstream BSD notice, original test, and handler documentation are retained.
- Registry checks read all skill files as data. Behavior checks used selected reviewed tests and no equipment controls or live network-device tests.
- In the integrated registry, all 113 mapped Git file modes matched their upstream pins. One hundred file blobs matched exactly. The 13 documented Superpowers adaptations have pinned upstream hashes. Eleven Node test cases and seven standalone offline fixture scripts passed. Targeted catalog lookups returned the intended resources for Renode, pytest-embedded, pySerial, Perfetto, Modbus, and ADCs.

## Compatibility

| Workflow | Runtime boundary |
| --- | --- |
| Registry, synthetic tests, SQLite example | Registry commands use Node.js 22 or newer. The SQLite example was tested with Node.js 24 on Windows. |
| Virtual firmware verification | Select Renode or QEMU for the specific target model. Check modeled peripherals against the board. Use rr for supported Linux processes. Use SimPy for an abstract discrete-event model. |
| Signal and protocol analysis | Numerical analysis and offline frame parsing can start with exported samples. Live capture needs the instrument driver, isolated fixture, and explicit device access. |
| Firmware build and hardware testing | Match SDK and runner versions to the board. A host test or simulator run leaves real timing, electrical behavior, and driver compatibility open. |

## Missing capability report

| Capability still to confirm | Evidence required |
| --- | --- |
| Replay fidelity on a specific controller | A versioned board model or fixture, hardware and simulated traces, a defined comparison tolerance, and recorded differences for DMA, IRQ timing, resets, and external inputs. |
| Real HIL and instrumentation | A named isolated bench, reviewed limits and shutdown method, calibration data, and repeated first-failure captures with firmware, fixture, and instrument versions. |
| Industrial field support | An authorized device or exported trace, vendor register or service documentation, and a passive or simulator-based verification record for the exact protocol profile. |
| Fault detection under field drift | Labeled traces from the intended plant, device, and operating modes. Establish false-alarm and missed-event rates on held-out runs. |
| Full toolchain and product integration | Build the chosen versions in isolated environments and verify their adapters against fixture schemas before claiming deployment compatibility. |

**Acquisition holds.** The embedded sources guide records the native candidates held for missing redistribution evidence, overlapping scope, or unresolved side effects. The P0 Awesome Embedded Testing candidate needs an exact owner and repository, with pinned pytest-embedded and Renode resources available in the meantime. The EmbeddedSkills directory is discovery-only. The Sigrok agent skill is a pinned external reference pending review of privileged USB attachment, live device capture, and its external driver and decoder dependencies.
