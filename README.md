# AI Master Skills

Each catalog entry lives under `skills/<name>/`. Native Codex skills have a `SKILL.md` entry point. Tools, technical knowledge, workflows, examples, and reusable projects can declare their own entry points. Each entry's `UPSTREAM.md` records provenance, licenses, dependencies, local changes, and review results.

## Capability benchmarks

[AI Brain V1 quick start](docs/ai-brain-v1.md) — unified offline demonstration, model-backed experiment, memory and validation commands.

[CAP-3D-001](docs/cap-3d-001.md) compares procedural and skill-assisted mesh generation and records the evidence for reviewed recipe updates.

## Skill index

<!-- skill-index:start -->
| Entry | Kind | Use it for | Upstream pin | Licenses | Validation |
| --- | --- | --- | --- | --- | --- |
| [automated-regression-verification](<skills/automated-regression-verification/SKILL.md>) | skill | Convert recorded engineering failures into repeatable regression fixtures with negative controls, explicit oracles, and versioned evidence. Use when a preserved trace, payload, event timeline or device symptom needs a durable regression test. | [bfae4224fd55](<https://github.com/pytest-dev/pytest/blob/bfae4224fd554d3d7f2c277a4cc092b6ec6af3ae/doc/en/how-to/fixtures.rst>) | MIT | Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised. |
| [brainstorming](<skills/brainstorming/SKILL.md>) | skill | Explore requirements and compare approaches when designing a new feature, product, component, or significant behavior change. | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/brainstorming>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [deterministic-replay-engineering](<skills/deterministic-replay-engineering/SKILL.md>) | skill | Design reproducible replay with virtual clocks, recorded inputs, stable event ordering, and checkpoints. Use when reproducing firmware-adjacent failures or comparing runs of a simulator or event processor. | [ae35f033b874](<https://github.com/qemu/qemu/blob/ae35f033b874c627d81d51070187fbf55f0bf1a7/docs/system/replay.rst>) | GPL-2.0 (QEMU distribution; individual files and firmware may differ) | Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised. |
| [electronics](<skills/electronics/SKILL.md>) | skill | Design, review, prototype, measure, and troubleshoot electronic circuits using component evidence, worst-case calculations, interface contracts, and staged bench verification. Use for component selection, analog or digital building blocks, power and protection, sensor conditioning, schematic-to-wiring review, instrumented diagnosis, and I2C electrical integration. Do not use as a substitute for exact device documentation, ESP32 firmware operations, FPGA RTL development, named CAD-tool operation, or regulated design certification. | [62effe6a354a](<https://github.com/magnus919/agent-skills/tree/62effe6a354a41eb9352905dce21b592ac7e037d/electronics>) | MIT | Pinned source modes, contents, local routing and MIT license reviewed. No circuit assembly or measurements were performed. |
| [electronics-instrumentation](<skills/electronics-instrumentation/SKILL.md>) | skill | Plan low-energy bench measurements with documented bandwidth, probe loading, aliasing controls, calibration, and uncertainty. | [fb0a4b1e3d5b](<https://github.com/scipy/scipy/blob/fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5/scipy/signal/__init__.py>) | BSD-3-Clause source with separate bundled notices (external reference only) | Node.js 24.19.0 offline assertions checked ideal sampling aliasing, two-point calibration, invalid reference spacing, and independent combined uncertainty. |
| [electronics-reliability-engineering](<skills/electronics-reliability-engineering/SKILL.md>) | skill | Turn field failures and no-fault-found returns into traceable reliability hypotheses, test evidence, and uncertainty bounds. | [fb0a4b1e3d5b](<https://github.com/scipy/scipy/blob/fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5/scipy/stats/_binomtest.py>) | BSD-3-Clause source with separate bundled notices (external reference only) | Node.js 24.19.0 offline assertions checked the exact one-sided zero-failure binomial upper bound, monotonicity, and invalid trial count. |
| [embedded-fault-injection](<skills/embedded-fault-injection/SKILL.md>) | skill | Validate recovery from simulated timeouts, missing samples, sensor disconnects, and modeled resets using in-memory faults and deterministic traces. Use when testing firmware recovery logic without connecting to or disturbing equipment. | [20ad06d93799](<https://github.com/renode/renode/tree/20ad06d9379997829df309c5724be94ba4effedd/tests>) | MIT (Renode code; third-party libraries carry their own terms) | Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised. |
| [engineering-benchmark-design](<skills/engineering-benchmark-design/SKILL.md>) | skill | Design repeatable engineering benchmarks with pinned baselines, paired measurements, repeatability and uncertainty records. Use when comparing timing, throughput, resource use or reliability across two builds or measurement configurations. | [52eb8108c5bd](<https://github.com/google/googletest/blob/52eb8108c5bdec04579160ae17225d66034bd723/docs/primer.md>) | BSD-3-Clause | Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised. |
| [esp32-development](<skills/esp32-development/SKILL.md>) | skill | Build, configure, flash, test, debug, and recover firmware for ESP32-family boards, including ESP-Mosaico kit bring-up, ESP-IDF C/C++, Arduino/PlatformIO, MicroPython, CircuitPython, ESPHome, Zephyr, Rust, and NuttX. Use when identifying an ESP32 board, choosing a framework, wiring GPIO or peripheral buses, integrating sensors or actuators, diagnosing serial/boot/power/network failures, planning OTA and production security, or automating hardware tests and fault injection. Do not use as a substitute for the exact board schematic, SoC datasheet, or attached component datasheet. | [62effe6a354a](<https://github.com/magnus919/agent-skills/tree/62effe6a354a41eb9352905dce21b592ac7e037d/esp32-development>) | MIT | Pinned source modes and paths reviewed and preflight --self-test passed on Python 3.13 without device access. Firmware, templates, and physical setup were not run. |
| [event-triggered-data-capture](<skills/event-triggered-data-capture/SKILL.md>) | skill | Design loss-aware event-triggered acquisition with bounded pre-trigger and post-trigger windows, monotonic timestamps, and replayable capture artifacts. | [0bc2487778e6](<https://github.com/sigrokproject/libsigrok/blob/0bc2487778e660f4d3116729b6f4aee2b1996bb0/src/session.c>) | GPL-3.0 family. Check per-file notices. (external reference only) | Node.js 24.19.0 offline assertions checked retained windows, trigger inclusion, missing sequences, incomplete capture, empty capture, and invalid order. |
| [executing-plans](<skills/executing-plans/SKILL.md>) | skill | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/executing-plans>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [finishing-a-development-branch](<skills/finishing-a-development-branch/SKILL.md>) | skill | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/finishing-a-development-branch>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [fixture-mesh-generation](<skills/fixture-mesh-generation/SKILL.md>) | skill | Generate connected, dimensioned hard-surface fixture meshes and verify geometric fidelity with CAP-3D-001. | [2d8b12f06b91](<https://github.com/nova1himanshu/ai-master-skills/blob/2d8b12f06b914986097883bd33760fd5ff77daf4/skills/engineering-benchmark-design/SKILL.md>) | LicenseRef-Repository-Owner | CAP-3D-001 exercises the recipe on four original synthetic fixture designs. |
| [hardware-in-the-loop-testing](<skills/hardware-in-the-loop-testing/SKILL.md>) | skill | Design repeatable hardware-in-the-loop test plans with fixture contracts, safe lease and teardown semantics, and portable verdicts. Use when promoting host and simulation tests to an approved physical test bench. | [9a853b2cfa73](<https://github.com/espressif/pytest-embedded/blob/9a853b2cfa736afd7519ef9d76bfc85376c1e590/README.md>) | Mixed; CC0-1.0 for examples and per-package licenses | Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised. |
| [hardware-safety-review](<skills/hardware-safety-review/SKILL.md>) | skill | Prepare a desk-based electrical and fixture hazard review for prototype commissioning. Use when checking whether documentation, ratings and evidence are adequate for a competent operator to review a test bench. | [ea1c174c1cbb](<https://github.com/espressif/esp-idf/blob/ea1c174c1cbb7348bd8ba0ff1eb306246938dd80/docs/en/hw-reference/index.rst>) | Apache-2.0 (repository default) | Executed the original offline example with Node.js 24.19.0; no upstream runtime or real hardware was exercised. |
| [industrial-product-development](<skills/industrial-product-development/SKILL.md>) | skill | Develop industrial diagnostics products with traceable requirements, pilot evidence, manufacturing costs, and field deployment controls. | [1db4e39e2df3](<https://github.com/fastapi/fastapi/blob/1db4e39e2df369fa6a008c138d20e2052f93086f/docs_src/first_steps/tutorial001.py>) | MIT (external reference only) | Node.js 24.19.0 offline assertions checked missing and stale mandatory evidence and approval after accepting current revisions. |
| [industrial-protocol-engineering](<skills/industrial-protocol-engineering/SKILL.md>) | skill | Analyze authorized offline UART, SPI, I2C, CAN, RS-485, and Modbus captures using explicit framing, timestamp alignment, and read-only diagnostics. | [080cf3a87edd](<https://github.com/pymodbus-dev/pymodbus/blob/080cf3a87eddc4b946e279c236ff334fbb8cdbde/pymodbus/framer/rtu.py>) | BSD-3-Clause (external reference only) | Node.js 24.19.0 offline assertions checked an inert Modbus read response, truncation, and incorrect CRC. |
| [receiving-code-review](<skills/receiving-code-review/SKILL.md>) | skill | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/receiving-code-review>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [requesting-code-review](<skills/requesting-code-review/SKILL.md>) | skill | Use when completing tasks, implementing major features, or before merging to verify work meets requirements | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/requesting-code-review>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [subagent-driven-development](<skills/subagent-driven-development/SKILL.md>) | skill | Use when executing implementation plans with independent tasks in the current session | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/subagent-driven-development>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [systematic-debugging](<skills/systematic-debugging/SKILL.md>) | skill | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/systematic-debugging>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [test-driven-development](<skills/test-driven-development/SKILL.md>) | skill | Use when implementing any feature or bugfix, before writing implementation code | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/test-driven-development>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [testgrid-circuit-design-sources](<skills/testgrid-circuit-design-sources/README.md>) | project | Select KiCad, ngspice, CircuitJS1 and SKiDL for fixture schematics, analog hypotheses and reproducible netlist workflows. | [29e507923544](<https://github.com/kicad/kicad-source-mirror/blob/29e507923544a9845dbef6d4acaa2bbbfa542160/README.md>) | GPL-3.0 family (KiCad); separate components and assets have their own terms | Statically checked project identities, selected source paths and available terms; no upstream programs or physical setup ran. |
| [testgrid-electronics-sources](<skills/testgrid-electronics-sources/README.md>) | knowledge | Locate official electronics fundamentals, KiCad implementation guidance, ADC measurement training, and anti-aliasing references for TestGrid bench design. | [28032ed940af](<https://github.com/kicad/kicad-doc/blob/28032ed940afc8b813c83a852f60482268c4d853/src/kicad/kicad.adoc>) | GPL-3.0-or-later or CC-BY-3.0-or-later (KiCad documentation external reference) | Verified official publisher pages and the live KiCad GitLab source pin. Verified the TI companion article and Analog Devices tutorial bytes. |
| [testgrid-embedded-sources](<skills/testgrid-embedded-sources/README.md>) | knowledge | Choose pinned ESP-IDF, FreeRTOS, Zephyr, PlatformIO and CMSIS references for embedded firmware build, debugging and verification. | [ea1c174c1cbb](<https://github.com/espressif/esp-idf/blob/ea1c174c1cbb7348bd8ba0ff1eb306246938dd80/docs/en/api-reference/peripherals/adc_continuous.rst>) | Apache-2.0 (ESP-IDF repository default; per-file variations may apply) | Statically checked project identities, selected source paths and available terms; no upstream programs or physical setup ran. |
| [testgrid-instrumentation-sources](<skills/testgrid-instrumentation-sources/README.md>) | knowledge | Review pinned acquisition, logic analyzer, waveform inspection, serial, CAN, VISA, Modbus and UDS sources against offline TestGrid fixtures. | [0bc2487778e6](<https://github.com/sigrokproject/libsigrok/blob/0bc2487778e660f4d3116729b6f4aee2b1996bb0/src/session.c>) | GPL-3.0 family. Check per-file notices. (external reference only) | Verified each exact Git commit, named source file, and documented license path. Referenced workloads were not executed. |
| [testgrid-product-sources](<skills/testgrid-product-sources/README.md>) | knowledge | Choose pinned event-ingestion, schema, trace timeline, SQLite, UI, analytics and product verification resources for TestGrid. | [c9f5d15bc64f](<https://github.com/google/perfetto/blob/c9f5d15bc64fa3875e36abaa6fd6f443383b1d6f/docs/instrumentation/track-events.md>) | Apache-2.0 (external reference only) | Verified pinned source and license paths. Exercised the original local event-store fixture against Node.js 24.19.0 in-memory SQLite. |
| [testgrid-pyserial-loopback-example](<skills/testgrid-pyserial-loopback-example/examples/test_context.py>) | example | Exercise repeatable virtual serial acquisition through pySerial loopback and inspect the upstream handler documentation. | [0e7634747568](<https://github.com/pyserial/pyserial/blob/0e7634747568547b8a7f9fd0c48ed74f16af4b23/documentation/url_handlers.rst>) | BSD-3-Clause | The exact upstream context-manager test passed on Windows with CPython 3.13.15 using the pinned virtual loopback implementation, isolated imports, and socket and process guards. Physical ports and remote handlers were outside the test. |
| [testgrid-signal-sources](<skills/testgrid-signal-sources/README.md>) | knowledge | Choose deterministic filters, FFT, wavelet, change-point, matrix-profile and statistical fault diagnosis methods using pinned upstream paths. | [fb0a4b1e3d5b](<https://github.com/scipy/scipy/blob/fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5/scipy/signal/tests/test_filter_design.py>) | BSD-3-Clause source with separate bundled notices (external reference only) | Verified each exact Git commit, named source file, and documented license path. Referenced workloads were not executed. |
| [testgrid-simulation-sources](<skills/testgrid-simulation-sources/README.md>) | knowledge | Select between Renode virtual hardware, QEMU record and replay, rr Linux process debugging, SimPy event modeling, NASA F Prime and Wokwi. | [80537fc4de8f](<https://github.com/renode/renode-docs/blob/80537fc4de8fb7b41ea42bf66a295940b00d0cc0/source/introduction/testing.md>) | Upstream documentation terms not verified for redistribution; external reference only | Statically checked project identities, selected source paths and available terms; no upstream programs or physical setup ran. |
| [testgrid-sqlite-replay-example](<skills/testgrid-sqlite-replay-example/README.md>) | example | Reproduce event ordering, deduplication, and capture completeness with a local SQLite replay fixture. | [92a6c5c3636f](<https://github.com/sqlite/sqlite/commit/92a6c5c3636faa021ecc3be5403a00f50f65eda7>) | SQLite core public-domain dedication | Ran three synthetic Node test cases for canonical replay, duplicate transaction rollback, and truncated capture. |
| [testgrid-verification-sources](<skills/testgrid-verification-sources/README.md>) | knowledge | Plan layered firmware and system verification using pytest, Hypothesis, pytest-embedded, Unity, Ceedling, CMock, Robot Framework, GoogleTest and NASA guidance. | [9a853b2cfa73](<https://github.com/espressif/pytest-embedded/blob/9a853b2cfa736afd7519ef9d76bfc85376c1e590/README.md>) | Mixed; CC0-1.0 examples and per-package licensing | Statically checked project identities, selected source paths and available terms; no upstream programs or physical setup ran. |
| [time-series-fault-diagnosis](<skills/time-series-fault-diagnosis/SKILL.md>) | skill | Detect and investigate transients, level shifts and drift with robust baselines, timestamp uncertainty, and event correlation. | [fb0a4b1e3d5b](<https://github.com/scipy/scipy/blob/fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5/scipy/signal/tests/test_filter_design.py>) | BSD-3-Clause source with separate bundled notices (external reference only) | Node.js 24.19.0 offline assertions checked level shift persistence, isolated spikes, missing samples, and alternating excursion signs. |
| [using-git-worktrees](<skills/using-git-worktrees/SKILL.md>) | skill | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/using-git-worktrees>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [verification-before-completion](<skills/verification-before-completion/SKILL.md>) | skill | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/verification-before-completion>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [writing-plans](<skills/writing-plans/SKILL.md>) | skill | Use when you have a spec or requirements for a multi-step task, before touching code | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/writing-plans>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [writing-skills](<skills/writing-skills/SKILL.md>) | skill | Use when creating new skills, editing existing skills, or verifying skills work before deployment | [22f0b463e7a5](<https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/writing-skills>) | MIT | Compared upstream tree and MIT license at v7.0.2; checked packaged files, registry metadata and link resolution. Helper source was reviewed separately; live agent or browser behavior was not exercised. |
| [yt-dlp](<skills/yt-dlp/SKILL.md>) | skill | Inspect available formats and save authorized video, audio, or subtitles from a supported media URL using the yt-dlp CLI. Use for individual items the user owns, has permission to download, or can download under an applicable license. | [6f73a8d1664a](<https://github.com/yt-dlp/yt-dlp/commit/6f73a8d1664a58cdef8c25f01ffb5ab9cf730408>) | Unlicense (source and base PyPI distributions), GPLv3+ (PyInstaller binaries), ISC and MIT notices (some bundled releases) | Registry metadata and local references checked. Media operations were outside the initialization scope. |
<!-- skill-index:end -->

The machine-readable index is [SKILL_INDEX.json](SKILL_INDEX.json).

For TestGrid, see the [capability map, security review, and verification boundaries](docs/testgrid-acquisition.md).

## Find and load resources

```sh
npm run --silent skill:discover -- subtitles --limit 3
npm run --silent skill:discover -- --kind workflow --type template
npm run --silent skill:inspect -- yt-dlp
```

`skill:discover` searches the generated index using entry names, descriptions, capabilities, dependencies, compatibility tags, and resource metadata. It returns up to five matching entries by default and up to three resource paths per entry. Add `--kind`, `--type`, or an exact `--compatibility` tag to narrow the results. `skill:inspect` returns one entry's metadata, including resource dependencies, provenance and omissions. Open the returned entry point or resource only when it fits the task. Both commands read the index alone, so check it after editing the registry.

## Repository commands

Run these commands from the repository root with Node.js 22 or newer, npm, and Git.

```sh
npm ci --ignore-scripts
npm run validate
npm run index:generate
npm run index:check
npm test
```

Validation checks YAML metadata, provenance fields, listed license files, relative Markdown links, resource dependencies, regular file types, and portable paths. It detects duplicate entry names, normalized native instructions, and canonical vendored repository paths. It reads files as data. Behavioral tests and license and security decisions belong in the recorded review.

## Importing a skill

Use a trusted local clone of the verified upstream GitHub repository with the exact commit available. Keep the manifest outside the registry. The `files` object maps exact Git paths from anywhere in that commit to portable paths inside the new entry. `sourcePath` identifies the primary upstream file or directory. Include shared scripts, templates, docs, manifests and lockfiles the entry needs, alongside applicable license, copyright, and attribution files. Supply an `instructions` string with a complete local `SKILL.md` when adapting an upstream resource into a native skill. Describe the adaptation in `changes`.

```json
{
  "name": "example-skill",
  "files": {
    ".agents/skills/example-skill/SKILL.md": "SKILL.md",
    ".github/workflows/build.yml": "workflows/build.yml",
    "shared/package.sh": "scripts/package.sh",
    "LICENSE": "LICENSE"
  },
  "upstream": {
    "kind": "vendored",
    "repository": "https://github.com/example-owner/example-repo",
    "commit": "0123456789abcdef0123456789abcdef01234567",
    "sourcePath": ".agents/skills/example-skill",
    "licenses": ["MIT"],
    "licenseFiles": ["LICENSE"],
    "dependencies": ["Bash"],
    "changes": "Copied the skill and the repository license.",
    "validation": "<checks, results, and remaining limitations>",
    "review": "<license scope and security review findings>",
    "catalog": {
      "kind": "skill",
      "capabilities": ["package build artifacts"],
      "compatibility": ["Codex", "Linux"],
      "entryPoints": ["SKILL.md"],
      "verification": "static",
      "resources": {
        "workflows/build.yml": {
          "type": "workflow",
          "description": "Example CI job for packaging artifacts.",
          "requires": ["scripts/package.sh"],
          "licenses": ["MIT"]
        }
      },
      "omittedResources": [
        { "sourcePath": "examples/optional.md", "reason": "Demonstrates a separate use case." }
      ]
    }
  }
}
```

```sh
npm run skill:import -- path/to/manifest.json path/to/upstream
npm run skill:import -- path/to/manifest.json path/to/upstream --apply REVIEWED_FINGERPRINT
npm run validate
```

The preview prints the exact commit, selected paths, Git modes, SHA-256 hashes, and a fingerprint. Inspect those files at the pinned commit before applying. Review instructions, dependencies, external calls, sensitive data access, and filesystem side effects. Run applicable behavioral checks in isolation and record the results before integration. Re-run the preview after any manifest change.

Git paths under `.agents/`, `.github/`, and other control directories may be read from a pin. Store workflows and agent-instruction examples under ordinary catalog paths such as `workflows/build.yml` and `references/agent-setup.md`. The importer rejects local control directories, nested skill entry points, symlinks, and submodules. It never runs imported files. The generated file map preserves exact source paths, modes, and hashes. For relocated Markdown references, the validator can resolve the original target through that map or a recorded omission. Use the catalog to locate the relocated file, or supply a local guide with working links. Stage imported files with `git -c core.autocrlf=false add -- skills/<name>/` to preserve source bytes. On Windows, restore reviewed executable bits with `git update-index --chmod=+x -- <file>`.

`catalog.kind` accepts `skill`, `tool`, `knowledge`, `workflow`, `example`, and `project`. For kinds other than `skill`, supply a description and local entry points and use a guide, program, or project file as the primary entry point. Preserve the usable source tree and dependency manifests for a complete tool or project. Use a pinned reference and record omissions when redistribution or verification limits what you can retain. Edges in `resources.<path>.requires` point to retained local files. Put external dependencies in `upstream.dependencies`. The registry infers resource types unless an entry overrides them. Status `tested` means the reviewer recorded a behavioral check, `static` means static review, and `unverified` indicates no structured status was supplied. Explicit `omittedResources: []` records an empty omission list. Legacy manifests and entries default to native skills and keep their existing metadata and commands.

## Parallel imports

The coordinator records the assignments and starts two worktrees at the same revision of `main`. Use a unique branch and worktree path for each batch.

```sh
git rev-parse main
git worktree add -b codex/import-a ../skills-import-a BASE_SHA
git worktree add -b codex/import-b ../skills-import-b BASE_SHA
```

Give each worker disjoint skill directories. Each worker installs dependencies in their worktree, validates the registry, and commits only assigned paths. The coordinator reviews and cherry-picks the skill commits, regenerates both indexes once, runs all checks, and pushes the integrated branch. See [AGENTS.md](AGENTS.md) for the full review workflow.

See [Batch 001 branch review and retry instructions](docs/batch-001-review.md) for Agent 1 and Agent 2.

## Sync to Codex

```sh
npm run skill:sync -- yt-dlp
npm run skill:sync -- yt-dlp --apply
```

Use `--all` to select every native skill or `--target <directory>` to test a different destination. The default destination is `$CODEX_HOME/skills` when set and `~/.codex/skills` otherwise. Preview is the default. Applying copies complete native skills, skips byte-identical installations, and reports conflicts with existing global skills for manual resolution.
