---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/add-product-e2e-eval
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
    - add product e2e eval
    - Add or extend a Paperclip full-stack runner E2E workflow, fixture,
      matcher, or report evidence path for local or Daytona execution.
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/doc/evals.md:
      description: evals from the pinned upstream tree.
    references/upstream/tests/runner-e2e/README.md:
      description: README from the pinned upstream tree.
    references/upstream/tests/runner-e2e/SUITES.md:
      description: SUITES from the pinned upstream tree.
    references/upstream/tests/runner-e2e/catalog.ts:
      type: example
      description: catalog.ts from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for add product e2e eval.
  omittedResources:
    - sourcePath: .agents/skills/add-runner-eval/SKILL.md
      reason: Linked runtime or repository resource is accessible at the exact
        upstream pin.
    - sourcePath: .agents/skills/paperclip-evals/SKILL.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .agents/skills/paperclip-page/SKILL.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/grok-native-runner.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/muse-personal-agent.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-10-01-public-mcp-paid-eval-results.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-10-03-native-completion-consolidation.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-10-04-native-completion-answer-fix.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-10-06-native-connection-guidance.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-10-07-native-connection-baseline-repair.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-10-08-wait-resume-ownership.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/plans/2026-11-22-antigravity-qualification.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/runner-api-tools.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/RUNNER-INTEGRATION-PLAYBOOK.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: docker/daytona-runner/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: packages/adapter-utils/src/startup-reuse.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/docs/runner-protocol-live-evals.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: packages/paperclip-runner/docs/runner-workflow-evals.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: server/src/services/connectors/slack/evals/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/e2e/cases-read-only.spec.ts
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/lifecycle-baseline/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/ANTIGRAVITY-AGENT-JOURNEY.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/CHAT-FEATURES.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/chat-scenarios/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/CONTINUATION-ACCOUNTING.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/EVERYDAY-WORKFLOWS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/FIXTURES.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/GITHUB-REVIEW-JOURNEY.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/LIFECYCLE-BASELINE.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/NATIVE-COMPLETION.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/OPERATIONS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/PLAN-TASK-GUIDANCE.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/PRODUCT-JOURNEYS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/product-journeys/AGENT-SETTINGS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/product-journeys/saved-skill-use.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/product-journeys/task-dependency-resume.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/PROVIDER-CONNECTIONS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/PUBLIC-MCP.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/QUALIFICATION-2026-09-21.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/SECURITY.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: tests/runner-e2e/STOCK-HARNESS.md
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/add-product-e2e-eval/SKILL.md
    mode: "100644"
    sha256: 2246b9d7feb87c1635dad5b185d755ba47c74d22a6a00aaef0f47c86a8cad5a4
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/evals.md:
    sourcePath: doc/evals.md
    mode: "100644"
    sha256: 0ccf3822275c106878e94b1c7792e6b7a88e1a2480f5c1119a960882d57a4ebe
  references/upstream/tests/runner-e2e/README.md:
    sourcePath: tests/runner-e2e/README.md
    mode: "100644"
    sha256: d0864435a33fa6a314ebf6030be1ec8d64818f271b04a6b442b52f52e66b40f5
  references/upstream/tests/runner-e2e/SUITES.md:
    sourcePath: tests/runner-e2e/SUITES.md
    mode: "100644"
    sha256: bf6b7f5cf9dcd24775f1024f286d21cd81bdf5345edb82f2bc5e0d3ded336533
  references/upstream/tests/runner-e2e/catalog.ts:
    sourcePath: tests/runner-e2e/catalog.ts
    mode: "100644"
    sha256: 5ba47e0fd2c105b235718e288adadbb1ea8bdbe38ccab6ccb1dab632f9f6fc30
---

# Upstream
