---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/create-external-bot-integration
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Paperclip source or matching instance at the pinned revision
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds repository-specific operating or
  development guidance beyond the prior Batch 001-A entries.
validation: Verified pinned Git blobs, portable paths, local references and
  license notices. App commands, authenticated services and model execution were
  not run.
review: Inspected the pinned entry and mapped resource types, external calls,
  access to credentials and potential workspace side effects. Use reviewed
  upstream checkout dependencies for app commands. Source license does not cover
  model weights or separately licensed assets.
catalog:
  kind: skill
  capabilities:
    - create external bot integration
    - Build and qualify external bots such as Dot in Paperclip
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream-openai.yaml:
      description: openai from the pinned upstream tree.
    references/conformance-tests.md:
      description: conformance tests from the pinned upstream tree.
    references/dot-case-study.md:
      description: dot case study from the pinned upstream tree.
    references/onboarding-and-prompts.md:
      description: onboarding and prompts from the pinned upstream tree.
    references/release-contract.md:
      description: release contract from the pinned upstream tree.
    references/runner-architecture.md:
      description: runner architecture from the pinned upstream tree.
    references/troubleshooting-and-deployment.md:
      description: troubleshooting and deployment from the pinned upstream tree.
    references/upstream/doc/RUNNER-INTEGRATION-PLAYBOOK.md:
      description: RUNNER INTEGRATION PLAYBOOK from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for create external bot integration.
  omittedResources:
    - sourcePath: .agents/skills/create-runner-adapter/SKILL.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: cli/src/commands/runtime.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/AGENT-ARTIFACTS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/architecture/paperclip-runner-compatibility.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/architecture/paperclip-runner-daytona-networking.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/architecture/paperclip-runner.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/runner-integration-templates.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: packages/paperclip-runner/acpx-profiles.json
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/protocol
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/protocol/provider-schemas/acpx-sidecar.schema.json
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/runner/crates/runner-core/src
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/scripts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/scripts/generate-acpx-profiles.mjs
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/cli
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/conformance
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/contracts/harness-driver.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/contracts/native-execution.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/acpx-runtime-adapter.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/capability-profiles.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/codex-acpx-driver.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/driver-profile.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/model-verification.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/profile-activity.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/profile-extensions.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/provider-mode.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/qualified-profiles.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/recovery-identity.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/drivers/acpx/sidecar-protocol.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/mock-core
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/src/provider-events.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/test
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/test/acpx-model-selection-package-contract.test.mjs
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/shared/src/agent-runner.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: rules/runtime-dependency-boundaries.mdc
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: server/src/services/native-runtime
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: server/src/services/native-runtime/remote-provider-pack.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/catalog.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/daytona-image-content.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/fixture-registry.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/FIXTURES.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/SECURITY.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: ui/src/adapters/paperclip-runner
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/create-external-bot-integration/SKILL.md
    mode: "100644"
    sha256: 44398cb3094e1c65961b5e60a735556c73213e2fd14dfb628b9b4bbefd2223bf
  references/upstream-openai.yaml:
    sourcePath: .agents/skills/create-external-bot-integration/agents/openai.yaml
    mode: "100644"
    sha256: 9d7dffec1c71440f2fe5a5747350c163b289b345a51f899e387e9d3ef03afa05
  references/conformance-tests.md:
    sourcePath: .agents/skills/create-external-bot-integration/references/conformance-tests.md
    mode: "100644"
    sha256: c602cfb72d33d8e0457667352f4c9bfc969035ac8694a29ae129c30609d560ec
  references/dot-case-study.md:
    sourcePath: .agents/skills/create-external-bot-integration/references/dot-case-study.md
    mode: "100644"
    sha256: 8cf78d0325e27938ae1dc178b14432e719e17762af029f64035a8159c201d68f
  references/onboarding-and-prompts.md:
    sourcePath: .agents/skills/create-external-bot-integration/references/onboarding-and-prompts.md
    mode: "100644"
    sha256: ab174a0d12e8aa8ef298e0308f8c6a2e50f40665c9bb2550115920ba2b68fc91
  references/release-contract.md:
    sourcePath: .agents/skills/create-external-bot-integration/references/release-contract.md
    mode: "100644"
    sha256: 55808c946789d1e6ea6fd34b43effb7204be6be7d5ab7d5720d1509361549611
  references/runner-architecture.md:
    sourcePath: .agents/skills/create-external-bot-integration/references/runner-architecture.md
    mode: "100644"
    sha256: 1c340cc9fd46e79a48676bb8c86561834be86d26c7eab4441d6af62eede1d99a
  references/troubleshooting-and-deployment.md:
    sourcePath: .agents/skills/create-external-bot-integration/references/troubleshooting-and-deployment.md
    mode: "100644"
    sha256: 8c473a47d99ebd78f5b1b90097d23a8eafb366816b6582b46e347b4f92322bd9
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/RUNNER-INTEGRATION-PLAYBOOK.md:
    sourcePath: doc/RUNNER-INTEGRATION-PLAYBOOK.md
    mode: "100644"
    sha256: b4b28475a2a12a0c66f1aa3bd7a09145742e418049dbacf0fa078010fca9cf4e
---

# Upstream
