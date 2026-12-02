---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/create-runner-adapter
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
    - create runner adapter
    - Add a new harness/provider integration to native Paperclip Runner, from
      requirements and protocol research through implementation, packaging, and
      real end-to-end acceptance
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/doc/RUNNER-INTEGRATION-PLAYBOOK.md:
      description: RUNNER INTEGRATION PLAYBOOK from the pinned upstream tree.
    references/upstream/doc/runner-integration-templates.md:
      description: runner integration templates from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for create runner adapter.
  omittedResources:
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
    sourcePath: .agents/skills/create-runner-adapter/SKILL.md
    mode: "100644"
    sha256: 5d112873f396d4d953afb6eba3337bb2b30ecef8b18d07fc2d2e23abf3e2f26e
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/RUNNER-INTEGRATION-PLAYBOOK.md:
    sourcePath: doc/RUNNER-INTEGRATION-PLAYBOOK.md
    mode: "100644"
    sha256: b4b28475a2a12a0c66f1aa3bd7a09145742e418049dbacf0fa078010fca9cf4e
  references/upstream/doc/runner-integration-templates.md:
    sourcePath: doc/runner-integration-templates.md
    mode: "100644"
    sha256: 0be605a57c91685b5d913d667f7859fabe854b44058d87d8e804f7a6a21b9671
---

# Upstream
