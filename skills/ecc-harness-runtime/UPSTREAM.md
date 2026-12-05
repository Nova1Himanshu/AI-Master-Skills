---
kind: vendored
repository: https://github.com/affaan-m/ECC
commit: 4adeee6732a12d1540f49a4d50a38ce8c97f9a53
sourcePath: scripts
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - ECC 2.2.3 at the pinned revision
  - Node.js >=18
  - Yarn 4.9.2 for full upstream setup
  - Compatible reviewed host adapter for any hook or memory runtime
changes: Mapped original Git blobs into inert, portable text resources with the
  original path and mode recorded. Defined an inspectable catalog entry point.
validation: Verified pinned object identity, resource mapping, file types,
  registry metadata and staged byte integrity. Live runtimes and integrations
  were not exercised.
review: MIT notices at the original paths, including scoped notices where
  retained. Distinct source capabilities preserve ECC context routing, instinct
  and hook semantics alongside Superpowers. Catalog resources are snapshots
  stored as inert text. Review filesystem, transcript, process and network
  behavior in a disposable checkout before enabling hooks or installing a host
  adapter. Evaluations here document controls and are not an approval to run
  them. Existing Superpowers workflows remain independently discoverable. ECC
  references add harness-specific memory, context, execution and verification
  details.
catalog:
  kind: knowledge
  description: ECC runtime implementation, dependency locks, schemas, harness
    tests and optimization fixtures.
  capabilities:
    - runtime internals
    - tests
    - context budgets
    - evaluator
    - benchmark
    - schemas
    - dependency lock
  compatibility:
    - portable reference
    - offline review
  entryPoints:
    - sources/package.json.txt
  verification: static
  resources:
    sources/VERSION.txt:
      type: dependency
      description: VERSION at the pinned upstream revision.
    sources/ecc2/Cargo.lock.txt:
      type: dependency
      description: ecc2/Cargo.lock at the pinned upstream revision.
    sources/ecc2/Cargo.toml.txt:
      type: configuration
      description: ecc2/Cargo.toml at the pinned upstream revision.
    sources/ecc2/README.md.txt:
      type: documentation
      description: ecc2/README.md at the pinned upstream revision.
    sources/ecc2/rust-toolchain.toml.txt:
      type: configuration
      description: ecc2/rust-toolchain.toml at the pinned upstream revision.
    sources/ecc2/src/comms/mod.rs.txt:
      type: script
      description: ecc2/src/comms/mod.rs at the pinned upstream revision.
    sources/ecc2/src/config/mod.rs.txt:
      type: script
      description: ecc2/src/config/mod.rs at the pinned upstream revision.
    sources/ecc2/src/harness_eval.rs.txt:
      type: script
      description: ecc2/src/harness_eval.rs at the pinned upstream revision.
    sources/ecc2/src/main.rs.txt:
      type: script
      description: ecc2/src/main.rs at the pinned upstream revision.
    sources/ecc2/src/notifications.rs.txt:
      type: script
      description: ecc2/src/notifications.rs at the pinned upstream revision.
    sources/ecc2/src/observability/mod.rs.txt:
      type: script
      description: ecc2/src/observability/mod.rs at the pinned upstream revision.
    sources/ecc2/src/session/daemon.rs.txt:
      type: script
      description: ecc2/src/session/daemon.rs at the pinned upstream revision.
    sources/ecc2/src/session/manager.rs.txt:
      type: script
      description: ecc2/src/session/manager.rs at the pinned upstream revision.
    sources/ecc2/src/session/mod.rs.txt:
      type: script
      description: ecc2/src/session/mod.rs at the pinned upstream revision.
    sources/ecc2/src/session/output.rs.txt:
      type: script
      description: ecc2/src/session/output.rs at the pinned upstream revision.
    sources/ecc2/src/session/runtime.rs.txt:
      type: script
      description: ecc2/src/session/runtime.rs at the pinned upstream revision.
    sources/ecc2/src/session/store.rs.txt:
      type: script
      description: ecc2/src/session/store.rs at the pinned upstream revision.
    sources/ecc2/src/tui/app.rs.txt:
      type: script
      description: ecc2/src/tui/app.rs at the pinned upstream revision.
    sources/ecc2/src/tui/mod.rs.txt:
      type: script
      description: ecc2/src/tui/mod.rs at the pinned upstream revision.
    sources/ecc2/src/tui/widgets.rs.txt:
      type: script
      description: ecc2/src/tui/widgets.rs at the pinned upstream revision.
    sources/ecc2/src/worktree/mod.rs.txt:
      type: script
      description: ecc2/src/worktree/mod.rs at the pinned upstream revision.
    sources/eslint.config.js.txt:
      type: script
      description: eslint.config.js at the pinned upstream revision.
    sources/package-lock.json.txt:
      type: dependency
      description: package-lock.json at the pinned upstream revision.
    sources/package.json.txt:
      type: dependency
      description: package.json at the pinned upstream revision.
      requires:
        - sources/pyproject.toml.txt
        - sources/scaffolds/cursor/hooks.json.txt
        - sources/tests/fixtures/docker-plugin-project/package.json.txt
    sources/pyproject.toml.txt:
      type: dependency
      description: pyproject.toml at the pinned upstream revision.
    sources/scaffolds/cursor/ecc-agent-data.json.txt:
      type: template
      description: scaffolds/cursor/ecc-agent-data.json at the pinned upstream revision.
    sources/scaffolds/cursor/hooks.json.txt:
      type: template
      description: scaffolds/cursor/hooks.json at the pinned upstream revision.
    sources/schemas/agent.schema.json.txt:
      type: configuration
      description: schemas/agent.schema.json at the pinned upstream revision.
    sources/schemas/capsule-envelope.schema.json.txt:
      type: configuration
      description: schemas/capsule-envelope.schema.json at the pinned upstream revision.
    sources/schemas/context-carrier.schema.json.txt:
      type: configuration
      description: schemas/context-carrier.schema.json at the pinned upstream revision.
    sources/schemas/context-pack-registry.schema.json.txt:
      type: configuration
      description: schemas/context-pack-registry.schema.json at the pinned upstream
        revision.
    sources/schemas/ecc-install-config.schema.json.txt:
      type: configuration
      description: schemas/ecc-install-config.schema.json at the pinned upstream revision.
    sources/schemas/hooks-metadata.schema.json.txt:
      type: configuration
      description: schemas/hooks-metadata.schema.json at the pinned upstream revision.
    sources/schemas/hooks.schema.json.txt:
      type: configuration
      description: schemas/hooks.schema.json at the pinned upstream revision.
    sources/schemas/install-components.schema.json.txt:
      type: configuration
      description: schemas/install-components.schema.json at the pinned upstream revision.
    sources/schemas/install-modules.schema.json.txt:
      type: configuration
      description: schemas/install-modules.schema.json at the pinned upstream revision.
    sources/schemas/install-profiles.schema.json.txt:
      type: configuration
      description: schemas/install-profiles.schema.json at the pinned upstream revision.
    sources/schemas/install-state.schema.json.txt:
      type: configuration
      description: schemas/install-state.schema.json at the pinned upstream revision.
    sources/schemas/package-manager.schema.json.txt:
      type: configuration
      description: schemas/package-manager.schema.json at the pinned upstream revision.
    sources/schemas/plugin.schema.json.txt:
      type: configuration
      description: schemas/plugin.schema.json at the pinned upstream revision.
    sources/schemas/provenance.schema.json.txt:
      type: configuration
      description: schemas/provenance.schema.json at the pinned upstream revision.
    sources/schemas/state-store.schema.json.txt:
      type: configuration
      description: schemas/state-store.schema.json at the pinned upstream revision.
    sources/scripts/agent-convert.js.txt:
      type: script
      description: scripts/agent-convert.js at the pinned upstream revision.
    sources/scripts/antigravity/hook-bridge.js.txt:
      type: script
      description: scripts/antigravity/hook-bridge.js at the pinned upstream revision.
    sources/scripts/astra-review.js.txt:
      type: script
      description: scripts/astra-review.js at the pinned upstream revision.
    sources/scripts/auto-update.js.txt:
      type: script
      description: scripts/auto-update.js at the pinned upstream revision.
    sources/scripts/build-opencode-agents.js.txt:
      type: script
      description: scripts/build-opencode-agents.js at the pinned upstream revision.
    sources/scripts/build-opencode.js.txt:
      type: script
      description: scripts/build-opencode.js at the pinned upstream revision.
    sources/scripts/build-pi-core.js.txt:
      type: script
      description: scripts/build-pi-core.js at the pinned upstream revision.
    sources/scripts/catalog.js.txt:
      type: script
      description: scripts/catalog.js at the pinned upstream revision.
    sources/scripts/ci/audit-closed-references.js.txt:
      type: script
      description: scripts/ci/audit-closed-references.js at the pinned upstream revision.
    sources/scripts/ci/catalog.js.txt:
      type: script
      description: scripts/ci/catalog.js at the pinned upstream revision.
    sources/scripts/ci/check-hooks-schema-keys.js.txt:
      type: script
      description: scripts/ci/check-hooks-schema-keys.js at the pinned upstream revision.
    sources/scripts/ci/check-spec-freshness.js.txt:
      type: script
      description: scripts/ci/check-spec-freshness.js at the pinned upstream revision.
    sources/scripts/ci/check-unicode-safety.js.txt:
      type: script
      description: scripts/ci/check-unicode-safety.js at the pinned upstream revision.
    sources/scripts/ci/generate-command-registry.js.txt:
      type: script
      description: scripts/ci/generate-command-registry.js at the pinned upstream revision.
    sources/scripts/ci/issue-submission-guard.js.txt:
      type: script
      description: scripts/ci/issue-submission-guard.js at the pinned upstream revision.
    sources/scripts/ci/pi-core-load-test.js.txt:
      type: script
      description: scripts/ci/pi-core-load-test.js at the pinned upstream revision.
    sources/scripts/ci/pr-burst-guard.js.txt:
      type: script
      description: scripts/ci/pr-burst-guard.js at the pinned upstream revision.
    sources/scripts/ci/scan-supply-chain-iocs.js.txt:
      type: script
      description: scripts/ci/scan-supply-chain-iocs.js at the pinned upstream revision.
    sources/scripts/ci/skill-references.js.txt:
      type: script
      description: scripts/ci/skill-references.js at the pinned upstream revision.
    sources/scripts/ci/supply-chain-advisory-sources.js.txt:
      type: script
      description: scripts/ci/supply-chain-advisory-sources.js at the pinned upstream
        revision.
    sources/scripts/ci/validate-agents.js.txt:
      type: script
      description: scripts/ci/validate-agents.js at the pinned upstream revision.
    sources/scripts/ci/validate-carrier-closure.js.txt:
      type: script
      description: scripts/ci/validate-carrier-closure.js at the pinned upstream revision.
    sources/scripts/ci/validate-commands.js.txt:
      type: script
      description: scripts/ci/validate-commands.js at the pinned upstream revision.
    sources/scripts/ci/validate-grok-pin.js.txt:
      type: script
      description: scripts/ci/validate-grok-pin.js at the pinned upstream revision.
    sources/scripts/ci/validate-hooks.js.txt:
      type: script
      description: scripts/ci/validate-hooks.js at the pinned upstream revision.
    sources/scripts/ci/validate-install-manifests.js.txt:
      type: script
      description: scripts/ci/validate-install-manifests.js at the pinned upstream revision.
    sources/scripts/ci/validate-no-personal-paths.js.txt:
      type: script
      description: scripts/ci/validate-no-personal-paths.js at the pinned upstream revision.
    sources/scripts/ci/validate-openspec-syntax.js.txt:
      type: script
      description: scripts/ci/validate-openspec-syntax.js at the pinned upstream revision.
    sources/scripts/ci/validate-rules.js.txt:
      type: script
      description: scripts/ci/validate-rules.js at the pinned upstream revision.
    sources/scripts/ci/validate-skill-host-compat.js.txt:
      type: script
      description: scripts/ci/validate-skill-host-compat.js at the pinned upstream revision.
    sources/scripts/ci/validate-skills.js.txt:
      type: script
      description: scripts/ci/validate-skills.js at the pinned upstream revision.
    sources/scripts/ci/validate-workflow-security.js.txt:
      type: script
      description: scripts/ci/validate-workflow-security.js at the pinned upstream revision.
    sources/scripts/ci/verify-release-gates.js.txt:
      type: script
      description: scripts/ci/verify-release-gates.js at the pinned upstream revision.
    sources/scripts/claw.js.txt:
      type: script
      description: scripts/claw.js at the pinned upstream revision.
    sources/scripts/codemaps/generate.ts.txt:
      type: script
      description: scripts/codemaps/generate.ts at the pinned upstream revision.
    sources/scripts/codex/check-codex-global-state.sh.txt:
      type: script
      description: scripts/codex/check-codex-global-state.sh at the pinned upstream
        revision.
    sources/scripts/codex/check-plugin-cache.js.txt:
      type: script
      description: scripts/codex/check-plugin-cache.js at the pinned upstream revision.
    sources/scripts/codex/install-global-git-hooks.sh.txt:
      type: script
      description: scripts/codex/install-global-git-hooks.sh at the pinned upstream
        revision.
    sources/scripts/codex/legacy-sync-state.js.txt:
      type: script
      description: scripts/codex/legacy-sync-state.js at the pinned upstream revision.
    sources/scripts/codex/merge-codex-config.js.txt:
      type: script
      description: scripts/codex/merge-codex-config.js at the pinned upstream revision.
    sources/scripts/codex/merge-mcp-config.js.txt:
      type: script
      description: scripts/codex/merge-mcp-config.js at the pinned upstream revision.
    sources/scripts/config-health.py.txt:
      type: script
      description: scripts/config-health.py at the pinned upstream revision.
    sources/scripts/config_health_constants.py.txt:
      type: script
      description: scripts/config_health_constants.py at the pinned upstream revision.
    sources/scripts/config_health_paths.py.txt:
      type: script
      description: scripts/config_health_paths.py at the pinned upstream revision.
    sources/scripts/config_health_scan.py.txt:
      type: script
      description: scripts/config_health_scan.py at the pinned upstream revision.
    sources/scripts/consult.js.txt:
      type: script
      description: scripts/consult.js at the pinned upstream revision.
    sources/scripts/control-pane.js.txt:
      type: script
      description: scripts/control-pane.js at the pinned upstream revision.
    sources/scripts/coordination-inventory.js.txt:
      type: script
      description: scripts/coordination-inventory.js at the pinned upstream revision.
    sources/scripts/dashboard-web.js.txt:
      type: script
      description: scripts/dashboard-web.js at the pinned upstream revision.
    sources/scripts/dev/generate-skill-triggers.js.txt:
      type: script
      description: scripts/dev/generate-skill-triggers.js at the pinned upstream revision.
    sources/scripts/discord/announcement-core.mjs.txt:
      type: script
      description: scripts/discord/announcement-core.mjs at the pinned upstream revision.
    sources/scripts/discord/ecc-bot.mjs.txt:
      type: script
      description: scripts/discord/ecc-bot.mjs at the pinned upstream revision.
    sources/scripts/discord/register-commands.mjs.txt:
      type: script
      description: scripts/discord/register-commands.mjs at the pinned upstream revision.
    sources/scripts/discord/release-announce.mjs.txt:
      type: script
      description: scripts/discord/release-announce.mjs at the pinned upstream revision.
    sources/scripts/discussion-audit.js.txt:
      type: script
      description: scripts/discussion-audit.js at the pinned upstream revision.
    sources/scripts/doctor.js.txt:
      type: script
      description: scripts/doctor.js at the pinned upstream revision.
    sources/scripts/dsh/generate-hooks-config.js.txt:
      type: script
      description: scripts/dsh/generate-hooks-config.js at the pinned upstream revision.
    sources/scripts/ecc.js.txt:
      type: script
      description: scripts/ecc.js at the pinned upstream revision.
    sources/scripts/eval-harness.js.txt:
      type: script
      description: scripts/eval-harness.js at the pinned upstream revision.
    sources/scripts/feedback.js.txt:
      type: script
      description: scripts/feedback.js at the pinned upstream revision.
    sources/scripts/gan-harness.sh.txt:
      type: script
      description: scripts/gan-harness.sh at the pinned upstream revision.
    sources/scripts/gemini-adapt-agents.js.txt:
      type: script
      description: scripts/gemini-adapt-agents.js at the pinned upstream revision.
    sources/scripts/github-coordination.js.txt:
      type: script
      description: scripts/github-coordination.js at the pinned upstream revision.
    sources/scripts/grok-install.js.txt:
      type: script
      description: scripts/grok-install.js at the pinned upstream revision.
    sources/scripts/harness-adapter-compliance.js.txt:
      type: script
      description: scripts/harness-adapter-compliance.js at the pinned upstream revision.
    sources/scripts/harness-audit.js.txt:
      type: script
      description: scripts/harness-audit.js at the pinned upstream revision.
    sources/scripts/hooks/antigravity-hook-bridge.js.txt:
      type: script
      description: scripts/hooks/antigravity-hook-bridge.js at the pinned upstream revision.
    sources/scripts/hooks/auto-tmux-dev.js.txt:
      type: script
      description: scripts/hooks/auto-tmux-dev.js at the pinned upstream revision.
    sources/scripts/hooks/bash-hook-dispatcher.js.txt:
      type: script
      description: scripts/hooks/bash-hook-dispatcher.js at the pinned upstream revision.
    sources/scripts/hooks/block-no-verify.js.txt:
      type: script
      description: scripts/hooks/block-no-verify.js at the pinned upstream revision.
    sources/scripts/hooks/check-console-log.js.txt:
      type: script
      description: scripts/hooks/check-console-log.js at the pinned upstream revision.
    sources/scripts/hooks/check-hook-enabled.js.txt:
      type: script
      description: scripts/hooks/check-hook-enabled.js at the pinned upstream revision.
    sources/scripts/hooks/config-protection.js.txt:
      type: script
      description: scripts/hooks/config-protection.js at the pinned upstream revision.
    sources/scripts/hooks/context-gate.js.txt:
      type: script
      description: scripts/hooks/context-gate.js at the pinned upstream revision.
    sources/scripts/hooks/context-prompt-suggestions.js.txt:
      type: script
      description: scripts/hooks/context-prompt-suggestions.js at the pinned upstream
        revision.
    sources/scripts/hooks/cost-tracker.js.txt:
      type: script
      description: scripts/hooks/cost-tracker.js at the pinned upstream revision.
    sources/scripts/hooks/cursor-session-env.js.txt:
      type: script
      description: scripts/hooks/cursor-session-env.js at the pinned upstream revision.
    sources/scripts/hooks/design-quality-check.js.txt:
      type: script
      description: scripts/hooks/design-quality-check.js at the pinned upstream revision.
    sources/scripts/hooks/desktop-notify.js.txt:
      type: script
      description: scripts/hooks/desktop-notify.js at the pinned upstream revision.
    sources/scripts/hooks/doc-file-warning.js.txt:
      type: script
      description: scripts/hooks/doc-file-warning.js at the pinned upstream revision.
    sources/scripts/hooks/ecc-context-monitor.js.txt:
      type: script
      description: scripts/hooks/ecc-context-monitor.js at the pinned upstream revision.
    sources/scripts/hooks/ecc-metrics-bridge.js.txt:
      type: script
      description: scripts/hooks/ecc-metrics-bridge.js at the pinned upstream revision.
    sources/scripts/hooks/ecc-statusline.js.txt:
      type: script
      description: scripts/hooks/ecc-statusline.js at the pinned upstream revision.
    sources/scripts/hooks/evaluate-session.js.txt:
      type: script
      description: scripts/hooks/evaluate-session.js at the pinned upstream revision.
    sources/scripts/hooks/governance-capture.js.txt:
      type: script
      description: scripts/hooks/governance-capture.js at the pinned upstream revision.
    sources/scripts/hooks/hook-input-limits.js.txt:
      type: script
      description: scripts/hooks/hook-input-limits.js at the pinned upstream revision.
    sources/scripts/hooks/hook-input.js.txt:
      type: script
      description: scripts/hooks/hook-input.js at the pinned upstream revision.
    sources/scripts/hooks/hook-watchdog.js.txt:
      type: script
      description: scripts/hooks/hook-watchdog.js at the pinned upstream revision.
    sources/scripts/hooks/hookify-frontmatter.js.txt:
      type: script
      description: scripts/hooks/hookify-frontmatter.js at the pinned upstream revision.
    sources/scripts/hooks/hookify-runtime.js.txt:
      type: script
      description: scripts/hooks/hookify-runtime.js at the pinned upstream revision.
    sources/scripts/hooks/insaits-security-monitor.py.txt:
      type: script
      description: scripts/hooks/insaits-security-monitor.py at the pinned upstream
        revision.
    sources/scripts/hooks/insaits-security-wrapper.js.txt:
      type: script
      description: scripts/hooks/insaits-security-wrapper.js at the pinned upstream
        revision.
    sources/scripts/hooks/lib/shell-scan.js.txt:
      type: script
      description: scripts/hooks/lib/shell-scan.js at the pinned upstream revision.
    sources/scripts/hooks/lifecycle-hook-bootstrap.js.txt:
      type: script
      description: scripts/hooks/lifecycle-hook-bootstrap.js at the pinned upstream
        revision.
    sources/scripts/hooks/mcp-health-check.js.txt:
      type: script
      description: scripts/hooks/mcp-health-check.js at the pinned upstream revision.
    sources/scripts/hooks/observe-runner.js.txt:
      type: script
      description: scripts/hooks/observe-runner.js at the pinned upstream revision.
    sources/scripts/hooks/plan-canvas-pending.js.txt:
      type: script
      description: scripts/hooks/plan-canvas-pending.js at the pinned upstream revision.
    sources/scripts/hooks/plan-canvas-sessions.js.txt:
      type: script
      description: scripts/hooks/plan-canvas-sessions.js at the pinned upstream revision.
    sources/scripts/hooks/plugin-hook-bootstrap.js.txt:
      type: script
      description: scripts/hooks/plugin-hook-bootstrap.js at the pinned upstream revision.
    sources/scripts/hooks/post-bash-build-complete.js.txt:
      type: script
      description: scripts/hooks/post-bash-build-complete.js at the pinned upstream
        revision.
    sources/scripts/hooks/post-bash-command-log.js.txt:
      type: script
      description: scripts/hooks/post-bash-command-log.js at the pinned upstream revision.
    sources/scripts/hooks/post-bash-dispatcher.js.txt:
      type: script
      description: scripts/hooks/post-bash-dispatcher.js at the pinned upstream revision.
    sources/scripts/hooks/post-bash-pr-created.js.txt:
      type: script
      description: scripts/hooks/post-bash-pr-created.js at the pinned upstream revision.
    sources/scripts/hooks/post-edit-accumulator.js.txt:
      type: script
      description: scripts/hooks/post-edit-accumulator.js at the pinned upstream revision.
    sources/scripts/hooks/post-edit-console-warn.js.txt:
      type: script
      description: scripts/hooks/post-edit-console-warn.js at the pinned upstream revision.
    sources/scripts/hooks/post-edit-format.js.txt:
      type: script
      description: scripts/hooks/post-edit-format.js at the pinned upstream revision.
    sources/scripts/hooks/post-edit-typecheck.js.txt:
      type: script
      description: scripts/hooks/post-edit-typecheck.js at the pinned upstream revision.
    sources/scripts/hooks/posttooluse-dispatcher.js.txt:
      type: script
      description: scripts/hooks/posttooluse-dispatcher.js at the pinned upstream revision.
    sources/scripts/hooks/pre-bash-commit-quality.js.txt:
      type: script
      description: scripts/hooks/pre-bash-commit-quality.js at the pinned upstream revision.
    sources/scripts/hooks/pre-bash-dev-server-block.js.txt:
      type: script
      description: scripts/hooks/pre-bash-dev-server-block.js at the pinned upstream
        revision.
    sources/scripts/hooks/pre-bash-dispatcher.js.txt:
      type: script
      description: scripts/hooks/pre-bash-dispatcher.js at the pinned upstream revision.
    sources/scripts/hooks/pre-bash-git-push-reminder.js.txt:
      type: script
      description: scripts/hooks/pre-bash-git-push-reminder.js at the pinned upstream
        revision.
    sources/scripts/hooks/pre-bash-tmux-reminder.js.txt:
      type: script
      description: scripts/hooks/pre-bash-tmux-reminder.js at the pinned upstream revision.
    sources/scripts/hooks/pre-compact.js.txt:
      type: script
      description: scripts/hooks/pre-compact.js at the pinned upstream revision.
    sources/scripts/hooks/pre-write-doc-warn.js.txt:
      type: script
      description: scripts/hooks/pre-write-doc-warn.js at the pinned upstream revision.
    sources/scripts/hooks/pretooluse-visible-output.js.txt:
      type: script
      description: scripts/hooks/pretooluse-visible-output.js at the pinned upstream
        revision.
    sources/scripts/hooks/quality-gate.js.txt:
      type: script
      description: scripts/hooks/quality-gate.js at the pinned upstream revision.
    sources/scripts/hooks/run-with-flags-shell.sh.txt:
      type: script
      description: scripts/hooks/run-with-flags-shell.sh at the pinned upstream revision.
    sources/scripts/hooks/run-with-flags.js.txt:
      type: script
      description: scripts/hooks/run-with-flags.js at the pinned upstream revision.
    sources/scripts/hooks/session-activity-tracker.js.txt:
      type: script
      description: scripts/hooks/session-activity-tracker.js at the pinned upstream
        revision.
    sources/scripts/hooks/session-end-marker.js.txt:
      type: script
      description: scripts/hooks/session-end-marker.js at the pinned upstream revision.
    sources/scripts/hooks/session-end.js.txt:
      type: script
      description: scripts/hooks/session-end.js at the pinned upstream revision.
    sources/scripts/hooks/session-start-bootstrap.js.txt:
      type: script
      description: scripts/hooks/session-start-bootstrap.js at the pinned upstream revision.
    sources/scripts/hooks/session-start.js.txt:
      type: script
      description: scripts/hooks/session-start.js at the pinned upstream revision.
    sources/scripts/hooks/skill-run-tracker.js.txt:
      type: script
      description: scripts/hooks/skill-run-tracker.js at the pinned upstream revision.
    sources/scripts/hooks/stop-format-typecheck.js.txt:
      type: script
      description: scripts/hooks/stop-format-typecheck.js at the pinned upstream revision.
    sources/scripts/hooks/suggest-compact.js.txt:
      type: script
      description: scripts/hooks/suggest-compact.js at the pinned upstream revision.
    sources/scripts/install-apply.js.txt:
      type: script
      description: scripts/install-apply.js at the pinned upstream revision.
    sources/scripts/install-guided.js.txt:
      type: script
      description: scripts/install-guided.js at the pinned upstream revision.
    sources/scripts/install-plan.js.txt:
      type: script
      description: scripts/install-plan.js at the pinned upstream revision.
    sources/scripts/ito.js.txt:
      type: script
      description: scripts/ito.js at the pinned upstream revision.
    sources/scripts/lib/agent-compress.js.txt:
      type: script
      description: scripts/lib/agent-compress.js at the pinned upstream revision.
    sources/scripts/lib/agent-data-home.js.txt:
      type: script
      description: scripts/lib/agent-data-home.js at the pinned upstream revision.
    sources/scripts/lib/agent-emit-pi.js.txt:
      type: script
      description: scripts/lib/agent-emit-pi.js at the pinned upstream revision.
    sources/scripts/lib/agent-ir.js.txt:
      type: script
      description: scripts/lib/agent-ir.js at the pinned upstream revision.
    sources/scripts/lib/agent-proximity/distance.js.txt:
      type: script
      description: scripts/lib/agent-proximity/distance.js at the pinned upstream revision.
    sources/scripts/lib/agent-proximity/graph.js.txt:
      type: script
      description: scripts/lib/agent-proximity/graph.js at the pinned upstream revision.
    sources/scripts/lib/agent-proximity/index.js.txt:
      type: script
      description: scripts/lib/agent-proximity/index.js at the pinned upstream revision.
    sources/scripts/lib/agent-proximity/projection.js.txt:
      type: script
      description: scripts/lib/agent-proximity/projection.js at the pinned upstream
        revision.
    sources/scripts/lib/agent-proximity/shadow-trail.js.txt:
      type: script
      description: scripts/lib/agent-proximity/shadow-trail.js at the pinned upstream
        revision.
    sources/scripts/lib/agent-tool-map.js.txt:
      type: script
      description: scripts/lib/agent-tool-map.js at the pinned upstream revision.
    sources/scripts/lib/agent-tools.js.txt:
      type: script
      description: scripts/lib/agent-tools.js at the pinned upstream revision.
    sources/scripts/lib/antigravity-cli-bootstrap.js.txt:
      type: script
      description: scripts/lib/antigravity-cli-bootstrap.js at the pinned upstream revision.
    sources/scripts/lib/antigravity-hooks.js.txt:
      type: script
      description: scripts/lib/antigravity-hooks.js at the pinned upstream revision.
    sources/scripts/lib/antigravity-mcp.js.txt:
      type: script
      description: scripts/lib/antigravity-mcp.js at the pinned upstream revision.
    sources/scripts/lib/antigravity-plugin.js.txt:
      type: script
      description: scripts/lib/antigravity-plugin.js at the pinned upstream revision.
    sources/scripts/lib/astra-review/codex.js.txt:
      type: script
      description: scripts/lib/astra-review/codex.js at the pinned upstream revision.
    sources/scripts/lib/astra-review/fix.js.txt:
      type: script
      description: scripts/lib/astra-review/fix.js at the pinned upstream revision.
    sources/scripts/lib/astra-review/prompt.js.txt:
      type: script
      description: scripts/lib/astra-review/prompt.js at the pinned upstream revision.
    sources/scripts/lib/astra-review/scope.js.txt:
      type: script
      description: scripts/lib/astra-review/scope.js at the pinned upstream revision.
    sources/scripts/lib/atomic-write.js.txt:
      type: script
      description: scripts/lib/atomic-write.js at the pinned upstream revision.
    sources/scripts/lib/claude-commit-attribution.js.txt:
      type: script
      description: scripts/lib/claude-commit-attribution.js at the pinned upstream revision.
    sources/scripts/lib/claude-dry-run-sandbox.js.txt:
      type: script
      description: scripts/lib/claude-dry-run-sandbox.js at the pinned upstream revision.
    sources/scripts/lib/claude-plugin-setup.js.txt:
      type: script
      description: scripts/lib/claude-plugin-setup.js at the pinned upstream revision.
    sources/scripts/lib/claude-scope-migration.js.txt:
      type: script
      description: scripts/lib/claude-scope-migration.js at the pinned upstream revision.
    sources/scripts/lib/codex-legacy-sync.js.txt:
      type: script
      description: scripts/lib/codex-legacy-sync.js at the pinned upstream revision.
    sources/scripts/lib/codex-plugin-setup.js.txt:
      type: script
      description: scripts/lib/codex-plugin-setup.js at the pinned upstream revision.
    sources/scripts/lib/compute-sponsor.js.txt:
      type: script
      description: scripts/lib/compute-sponsor.js at the pinned upstream revision.
    sources/scripts/lib/context-gate-state.js.txt:
      type: script
      description: scripts/lib/context-gate-state.js at the pinned upstream revision.
    sources/scripts/lib/context-neighbors.js.txt:
      type: script
      description: scripts/lib/context-neighbors.js at the pinned upstream revision.
    sources/scripts/lib/context-pack-registry.js.txt:
      type: script
      description: scripts/lib/context-pack-registry.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/action-output.js.txt:
      type: script
      description: scripts/lib/control-pane/action-output.js at the pinned upstream
        revision.
    sources/scripts/lib/control-pane/actions.js.txt:
      type: script
      description: scripts/lib/control-pane/actions.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/control-plane-view-ui.js.txt:
      type: script
      description: scripts/lib/control-pane/control-plane-view-ui.js at the pinned
        upstream revision.
    sources/scripts/lib/control-pane/control-plane-view.js.txt:
      type: script
      description: scripts/lib/control-pane/control-plane-view.js at the pinned
        upstream revision.
    sources/scripts/lib/control-pane/message-sink.js.txt:
      type: script
      description: scripts/lib/control-pane/message-sink.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/proximity-viz.js.txt:
      type: script
      description: scripts/lib/control-pane/proximity-viz.js at the pinned upstream
        revision.
    sources/scripts/lib/control-pane/proximity.js.txt:
      type: script
      description: scripts/lib/control-pane/proximity.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/server.js.txt:
      type: script
      description: scripts/lib/control-pane/server.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/state.js.txt:
      type: script
      description: scripts/lib/control-pane/state.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/ui.js.txt:
      type: script
      description: scripts/lib/control-pane/ui.js at the pinned upstream revision.
    sources/scripts/lib/control-pane/work-item-mutations.js.txt:
      type: script
      description: scripts/lib/control-pane/work-item-mutations.js at the pinned
        upstream revision.
    sources/scripts/lib/control-pane/work-item-runner.js.txt:
      type: script
      description: scripts/lib/control-pane/work-item-runner.js at the pinned upstream
        revision.
    sources/scripts/lib/control-pane/work-item-worker.js.txt:
      type: script
      description: scripts/lib/control-pane/work-item-worker.js at the pinned upstream
        revision.
    sources/scripts/lib/coordination-inventory.js.txt:
      type: script
      description: scripts/lib/coordination-inventory.js at the pinned upstream revision.
    sources/scripts/lib/cursor-agent-names.js.txt:
      type: script
      description: scripts/lib/cursor-agent-names.js at the pinned upstream revision.
    sources/scripts/lib/dev-command.js.txt:
      type: script
      description: scripts/lib/dev-command.js at the pinned upstream revision.
    sources/scripts/lib/ecc_dashboard_runtime.py.txt:
      type: script
      description: scripts/lib/ecc_dashboard_runtime.py at the pinned upstream revision.
    sources/scripts/lib/eval-harness/canonical.js.txt:
      type: script
      description: scripts/lib/eval-harness/canonical.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/capsule.js.txt:
      type: script
      description: scripts/lib/eval-harness/capsule.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/effect-fence.js.txt:
      type: script
      description: scripts/lib/eval-harness/effect-fence.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/envelope.js.txt:
      type: script
      description: scripts/lib/eval-harness/envelope.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/gate-child.js.txt:
      type: script
      description: scripts/lib/eval-harness/gate-child.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/gate.js.txt:
      type: script
      description: scripts/lib/eval-harness/gate.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/index.js.txt:
      type: script
      description: scripts/lib/eval-harness/index.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/receipt.js.txt:
      type: script
      description: scripts/lib/eval-harness/receipt.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/replay.js.txt:
      type: script
      description: scripts/lib/eval-harness/replay.js at the pinned upstream revision.
    sources/scripts/lib/eval-harness/retrospective.js.txt:
      type: script
      description: scripts/lib/eval-harness/retrospective.js at the pinned upstream
        revision.
    sources/scripts/lib/feedback-links.js.txt:
      type: script
      description: scripts/lib/feedback-links.js at the pinned upstream revision.
    sources/scripts/lib/file-tail.js.txt:
      type: script
      description: scripts/lib/file-tail.js at the pinned upstream revision.
    sources/scripts/lib/github-coordination.js.txt:
      type: script
      description: scripts/lib/github-coordination.js at the pinned upstream revision.
    sources/scripts/lib/github-coordination/actions.js.txt:
      type: script
      description: scripts/lib/github-coordination/actions.js at the pinned upstream
        revision.
    sources/scripts/lib/github-coordination/gh-api.js.txt:
      type: script
      description: scripts/lib/github-coordination/gh-api.js at the pinned upstream
        revision.
    sources/scripts/lib/github-coordination/parsing.js.txt:
      type: script
      description: scripts/lib/github-coordination/parsing.js at the pinned upstream
        revision.
    sources/scripts/lib/github-coordination/policy.js.txt:
      type: script
      description: scripts/lib/github-coordination/policy.js at the pinned upstream
        revision.
    sources/scripts/lib/github-coordination/state.js.txt:
      type: script
      description: scripts/lib/github-coordination/state.js at the pinned upstream revision.
    sources/scripts/lib/github-coordination/store.js.txt:
      type: script
      description: scripts/lib/github-coordination/store.js at the pinned upstream revision.
    sources/scripts/lib/github-discussions.js.txt:
      type: script
      description: scripts/lib/github-discussions.js at the pinned upstream revision.
    sources/scripts/lib/github-origin.js.txt:
      type: script
      description: scripts/lib/github-origin.js at the pinned upstream revision.
    sources/scripts/lib/grok-harness-adapter.js.txt:
      type: script
      description: scripts/lib/grok-harness-adapter.js at the pinned upstream revision.
    sources/scripts/lib/grok-source-identity.js.txt:
      type: script
      description: scripts/lib/grok-source-identity.js at the pinned upstream revision.
    sources/scripts/lib/harness-adapter-compliance.js.txt:
      type: script
      description: scripts/lib/harness-adapter-compliance.js at the pinned upstream
        revision.
    sources/scripts/lib/harness-audit-consumer.js.txt:
      type: script
      description: scripts/lib/harness-audit-consumer.js at the pinned upstream revision.
    sources/scripts/lib/harness-capabilities.js.txt:
      type: script
      description: scripts/lib/harness-capabilities.js at the pinned upstream revision.
    sources/scripts/lib/hook-flags.js.txt:
      type: script
      description: scripts/lib/hook-flags.js at the pinned upstream revision.
    sources/scripts/lib/hook-session.js.txt:
      type: script
      description: scripts/lib/hook-session.js at the pinned upstream revision.
    sources/scripts/lib/hooks-config.js.txt:
      type: script
      description: scripts/lib/hooks-config.js at the pinned upstream revision.
    sources/scripts/lib/hooks/recovery-hints.js.txt:
      type: script
      description: scripts/lib/hooks/recovery-hints.js at the pinned upstream revision.
    sources/scripts/lib/inspection.js.txt:
      type: script
      description: scripts/lib/inspection.js at the pinned upstream revision.
    sources/scripts/lib/install-executor.js.txt:
      type: script
      description: scripts/lib/install-executor.js at the pinned upstream revision.
    sources/scripts/lib/install-lifecycle.js.txt:
      type: script
      description: scripts/lib/install-lifecycle.js at the pinned upstream revision.
    sources/scripts/lib/install-manifests.js.txt:
      type: script
      description: scripts/lib/install-manifests.js at the pinned upstream revision.
    sources/scripts/lib/install-state-store-sync.js.txt:
      type: script
      description: scripts/lib/install-state-store-sync.js at the pinned upstream revision.
    sources/scripts/lib/install-state.js.txt:
      type: script
      description: scripts/lib/install-state.js at the pinned upstream revision.
    sources/scripts/lib/install-targets/adal-project.js.txt:
      type: script
      description: scripts/lib/install-targets/adal-project.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/antigravity-home.js.txt:
      type: script
      description: scripts/lib/install-targets/antigravity-home.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/antigravity-project.js.txt:
      type: script
      description: scripts/lib/install-targets/antigravity-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/claude-home.js.txt:
      type: script
      description: scripts/lib/install-targets/claude-home.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/claude-project.js.txt:
      type: script
      description: scripts/lib/install-targets/claude-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/codebuddy-project.js.txt:
      type: script
      description: scripts/lib/install-targets/codebuddy-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/codex-home.js.txt:
      type: script
      description: scripts/lib/install-targets/codex-home.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/copilot-project.js.txt:
      type: script
      description: scripts/lib/install-targets/copilot-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/cursor-project.js.txt:
      type: script
      description: scripts/lib/install-targets/cursor-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/gemini-project.js.txt:
      type: script
      description: scripts/lib/install-targets/gemini-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/grok-home.js.txt:
      type: script
      description: scripts/lib/install-targets/grok-home.js at the pinned upstream revision.
    sources/scripts/lib/install-targets/helpers.js.txt:
      type: script
      description: scripts/lib/install-targets/helpers.js at the pinned upstream revision.
    sources/scripts/lib/install-targets/hermes-home.js.txt:
      type: script
      description: scripts/lib/install-targets/hermes-home.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/joycode-project.js.txt:
      type: script
      description: scripts/lib/install-targets/joycode-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/kimi-project.js.txt:
      type: script
      description: scripts/lib/install-targets/kimi-project.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/mistral-vibe-project.js.txt:
      type: script
      description: scripts/lib/install-targets/mistral-vibe-project.js at the pinned
        upstream revision.
    sources/scripts/lib/install-targets/openclaw-home.js.txt:
      type: script
      description: scripts/lib/install-targets/openclaw-home.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/opencode-home.js.txt:
      type: script
      description: scripts/lib/install-targets/opencode-home.js at the pinned upstream
        revision.
    sources/scripts/lib/install-targets/qwen-home.js.txt:
      type: script
      description: scripts/lib/install-targets/qwen-home.js at the pinned upstream revision.
    sources/scripts/lib/install-targets/registry.js.txt:
      type: script
      description: scripts/lib/install-targets/registry.js at the pinned upstream revision.
    sources/scripts/lib/install-targets/zed-project.js.txt:
      type: script
      description: scripts/lib/install-targets/zed-project.js at the pinned upstream
        revision.
    sources/scripts/lib/install/antigravity-agent.js.txt:
      type: script
      description: scripts/lib/install/antigravity-agent.js at the pinned upstream revision.
    sources/scripts/lib/install/antigravity-legacy-migration.js.txt:
      type: script
      description: scripts/lib/install/antigravity-legacy-migration.js at the pinned
        upstream revision.
    sources/scripts/lib/install/antigravity-rule.js.txt:
      type: script
      description: scripts/lib/install/antigravity-rule.js at the pinned upstream revision.
    sources/scripts/lib/install/apply.js.txt:
      type: script
      description: scripts/lib/install/apply.js at the pinned upstream revision.
    sources/scripts/lib/install/claude-settings-lock.js.txt:
      type: script
      description: scripts/lib/install/claude-settings-lock.js at the pinned upstream
        revision.
    sources/scripts/lib/install/claude-settings.js.txt:
      type: script
      description: scripts/lib/install/claude-settings.js at the pinned upstream revision.
    sources/scripts/lib/install/claude-skill-migration.js.txt:
      type: script
      description: scripts/lib/install/claude-skill-migration.js at the pinned
        upstream revision.
    sources/scripts/lib/install/codex-user-config.js.txt:
      type: script
      description: scripts/lib/install/codex-user-config.js at the pinned upstream revision.
    sources/scripts/lib/install/config.js.txt:
      type: script
      description: scripts/lib/install/config.js at the pinned upstream revision.
    sources/scripts/lib/install/contained-fs.js.txt:
      type: script
      description: scripts/lib/install/contained-fs.js at the pinned upstream revision.
    sources/scripts/lib/install/content-transform.js.txt:
      type: script
      description: scripts/lib/install/content-transform.js at the pinned upstream revision.
    sources/scripts/lib/install/copilot-agent.js.txt:
      type: script
      description: scripts/lib/install/copilot-agent.js at the pinned upstream revision.
    sources/scripts/lib/install/copilot-rule.js.txt:
      type: script
      description: scripts/lib/install/copilot-rule.js at the pinned upstream revision.
    sources/scripts/lib/install/excluded-paths-reconciliation.js.txt:
      type: script
      description: scripts/lib/install/excluded-paths-reconciliation.js at the pinned
        upstream revision.
    sources/scripts/lib/install/guarded-write.js.txt:
      type: script
      description: scripts/lib/install/guarded-write.js at the pinned upstream revision.
    sources/scripts/lib/install/hook-consent.js.txt:
      type: script
      description: scripts/lib/install/hook-consent.js at the pinned upstream revision.
    sources/scripts/lib/install/inventory.js.txt:
      type: script
      description: scripts/lib/install/inventory.js at the pinned upstream revision.
    sources/scripts/lib/install/json-ops.js.txt:
      type: script
      description: scripts/lib/install/json-ops.js at the pinned upstream revision.
    sources/scripts/lib/install/link-rewrite.js.txt:
      type: script
      description: scripts/lib/install/link-rewrite.js at the pinned upstream revision.
    sources/scripts/lib/install/opencode-install-lock.js.txt:
      type: script
      description: scripts/lib/install/opencode-install-lock.js at the pinned upstream
        revision.
    sources/scripts/lib/install/opencode-legacy-migration.js.txt:
      type: script
      description: scripts/lib/install/opencode-legacy-migration.js at the pinned
        upstream revision.
    sources/scripts/lib/install/opencode-script-boundary.js.txt:
      type: script
      description: scripts/lib/install/opencode-script-boundary.js at the pinned
        upstream revision.
    sources/scripts/lib/install/ownership-guard.js.txt:
      type: script
      description: scripts/lib/install/ownership-guard.js at the pinned upstream revision.
    sources/scripts/lib/install/package-source.js.txt:
      type: script
      description: scripts/lib/install/package-source.js at the pinned upstream revision.
    sources/scripts/lib/install/plan.js.txt:
      type: script
      description: scripts/lib/install/plan.js at the pinned upstream revision.
    sources/scripts/lib/install/plugin-namespace.js.txt:
      type: script
      description: scripts/lib/install/plugin-namespace.js at the pinned upstream revision.
    sources/scripts/lib/install/request.js.txt:
      type: script
      description: scripts/lib/install/request.js at the pinned upstream revision.
    sources/scripts/lib/install/runtime.js.txt:
      type: script
      description: scripts/lib/install/runtime.js at the pinned upstream revision.
    sources/scripts/lib/install/stale-operations-reconciliation.js.txt:
      type: script
      description: scripts/lib/install/stale-operations-reconciliation.js at the
        pinned upstream revision.
    sources/scripts/lib/invocation-environment.js.txt:
      type: script
      description: scripts/lib/invocation-environment.js at the pinned upstream revision.
    sources/scripts/lib/ito-environment.js.txt:
      type: script
      description: scripts/lib/ito-environment.js at the pinned upstream revision.
    sources/scripts/lib/llm-summary.js.txt:
      type: script
      description: scripts/lib/llm-summary.js at the pinned upstream revision.
    sources/scripts/lib/loopback-guard.js.txt:
      type: script
      description: scripts/lib/loopback-guard.js at the pinned upstream revision.
    sources/scripts/lib/mcp-config.js.txt:
      type: script
      description: scripts/lib/mcp-config.js at the pinned upstream revision.
    sources/scripts/lib/mcp-inventory/canonical-mcp.js.txt:
      type: script
      description: scripts/lib/mcp-inventory/canonical-mcp.js at the pinned upstream
        revision.
    sources/scripts/lib/mcp-inventory/collect.js.txt:
      type: script
      description: scripts/lib/mcp-inventory/collect.js at the pinned upstream revision.
    sources/scripts/lib/mcp-inventory/readers/claude-code.js.txt:
      type: script
      description: scripts/lib/mcp-inventory/readers/claude-code.js at the pinned
        upstream revision.
    sources/scripts/lib/mcp-inventory/readers/codex.js.txt:
      type: script
      description: scripts/lib/mcp-inventory/readers/codex.js at the pinned upstream
        revision.
    sources/scripts/lib/mcp-inventory/readers/opencode.js.txt:
      type: script
      description: scripts/lib/mcp-inventory/readers/opencode.js at the pinned
        upstream revision.
    sources/scripts/lib/missing-dependency.js.txt:
      type: script
      description: scripts/lib/missing-dependency.js at the pinned upstream revision.
    sources/scripts/lib/multi-harness-setup.js.txt:
      type: script
      description: scripts/lib/multi-harness-setup.js at the pinned upstream revision.
    sources/scripts/lib/nasiko-release.js.txt:
      type: script
      description: scripts/lib/nasiko-release.js at the pinned upstream revision.
    sources/scripts/lib/opencode-paths.js.txt:
      type: script
      description: scripts/lib/opencode-paths.js at the pinned upstream revision.
    sources/scripts/lib/orchestration-session.js.txt:
      type: script
      description: scripts/lib/orchestration-session.js at the pinned upstream revision.
    sources/scripts/lib/package-manager.d.ts.txt:
      type: script
      description: scripts/lib/package-manager.d.ts at the pinned upstream revision.
    sources/scripts/lib/package-manager.js.txt:
      type: script
      description: scripts/lib/package-manager.js at the pinned upstream revision.
    sources/scripts/lib/path-safety.js.txt:
      type: script
      description: scripts/lib/path-safety.js at the pinned upstream revision.
    sources/scripts/lib/plan-canvas/agent-identity.js.txt:
      type: script
      description: scripts/lib/plan-canvas/agent-identity.js at the pinned upstream
        revision.
    sources/scripts/lib/plan-canvas/markdown.js.txt:
      type: script
      description: scripts/lib/plan-canvas/markdown.js at the pinned upstream revision.
    sources/scripts/lib/plan-canvas/sdk.js.txt:
      type: script
      description: scripts/lib/plan-canvas/sdk.js at the pinned upstream revision.
    sources/scripts/lib/plan-canvas/server.js.txt:
      type: script
      description: scripts/lib/plan-canvas/server.js at the pinned upstream revision.
    sources/scripts/lib/plan-canvas/sessions.js.txt:
      type: script
      description: scripts/lib/plan-canvas/sessions.js at the pinned upstream revision.
    sources/scripts/lib/plan-canvas/ui.js.txt:
      type: script
      description: scripts/lib/plan-canvas/ui.js at the pinned upstream revision.
    sources/scripts/lib/platform-launch.js.txt:
      type: script
      description: scripts/lib/platform-launch.js at the pinned upstream revision.
    sources/scripts/lib/powershell-destructive-command.js.txt:
      type: script
      description: scripts/lib/powershell-destructive-command.js at the pinned
        upstream revision.
    sources/scripts/lib/project-detect.js.txt:
      type: script
      description: scripts/lib/project-detect.js at the pinned upstream revision.
    sources/scripts/lib/resolve-ecc-root.js.txt:
      type: script
      description: scripts/lib/resolve-ecc-root.js at the pinned upstream revision.
    sources/scripts/lib/resolve-formatter.js.txt:
      type: script
      description: scripts/lib/resolve-formatter.js at the pinned upstream revision.
    sources/scripts/lib/session-adapters/canonical-session.js.txt:
      type: script
      description: scripts/lib/session-adapters/canonical-session.js at the pinned
        upstream revision.
    sources/scripts/lib/session-adapters/claude-history.js.txt:
      type: script
      description: scripts/lib/session-adapters/claude-history.js at the pinned
        upstream revision.
    sources/scripts/lib/session-adapters/codex-worktree.js.txt:
      type: script
      description: scripts/lib/session-adapters/codex-worktree.js at the pinned
        upstream revision.
    sources/scripts/lib/session-adapters/dmux-tmux.js.txt:
      type: script
      description: scripts/lib/session-adapters/dmux-tmux.js at the pinned upstream
        revision.
    sources/scripts/lib/session-adapters/opencode.js.txt:
      type: script
      description: scripts/lib/session-adapters/opencode.js at the pinned upstream revision.
    sources/scripts/lib/session-adapters/registry.js.txt:
      type: script
      description: scripts/lib/session-adapters/registry.js at the pinned upstream revision.
    sources/scripts/lib/session-aliases.d.ts.txt:
      type: script
      description: scripts/lib/session-aliases.d.ts at the pinned upstream revision.
    sources/scripts/lib/session-aliases.js.txt:
      type: script
      description: scripts/lib/session-aliases.js at the pinned upstream revision.
    sources/scripts/lib/session-bridge.js.txt:
      type: script
      description: scripts/lib/session-bridge.js at the pinned upstream revision.
    sources/scripts/lib/session-cost-snapshot.js.txt:
      type: script
      description: scripts/lib/session-cost-snapshot.js at the pinned upstream revision.
    sources/scripts/lib/session-manager.d.ts.txt:
      type: script
      description: scripts/lib/session-manager.d.ts at the pinned upstream revision.
    sources/scripts/lib/session-manager.js.txt:
      type: script
      description: scripts/lib/session-manager.js at the pinned upstream revision.
    sources/scripts/lib/shell-split.js.txt:
      type: script
      description: scripts/lib/shell-split.js at the pinned upstream revision.
    sources/scripts/lib/shell-substitution.js.txt:
      type: script
      description: scripts/lib/shell-substitution.js at the pinned upstream revision.
    sources/scripts/lib/skill-evolution/dashboard.js.txt:
      type: script
      description: scripts/lib/skill-evolution/dashboard.js at the pinned upstream revision.
    sources/scripts/lib/skill-evolution/health.js.txt:
      type: script
      description: scripts/lib/skill-evolution/health.js at the pinned upstream revision.
    sources/scripts/lib/skill-evolution/index.js.txt:
      type: script
      description: scripts/lib/skill-evolution/index.js at the pinned upstream revision.
    sources/scripts/lib/skill-evolution/provenance.js.txt:
      type: script
      description: scripts/lib/skill-evolution/provenance.js at the pinned upstream
        revision.
    sources/scripts/lib/skill-evolution/tracker.js.txt:
      type: script
      description: scripts/lib/skill-evolution/tracker.js at the pinned upstream revision.
    sources/scripts/lib/skill-evolution/versioning.js.txt:
      type: script
      description: scripts/lib/skill-evolution/versioning.js at the pinned upstream
        revision.
    sources/scripts/lib/skill-improvement/amendify.js.txt:
      type: script
      description: scripts/lib/skill-improvement/amendify.js at the pinned upstream
        revision.
    sources/scripts/lib/skill-improvement/evaluate.js.txt:
      type: script
      description: scripts/lib/skill-improvement/evaluate.js at the pinned upstream
        revision.
    sources/scripts/lib/skill-improvement/health.js.txt:
      type: script
      description: scripts/lib/skill-improvement/health.js at the pinned upstream revision.
    sources/scripts/lib/skill-improvement/observations.js.txt:
      type: script
      description: scripts/lib/skill-improvement/observations.js at the pinned
        upstream revision.
    sources/scripts/lib/state-store/file-lock.js.txt:
      type: script
      description: scripts/lib/state-store/file-lock.js at the pinned upstream revision.
    sources/scripts/lib/state-store/index.js.txt:
      type: script
      description: scripts/lib/state-store/index.js at the pinned upstream revision.
    sources/scripts/lib/state-store/install-state-projection.js.txt:
      type: script
      description: scripts/lib/state-store/install-state-projection.js at the pinned
        upstream revision.
    sources/scripts/lib/state-store/migrations.js.txt:
      type: script
      description: scripts/lib/state-store/migrations.js at the pinned upstream revision.
    sources/scripts/lib/state-store/queries.js.txt:
      type: script
      description: scripts/lib/state-store/queries.js at the pinned upstream revision.
    sources/scripts/lib/state-store/schema.js.txt:
      type: script
      description: scripts/lib/state-store/schema.js at the pinned upstream revision.
    sources/scripts/lib/statusline-render.js.txt:
      type: script
      description: scripts/lib/statusline-render.js at the pinned upstream revision.
    sources/scripts/lib/terminal-spinner.js.txt:
      type: script
      description: scripts/lib/terminal-spinner.js at the pinned upstream revision.
    sources/scripts/lib/terminal-welcome.js.txt:
      type: script
      description: scripts/lib/terminal-welcome.js at the pinned upstream revision.
    sources/scripts/lib/tmux-worktree-orchestrator.js.txt:
      type: script
      description: scripts/lib/tmux-worktree-orchestrator.js at the pinned upstream
        revision.
    sources/scripts/lib/ui-canvas/delivery.js.txt:
      type: script
      description: scripts/lib/ui-canvas/delivery.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/editor-gestures.js.txt:
      type: script
      description: scripts/lib/ui-canvas/editor-gestures.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/editor.js.txt:
      type: script
      description: scripts/lib/ui-canvas/editor.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/feedback.js.txt:
      type: script
      description: scripts/lib/ui-canvas/feedback.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/fields.js.txt:
      type: script
      description: scripts/lib/ui-canvas/fields.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/inspector.js.txt:
      type: script
      description: scripts/lib/ui-canvas/inspector.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/server-routes.js.txt:
      type: script
      description: scripts/lib/ui-canvas/server-routes.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/ui-css.js.txt:
      type: script
      description: scripts/lib/ui-canvas/ui-css.js at the pinned upstream revision.
    sources/scripts/lib/ui-canvas/ui.js.txt:
      type: script
      description: scripts/lib/ui-canvas/ui.js at the pinned upstream revision.
    sources/scripts/lib/utils.d.ts.txt:
      type: script
      description: scripts/lib/utils.d.ts at the pinned upstream revision.
    sources/scripts/lib/utils.js.txt:
      type: script
      description: scripts/lib/utils.js at the pinned upstream revision.
    sources/scripts/lib/windows-bash.js.txt:
      type: script
      description: scripts/lib/windows-bash.js at the pinned upstream revision.
    sources/scripts/lib/work-item-verification.js.txt:
      type: script
      description: scripts/lib/work-item-verification.js at the pinned upstream revision.
    sources/scripts/lib/worktree-lifecycle/git.js.txt:
      type: script
      description: scripts/lib/worktree-lifecycle/git.js at the pinned upstream revision.
    sources/scripts/lib/worktree-lifecycle/lifecycle.js.txt:
      type: script
      description: scripts/lib/worktree-lifecycle/lifecycle.js at the pinned upstream
        revision.
    sources/scripts/list-installed.js.txt:
      type: script
      description: scripts/list-installed.js at the pinned upstream revision.
    sources/scripts/loop-status.js.txt:
      type: script
      description: scripts/loop-status.js at the pinned upstream revision.
    sources/scripts/mcp-inventory.js.txt:
      type: script
      description: scripts/mcp-inventory.js at the pinned upstream revision.
    sources/scripts/nasiko.js.txt:
      type: script
      description: scripts/nasiko.js at the pinned upstream revision.
    sources/scripts/observability-readiness.js.txt:
      type: script
      description: scripts/observability-readiness.js at the pinned upstream revision.
    sources/scripts/operator-readiness-dashboard.js.txt:
      type: script
      description: scripts/operator-readiness-dashboard.js at the pinned upstream revision.
    sources/scripts/orchestrate-codex-worker.sh.txt:
      type: script
      description: scripts/orchestrate-codex-worker.sh at the pinned upstream revision.
    sources/scripts/orchestrate-worktrees.js.txt:
      type: script
      description: scripts/orchestrate-worktrees.js at the pinned upstream revision.
    sources/scripts/orchestration-status.js.txt:
      type: script
      description: scripts/orchestration-status.js at the pinned upstream revision.
    sources/scripts/plan-canvas.js.txt:
      type: script
      description: scripts/plan-canvas.js at the pinned upstream revision.
    sources/scripts/platform-audit.js.txt:
      type: script
      description: scripts/platform-audit.js at the pinned upstream revision.
    sources/scripts/preview-pack-smoke.js.txt:
      type: script
      description: scripts/preview-pack-smoke.js at the pinned upstream revision.
    sources/scripts/profile.js.txt:
      type: script
      description: scripts/profile.js at the pinned upstream revision.
    sources/scripts/proximity-tick.js.txt:
      type: script
      description: scripts/proximity-tick.js at the pinned upstream revision.
    sources/scripts/qwen-adapt-agents.js.txt:
      type: script
      description: scripts/qwen-adapt-agents.js at the pinned upstream revision.
    sources/scripts/release-approval-gate.js.txt:
      type: script
      description: scripts/release-approval-gate.js at the pinned upstream revision.
    sources/scripts/release-video-suite.js.txt:
      type: script
      description: scripts/release-video-suite.js at the pinned upstream revision.
    sources/scripts/release.sh.txt:
      type: script
      description: scripts/release.sh at the pinned upstream revision.
    sources/scripts/repair.js.txt:
      type: script
      description: scripts/repair.js at the pinned upstream revision.
    sources/scripts/session-inspect.js.txt:
      type: script
      description: scripts/session-inspect.js at the pinned upstream revision.
    sources/scripts/sessions-cli.js.txt:
      type: script
      description: scripts/sessions-cli.js at the pinned upstream revision.
    sources/scripts/setup-package-manager.js.txt:
      type: script
      description: scripts/setup-package-manager.js at the pinned upstream revision.
    sources/scripts/setup.js.txt:
      type: script
      description: scripts/setup.js at the pinned upstream revision.
    sources/scripts/skill-create-output.js.txt:
      type: script
      description: scripts/skill-create-output.js at the pinned upstream revision.
    sources/scripts/skills-health.js.txt:
      type: script
      description: scripts/skills-health.js at the pinned upstream revision.
    sources/scripts/status.js.txt:
      type: script
      description: scripts/status.js at the pinned upstream revision.
    sources/scripts/sync-ecc-to-codex.sh.txt:
      type: script
      description: scripts/sync-ecc-to-codex.sh at the pinned upstream revision.
    sources/scripts/ui-canvas.js.txt:
      type: script
      description: scripts/ui-canvas.js at the pinned upstream revision.
    sources/scripts/uninstall.js.txt:
      type: script
      description: scripts/uninstall.js at the pinned upstream revision.
    sources/scripts/welcome.js.txt:
      type: script
      description: scripts/welcome.js at the pinned upstream revision.
    sources/scripts/work-items.js.txt:
      type: script
      description: scripts/work-items.js at the pinned upstream revision.
    sources/scripts/worktree-lifecycle.js.txt:
      type: script
      description: scripts/worktree-lifecycle.js at the pinned upstream revision.
    sources/src/llm/__init__.py.txt:
      type: script
      description: src/llm/__init__.py at the pinned upstream revision.
    sources/src/llm/__main__.py.txt:
      type: script
      description: src/llm/__main__.py at the pinned upstream revision.
    sources/src/llm/cli/__init__.py.txt:
      type: script
      description: src/llm/cli/__init__.py at the pinned upstream revision.
    sources/src/llm/cli/selector.py.txt:
      type: script
      description: src/llm/cli/selector.py at the pinned upstream revision.
    sources/src/llm/core/__init__.py.txt:
      type: script
      description: src/llm/core/__init__.py at the pinned upstream revision.
    sources/src/llm/core/interface.py.txt:
      type: script
      description: src/llm/core/interface.py at the pinned upstream revision.
    sources/src/llm/core/types.py.txt:
      type: script
      description: src/llm/core/types.py at the pinned upstream revision.
    sources/src/llm/prompt/__init__.py.txt:
      type: script
      description: src/llm/prompt/__init__.py at the pinned upstream revision.
    sources/src/llm/prompt/builder.py.txt:
      type: script
      description: src/llm/prompt/builder.py at the pinned upstream revision.
    sources/src/llm/prompt/templates/__init__.py.txt:
      type: template
      description: src/llm/prompt/templates/__init__.py at the pinned upstream revision.
    sources/src/llm/providers/__init__.py.txt:
      type: script
      description: src/llm/providers/__init__.py at the pinned upstream revision.
    sources/src/llm/providers/astraflow.py.txt:
      type: script
      description: src/llm/providers/astraflow.py at the pinned upstream revision.
    sources/src/llm/providers/atlas.py.txt:
      type: script
      description: src/llm/providers/atlas.py at the pinned upstream revision.
    sources/src/llm/providers/claude.py.txt:
      type: script
      description: src/llm/providers/claude.py at the pinned upstream revision.
    sources/src/llm/providers/constants.py.txt:
      type: script
      description: src/llm/providers/constants.py at the pinned upstream revision.
    sources/src/llm/providers/minimax.py.txt:
      type: script
      description: src/llm/providers/minimax.py at the pinned upstream revision.
    sources/src/llm/providers/model_config.py.txt:
      type: script
      description: src/llm/providers/model_config.py at the pinned upstream revision.
    sources/src/llm/providers/ollama.py.txt:
      type: script
      description: src/llm/providers/ollama.py at the pinned upstream revision.
    sources/src/llm/providers/openai.py.txt:
      type: script
      description: src/llm/providers/openai.py at the pinned upstream revision.
    sources/src/llm/providers/openai_compat.py.txt:
      type: script
      description: src/llm/providers/openai_compat.py at the pinned upstream revision.
    sources/src/llm/providers/reasoning.py.txt:
      type: script
      description: src/llm/providers/reasoning.py at the pinned upstream revision.
    sources/src/llm/providers/resolver.py.txt:
      type: script
      description: src/llm/providers/resolver.py at the pinned upstream revision.
    sources/src/llm/tools/__init__.py.txt:
      type: script
      description: src/llm/tools/__init__.py at the pinned upstream revision.
    sources/src/llm/tools/executor.py.txt:
      type: script
      description: src/llm/tools/executor.py at the pinned upstream revision.
    sources/tests/__init__.py.txt:
      type: example
      description: tests/__init__.py at the pinned upstream revision.
    sources/tests/ci/agent-instruction-safety.test.js.txt:
      type: example
      description: tests/ci/agent-instruction-safety.test.js at the pinned upstream
        revision.
    sources/tests/ci/agent-payment-x402-doc.test.js.txt:
      type: example
      description: tests/ci/agent-payment-x402-doc.test.js at the pinned upstream revision.
    sources/tests/ci/agent-payment-x402-seller-guard.test.js.txt:
      type: example
      description: tests/ci/agent-payment-x402-seller-guard.test.js at the pinned
        upstream revision.
    sources/tests/ci/agent-security-hardening-skill.test.js.txt:
      type: example
      description: tests/ci/agent-security-hardening-skill.test.js at the pinned
        upstream revision.
    sources/tests/ci/agent-yaml-surface.test.js.txt:
      type: example
      description: tests/ci/agent-yaml-surface.test.js at the pinned upstream revision.
    sources/tests/ci/audit-closed-references.test.js.txt:
      type: example
      description: tests/ci/audit-closed-references.test.js at the pinned upstream revision.
    sources/tests/ci/bengali-language-surface.test.js.txt:
      type: example
      description: tests/ci/bengali-language-surface.test.js at the pinned upstream
        revision.
    sources/tests/ci/catalog.test.js.txt:
      type: example
      description: tests/ci/catalog.test.js at the pinned upstream revision.
    sources/tests/ci/check-spec-freshness.test.js.txt:
      type: example
      description: tests/ci/check-spec-freshness.test.js at the pinned upstream revision.
    sources/tests/ci/code-reviewer-false-positive-guard.test.js.txt:
      type: example
      description: tests/ci/code-reviewer-false-positive-guard.test.js at the pinned
        upstream revision.
    sources/tests/ci/codex-skill-surface.test.js.txt:
      type: example
      description: tests/ci/codex-skill-surface.test.js at the pinned upstream revision.
    sources/tests/ci/command-registry.test.js.txt:
      type: example
      description: tests/ci/command-registry.test.js at the pinned upstream revision.
    sources/tests/ci/copilot-packed-install.js.txt:
      type: example
      description: tests/ci/copilot-packed-install.js at the pinned upstream revision.
    sources/tests/ci/dependabot-config.test.js.txt:
      type: example
      description: tests/ci/dependabot-config.test.js at the pinned upstream revision.
    sources/tests/ci/dynamic-workflow-team-surface.test.js.txt:
      type: example
      description: tests/ci/dynamic-workflow-team-surface.test.js at the pinned
        upstream revision.
    sources/tests/ci/fusion-bundle.test.js.txt:
      type: example
      description: tests/ci/fusion-bundle.test.js at the pinned upstream revision.
    sources/tests/ci/gan-evaluator-tools.test.js.txt:
      type: example
      description: tests/ci/gan-evaluator-tools.test.js at the pinned upstream revision.
    sources/tests/ci/glob-coverage-discovery.test.js.txt:
      type: example
      description: tests/ci/glob-coverage-discovery.test.js at the pinned upstream revision.
    sources/tests/ci/grok-native-lifecycle.js.txt:
      type: example
      description: tests/ci/grok-native-lifecycle.js at the pinned upstream revision.
    sources/tests/ci/grok-pin.test.js.txt:
      type: example
      description: tests/ci/grok-pin.test.js at the pinned upstream revision.
    sources/tests/ci/helpers/grok-native-git-fixture.js.txt:
      type: example
      description: tests/ci/helpers/grok-native-git-fixture.js at the pinned upstream
        revision.
    sources/tests/ci/issue-submission-guard-workflow.test.js.txt:
      type: example
      description: tests/ci/issue-submission-guard-workflow.test.js at the pinned
        upstream revision.
    sources/tests/ci/issue-submission-guard.test.js.txt:
      type: example
      description: tests/ci/issue-submission-guard.test.js at the pinned upstream revision.
    sources/tests/ci/ito-baskets-skill.test.js.txt:
      type: example
      description: tests/ci/ito-baskets-skill.test.js at the pinned upstream revision.
    sources/tests/ci/ito-compute-skill.test.js.txt:
      type: example
      description: tests/ci/ito-compute-skill.test.js at the pinned upstream revision.
    sources/tests/ci/ito-inference-skill.test.js.txt:
      type: example
      description: tests/ci/ito-inference-skill.test.js at the pinned upstream revision.
    sources/tests/ci/ito-training-skill.test.js.txt:
      type: example
      description: tests/ci/ito-training-skill.test.js at the pinned upstream revision.
    sources/tests/ci/locale-agent-frontmatter.test.js.txt:
      type: example
      description: tests/ci/locale-agent-frontmatter.test.js at the pinned upstream
        revision.
    sources/tests/ci/mle-workflow-coverage.test.js.txt:
      type: example
      description: tests/ci/mle-workflow-coverage.test.js at the pinned upstream revision.
    sources/tests/ci/nasiko-control-plane.test.js.txt:
      type: example
      description: tests/ci/nasiko-control-plane.test.js at the pinned upstream revision.
    sources/tests/ci/no-personal-paths.test.js.txt:
      type: example
      description: tests/ci/no-personal-paths.test.js at the pinned upstream revision.
    sources/tests/ci/npmscan-workflow.test.js.txt:
      type: example
      description: tests/ci/npmscan-workflow.test.js at the pinned upstream revision.
    sources/tests/ci/packed-artifact-lifecycle.js.txt:
      type: example
      description: tests/ci/packed-artifact-lifecycle.js at the pinned upstream revision.
    sources/tests/ci/packed-artifact-lifecycle.test.js.txt:
      type: example
      description: tests/ci/packed-artifact-lifecycle.test.js at the pinned upstream
        revision.
    sources/tests/ci/pr-burst-guard-workflow.test.js.txt:
      type: example
      description: tests/ci/pr-burst-guard-workflow.test.js at the pinned upstream revision.
    sources/tests/ci/pr-burst-guard.test.js.txt:
      type: example
      description: tests/ci/pr-burst-guard.test.js at the pinned upstream revision.
    sources/tests/ci/release-announce-workflow.test.js.txt:
      type: example
      description: tests/ci/release-announce-workflow.test.js at the pinned upstream
        revision.
    sources/tests/ci/release-packed-artifact-workflow.test.js.txt:
      type: example
      description: tests/ci/release-packed-artifact-workflow.test.js at the pinned
        upstream revision.
    sources/tests/ci/run-all.test.js.txt:
      type: example
      description: tests/ci/run-all.test.js at the pinned upstream revision.
    sources/tests/ci/scan-supply-chain-iocs.test.js.txt:
      type: example
      description: tests/ci/scan-supply-chain-iocs.test.js at the pinned upstream revision.
    sources/tests/ci/secret-curl-flags.test.js.txt:
      type: example
      description: tests/ci/secret-curl-flags.test.js at the pinned upstream revision.
    sources/tests/ci/skill-references.test.js.txt:
      type: example
      description: tests/ci/skill-references.test.js at the pinned upstream revision.
    sources/tests/ci/supply-chain-advisory-sources.test.js.txt:
      type: example
      description: tests/ci/supply-chain-advisory-sources.test.js at the pinned
        upstream revision.
    sources/tests/ci/supply-chain-watch-workflow.test.js.txt:
      type: example
      description: tests/ci/supply-chain-watch-workflow.test.js at the pinned upstream
        revision.
    sources/tests/ci/tasteforge-video-skill.test.js.txt:
      type: example
      description: tests/ci/tasteforge-video-skill.test.js at the pinned upstream revision.
    sources/tests/ci/validate-agents-tools.test.js.txt:
      type: example
      description: tests/ci/validate-agents-tools.test.js at the pinned upstream revision.
    sources/tests/ci/validate-openspec-syntax.test.js.txt:
      type: example
      description: tests/ci/validate-openspec-syntax.test.js at the pinned upstream
        revision.
    sources/tests/ci/validate-skill-host-compat.test.js.txt:
      type: example
      description: tests/ci/validate-skill-host-compat.test.js at the pinned upstream
        revision.
    sources/tests/ci/validate-workflow-security.test.js.txt:
      type: example
      description: tests/ci/validate-workflow-security.test.js at the pinned upstream
        revision.
    sources/tests/ci/validators.test.js.txt:
      type: example
      description: tests/ci/validators.test.js at the pinned upstream revision.
    sources/tests/codex-config.test.js.txt:
      type: example
      description: tests/codex-config.test.js at the pinned upstream revision.
    sources/tests/codex-native-hooks.test.js.txt:
      type: example
      description: tests/codex-native-hooks.test.js at the pinned upstream revision.
    sources/tests/commands/command-frontmatter.test.js.txt:
      type: example
      description: tests/commands/command-frontmatter.test.js at the pinned upstream
        revision.
    sources/tests/commands/issue-review.test.js.txt:
      type: example
      description: tests/commands/issue-review.test.js at the pinned upstream revision.
    sources/tests/commands/learn-skill-discovery.test.js.txt:
      type: example
      description: tests/commands/learn-skill-discovery.test.js at the pinned upstream
        revision.
    sources/tests/commands/multi-model-wrapper-tokens.test.js.txt:
      type: example
      description: tests/commands/multi-model-wrapper-tokens.test.js at the pinned
        upstream revision.
    sources/tests/commands/plan-command.test.js.txt:
      type: example
      description: tests/commands/plan-command.test.js at the pinned upstream revision.
    sources/tests/commands/santa-loop.test.js.txt:
      type: example
      description: tests/commands/santa-loop.test.js at the pinned upstream revision.
    sources/tests/conftest.py.txt:
      type: example
      description: tests/conftest.py at the pinned upstream revision.
    sources/tests/docker/codex-auth-relay.test.js.txt:
      type: example
      description: tests/docker/codex-auth-relay.test.js at the pinned upstream revision.
    sources/tests/docker/plugin-setup-harness.test.js.txt:
      type: example
      description: tests/docker/plugin-setup-harness.test.js at the pinned upstream
        revision.
    sources/tests/docs/antigravity-guide.test.js.txt:
      type: example
      description: tests/docs/antigravity-guide.test.js at the pinned upstream revision.
    sources/tests/docs/autonomous-harness-setup.test.js.txt:
      type: example
      description: tests/docs/autonomous-harness-setup.test.js at the pinned upstream
        revision.
    sources/tests/docs/canary-watch.test.js.txt:
      type: example
      description: tests/docs/canary-watch.test.js at the pinned upstream revision.
    sources/tests/docs/codex-navigation-map.test.js.txt:
      type: example
      description: tests/docs/codex-navigation-map.test.js at the pinned upstream revision.
    sources/tests/docs/configure-ecc-install-paths.test.js.txt:
      type: example
      description: tests/docs/configure-ecc-install-paths.test.js at the pinned
        upstream revision.
    sources/tests/docs/copilot-support.test.js.txt:
      type: example
      description: tests/docs/copilot-support.test.js at the pinned upstream revision.
    sources/tests/docs/dev-team-skill.test.js.txt:
      type: example
      description: tests/docs/dev-team-skill.test.js at the pinned upstream revision.
    sources/tests/docs/ecc2-release-surface.test.js.txt:
      type: example
      description: tests/docs/ecc2-release-surface.test.js at the pinned upstream revision.
    sources/tests/docs/evaluator-rag-prototype.test.js.txt:
      type: example
      description: tests/docs/evaluator-rag-prototype.test.js at the pinned upstream
        revision.
    sources/tests/docs/github-ops-merge-authority.test.js.txt:
      type: example
      description: tests/docs/github-ops-merge-authority.test.js at the pinned
        upstream revision.
    sources/tests/docs/harness-adapter-compliance.test.js.txt:
      type: example
      description: tests/docs/harness-adapter-compliance.test.js at the pinned
        upstream revision.
    sources/tests/docs/install-identifiers.test.js.txt:
      type: example
      description: tests/docs/install-identifiers.test.js at the pinned upstream revision.
    sources/tests/docs/kiro-steering-inclusion.test.js.txt:
      type: example
      description: tests/docs/kiro-steering-inclusion.test.js at the pinned upstream
        revision.
    sources/tests/docs/legacy-artifact-inventory.test.js.txt:
      type: example
      description: tests/docs/legacy-artifact-inventory.test.js at the pinned upstream
        revision.
    sources/tests/docs/mcp-management-docs.test.js.txt:
      type: example
      description: tests/docs/mcp-management-docs.test.js at the pinned upstream revision.
    sources/tests/docs/mistral-vibe-guide.test.js.txt:
      type: example
      description: tests/docs/mistral-vibe-guide.test.js at the pinned upstream revision.
    sources/tests/docs/platform-value-loop.test.js.txt:
      type: example
      description: tests/docs/platform-value-loop.test.js at the pinned upstream revision.
    sources/tests/docs/rag-pipeline-reviewer.test.js.txt:
      type: example
      description: tests/docs/rag-pipeline-reviewer.test.js at the pinned upstream revision.
    sources/tests/docs/rag-production-evaluation.test.js.txt:
      type: example
      description: tests/docs/rag-production-evaluation.test.js at the pinned upstream
        revision.
    sources/tests/docs/release-2.2-copy.test.js.txt:
      type: example
      description: tests/docs/release-2.2-copy.test.js at the pinned upstream revision.
    sources/tests/docs/release-2.2-launch-runbook.test.js.txt:
      type: example
      description: tests/docs/release-2.2-launch-runbook.test.js at the pinned
        upstream revision.
    sources/tests/docs/stale-pr-salvage-ledger.test.js.txt:
      type: example
      description: tests/docs/stale-pr-salvage-ledger.test.js at the pinned upstream
        revision.
    sources/tests/docs/story-lifecycle-errors.test.js.txt:
      type: example
      description: tests/docs/story-lifecycle-errors.test.js at the pinned upstream
        revision.
    sources/tests/docs/story-lifecycle-ledger.test.js.txt:
      type: example
      description: tests/docs/story-lifecycle-ledger.test.js at the pinned upstream
        revision.
    sources/tests/docs/story-lifecycle-skill.test.js.txt:
      type: example
      description: tests/docs/story-lifecycle-skill.test.js at the pinned upstream revision.
    sources/tests/docs/story-lifecycle-table-projection.test.js.txt:
      type: example
      description: tests/docs/story-lifecycle-table-projection.test.js at the pinned
        upstream revision.
    sources/tests/fixtures/context-eval-references.json.txt:
      type: example
      description: tests/fixtures/context-eval-references.json at the pinned upstream
        revision.
    sources/tests/fixtures/docker-plugin-project/package.json.txt:
      type: dependency
      description: tests/fixtures/docker-plugin-project/package.json at the pinned
        upstream revision.
    sources/tests/fixtures/fake-claude-plugin.js.txt:
      type: example
      description: tests/fixtures/fake-claude-plugin.js at the pinned upstream revision.
    sources/tests/fixtures/minimax_contract.json.txt:
      type: example
      description: tests/fixtures/minimax_contract.json at the pinned upstream revision.
    sources/tests/fixtures/opencode-ts-loader.mjs.txt:
      type: example
      description: tests/fixtures/opencode-ts-loader.mjs at the pinned upstream revision.
    sources/tests/fixtures/rag-production-evaluation/README.md.txt:
      type: example
      description: tests/fixtures/rag-production-evaluation/README.md at the pinned
        upstream revision.
    sources/tests/fixtures/rag-production-evaluation/corpus.json.txt:
      type: example
      description: tests/fixtures/rag-production-evaluation/corpus.json at the pinned
        upstream revision.
    sources/tests/fixtures/rag-production-evaluation/harness.js.txt:
      type: example
      description: tests/fixtures/rag-production-evaluation/harness.js at the pinned
        upstream revision.
    sources/tests/fixtures/rails-security/Gemfile.txt:
      type: example
      description: tests/fixtures/rails-security/Gemfile at the pinned upstream revision.
    sources/tests/fixtures/rails-security/Gemfile.lock.txt:
      type: dependency
      description: tests/fixtures/rails-security/Gemfile.lock at the pinned upstream
        revision.
    sources/tests/fixtures/rails-security/uploads.rb.txt:
      type: example
      description: tests/fixtures/rails-security/uploads.rb at the pinned upstream revision.
    sources/tests/fixtures/run-guided-install-pty.js.txt:
      type: example
      description: tests/fixtures/run-guided-install-pty.js at the pinned upstream revision.
    sources/tests/fixtures/session-start-alias-read-preload.cjs.txt:
      type: example
      description: tests/fixtures/session-start-alias-read-preload.cjs at the pinned
        upstream revision.
    sources/tests/fixtures/tasteforge-video/final-contract.json.txt:
      type: example
      description: tests/fixtures/tasteforge-video/final-contract.json at the pinned
        upstream revision.
    sources/tests/fixtures/tasteforge-video/reject-continue-without-anchor.json.txt:
      type: example
      description: tests/fixtures/tasteforge-video/reject-continue-without-anchor.json
        at the pinned upstream revision.
    sources/tests/fixtures/tasteforge-video/reject-dry-run-false.json.txt:
      type: example
      description: tests/fixtures/tasteforge-video/reject-dry-run-false.json at the
        pinned upstream revision.
    sources/tests/fixtures/typescript-patterns/examples.ts.txt:
      type: example
      description: tests/fixtures/typescript-patterns/examples.ts at the pinned
        upstream revision.
    sources/tests/fixtures/typescript-patterns/tsconfig.json.txt:
      type: example
      description: tests/fixtures/typescript-patterns/tsconfig.json at the pinned
        upstream revision.
    sources/tests/fixtures/ui-canvas/pricing-card.html.txt:
      type: example
      description: tests/fixtures/ui-canvas/pricing-card.html at the pinned upstream
        revision.
    sources/tests/gan-harness.test.js.txt:
      type: example
      description: tests/gan-harness.test.js at the pinned upstream revision.
    sources/tests/hermes-hooks.test.js.txt:
      type: example
      description: tests/hermes-hooks.test.js at the pinned upstream revision.
    sources/tests/hooks/auto-tmux-dev.test.js.txt:
      type: example
      description: tests/hooks/auto-tmux-dev.test.js at the pinned upstream revision.
    sources/tests/hooks/bash-hook-dispatcher.test.js.txt:
      type: example
      description: tests/hooks/bash-hook-dispatcher.test.js at the pinned upstream revision.
    sources/tests/hooks/block-no-verify.test.js.txt:
      type: example
      description: tests/hooks/block-no-verify.test.js at the pinned upstream revision.
    sources/tests/hooks/check-hook-enabled.test.js.txt:
      type: example
      description: tests/hooks/check-hook-enabled.test.js at the pinned upstream revision.
    sources/tests/hooks/claude-config-dir-routing.test.js.txt:
      type: example
      description: tests/hooks/claude-config-dir-routing.test.js at the pinned
        upstream revision.
    sources/tests/hooks/clv2-pymanager-launcher.test.js.txt:
      type: example
      description: tests/hooks/clv2-pymanager-launcher.test.js at the pinned upstream
        revision.
    sources/tests/hooks/config-health-helpers.js.txt:
      type: example
      description: tests/hooks/config-health-helpers.js at the pinned upstream revision.
    sources/tests/hooks/config-health-parser.test.js.txt:
      type: example
      description: tests/hooks/config-health-parser.test.js at the pinned upstream revision.
    sources/tests/hooks/config-health.test.js.txt:
      type: example
      description: tests/hooks/config-health.test.js at the pinned upstream revision.
    sources/tests/hooks/config-protection.test.js.txt:
      type: example
      description: tests/hooks/config-protection.test.js at the pinned upstream revision.
    sources/tests/hooks/context-gate-ownership.test.js.txt:
      type: example
      description: tests/hooks/context-gate-ownership.test.js at the pinned upstream
        revision.
    sources/tests/hooks/context-gate.test.js.txt:
      type: example
      description: tests/hooks/context-gate.test.js at the pinned upstream revision.
    sources/tests/hooks/context-prompt-suggestions.test.js.txt:
      type: example
      description: tests/hooks/context-prompt-suggestions.test.js at the pinned
        upstream revision.
    sources/tests/hooks/cost-tracker.test.js.txt:
      type: example
      description: tests/hooks/cost-tracker.test.js at the pinned upstream revision.
    sources/tests/hooks/cursor-block-no-verify.test.js.txt:
      type: example
      description: tests/hooks/cursor-block-no-verify.test.js at the pinned upstream
        revision.
    sources/tests/hooks/cursor-hook-dispatchers.test.js.txt:
      type: example
      description: tests/hooks/cursor-hook-dispatchers.test.js at the pinned upstream
        revision.
    sources/tests/hooks/design-quality-check.test.js.txt:
      type: example
      description: tests/hooks/design-quality-check.test.js at the pinned upstream revision.
    sources/tests/hooks/desktop-notify.test.js.txt:
      type: example
      description: tests/hooks/desktop-notify.test.js at the pinned upstream revision.
    sources/tests/hooks/detect-project-cache.test.js.txt:
      type: example
      description: tests/hooks/detect-project-cache.test.js at the pinned upstream revision.
    sources/tests/hooks/detect-project-nongit.test.js.txt:
      type: example
      description: tests/hooks/detect-project-nongit.test.js at the pinned upstream
        revision.
    sources/tests/hooks/detect-project-worktree.test.js.txt:
      type: example
      description: tests/hooks/detect-project-worktree.test.js at the pinned upstream
        revision.
    sources/tests/hooks/doc-file-warning.test.js.txt:
      type: example
      description: tests/hooks/doc-file-warning.test.js at the pinned upstream revision.
    sources/tests/hooks/ecc-context-monitor.test.js.txt:
      type: example
      description: tests/hooks/ecc-context-monitor.test.js at the pinned upstream revision.
    sources/tests/hooks/ecc-metrics-bridge.test.js.txt:
      type: example
      description: tests/hooks/ecc-metrics-bridge.test.js at the pinned upstream revision.
    sources/tests/hooks/ecc-notebook-metrics-security.test.js.txt:
      type: example
      description: tests/hooks/ecc-notebook-metrics-security.test.js at the pinned
        upstream revision.
    sources/tests/hooks/ecc-notebook-metrics.test.js.txt:
      type: example
      description: tests/hooks/ecc-notebook-metrics.test.js at the pinned upstream revision.
    sources/tests/hooks/ecc-statusline-late.test.js.txt:
      type: example
      description: tests/hooks/ecc-statusline-late.test.js at the pinned upstream revision.
    sources/tests/hooks/ecc-statusline-project-plugins.test.js.txt:
      type: example
      description: tests/hooks/ecc-statusline-project-plugins.test.js at the pinned
        upstream revision.
    sources/tests/hooks/ecc-statusline-usage.test.js.txt:
      type: example
      description: tests/hooks/ecc-statusline-usage.test.js at the pinned upstream revision.
    sources/tests/hooks/ecc-statusline.test.js.txt:
      type: example
      description: tests/hooks/ecc-statusline.test.js at the pinned upstream revision.
    sources/tests/hooks/evaluate-session.test.js.txt:
      type: example
      description: tests/hooks/evaluate-session.test.js at the pinned upstream revision.
    sources/tests/hooks/hook-flags.test.js.txt:
      type: example
      description: tests/hooks/hook-flags.test.js at the pinned upstream revision.
    sources/tests/hooks/hook-input.test.js.txt:
      type: example
      description: tests/hooks/hook-input.test.js at the pinned upstream revision.
    sources/tests/hooks/hook-watchdog.test.js.txt:
      type: example
      description: tests/hooks/hook-watchdog.test.js at the pinned upstream revision.
    sources/tests/hooks/hookify-file-race.test.js.txt:
      type: example
      description: tests/hooks/hookify-file-race.test.js at the pinned upstream revision.
    sources/tests/hooks/hookify-limits.test.js.txt:
      type: example
      description: tests/hooks/hookify-limits.test.js at the pinned upstream revision.
    sources/tests/hooks/hookify-registration.test.js.txt:
      type: example
      description: tests/hooks/hookify-registration.test.js at the pinned upstream revision.
    sources/tests/hooks/hookify-runtime.test.js.txt:
      type: example
      description: tests/hooks/hookify-runtime.test.js at the pinned upstream revision.
    sources/tests/hooks/hookify-security.test.js.txt:
      type: example
      description: tests/hooks/hookify-security.test.js at the pinned upstream revision.
    sources/tests/hooks/hooks-metadata.test.js.txt:
      type: example
      description: tests/hooks/hooks-metadata.test.js at the pinned upstream revision.
    sources/tests/hooks/hooks.test.js.txt:
      type: example
      description: tests/hooks/hooks.test.js at the pinned upstream revision.
    sources/tests/hooks/insaits-security-monitor.test.js.txt:
      type: example
      description: tests/hooks/insaits-security-monitor.test.js at the pinned upstream
        revision.
    sources/tests/hooks/insaits-security-wrapper.test.js.txt:
      type: example
      description: tests/hooks/insaits-security-wrapper.test.js at the pinned upstream
        revision.
    sources/tests/hooks/mcp-health-check.test.js.txt:
      type: example
      description: tests/hooks/mcp-health-check.test.js at the pinned upstream revision.
    sources/tests/hooks/module-extension-hooks.test.js.txt:
      type: example
      description: tests/hooks/module-extension-hooks.test.js at the pinned upstream
        revision.
    sources/tests/hooks/module-extension-security.test.js.txt:
      type: example
      description: tests/hooks/module-extension-security.test.js at the pinned
        upstream revision.
    sources/tests/hooks/observe-entrypoint-allowlist.test.js.txt:
      type: example
      description: tests/hooks/observe-entrypoint-allowlist.test.js at the pinned
        upstream revision.
    sources/tests/hooks/observe-entrypoint-security.test.js.txt:
      type: example
      description: tests/hooks/observe-entrypoint-security.test.js at the pinned
        upstream revision.
    sources/tests/hooks/observe-nosurvive-warning.test.js.txt:
      type: example
      description: tests/hooks/observe-nosurvive-warning.test.js at the pinned
        upstream revision.
    sources/tests/hooks/observe-secret-redaction-environment.test.js.txt:
      type: example
      description: tests/hooks/observe-secret-redaction-environment.test.js at the
        pinned upstream revision.
    sources/tests/hooks/observe-secret-redaction.test.js.txt:
      type: example
      description: tests/hooks/observe-secret-redaction.test.js at the pinned upstream
        revision.
    sources/tests/hooks/observe-signal-counter-race.test.js.txt:
      type: example
      description: tests/hooks/observe-signal-counter-race.test.js at the pinned
        upstream revision.
    sources/tests/hooks/observe-signal-timeout.test.js.txt:
      type: example
      description: tests/hooks/observe-signal-timeout.test.js at the pinned upstream
        revision.
    sources/tests/hooks/observe-subdirectory-detection.test.js.txt:
      type: example
      description: tests/hooks/observe-subdirectory-detection.test.js at the pinned
        upstream revision.
    sources/tests/hooks/passthrough-large-stdin.test.js.txt:
      type: example
      description: tests/hooks/passthrough-large-stdin.test.js at the pinned upstream
        revision.
    sources/tests/hooks/plan-canvas-pending-hook.test.js.txt:
      type: example
      description: tests/hooks/plan-canvas-pending-hook.test.js at the pinned upstream
        revision.
    sources/tests/hooks/plan-canvas-sessions-hook.test.js.txt:
      type: example
      description: tests/hooks/plan-canvas-sessions-hook.test.js at the pinned
        upstream revision.
    sources/tests/hooks/plugin-hook-bootstrap-no-echo.test.js.txt:
      type: example
      description: tests/hooks/plugin-hook-bootstrap-no-echo.test.js at the pinned
        upstream revision.
    sources/tests/hooks/plugin-hook-bootstrap.test.js.txt:
      type: example
      description: tests/hooks/plugin-hook-bootstrap.test.js at the pinned upstream
        revision.
    sources/tests/hooks/post-bash-hooks.test.js.txt:
      type: example
      description: tests/hooks/post-bash-hooks.test.js at the pinned upstream revision.
    sources/tests/hooks/post-edit-typecheck.test.js.txt:
      type: example
      description: tests/hooks/post-edit-typecheck.test.js at the pinned upstream revision.
    sources/tests/hooks/posttooluse-dispatcher.test.js.txt:
      type: example
      description: tests/hooks/posttooluse-dispatcher.test.js at the pinned upstream
        revision.
    sources/tests/hooks/pre-bash-dev-server-block.test.js.txt:
      type: example
      description: tests/hooks/pre-bash-dev-server-block.test.js at the pinned
        upstream revision.
    sources/tests/hooks/pre-bash-reminders.test.js.txt:
      type: example
      description: tests/hooks/pre-bash-reminders.test.js at the pinned upstream revision.
    sources/tests/hooks/pre-bash-tmux-reminder.test.js.txt:
      type: example
      description: tests/hooks/pre-bash-tmux-reminder.test.js at the pinned upstream
        revision.
    sources/tests/hooks/pre-compact.test.js.txt:
      type: example
      description: tests/hooks/pre-compact.test.js at the pinned upstream revision.
    sources/tests/hooks/quality-gate.test.js.txt:
      type: example
      description: tests/hooks/quality-gate.test.js at the pinned upstream revision.
    sources/tests/hooks/registered-profile-root.test.js.txt:
      type: example
      description: tests/hooks/registered-profile-root.test.js at the pinned upstream
        revision.
    sources/tests/hooks/run-with-flags-no-output.test.js.txt:
      type: example
      description: tests/hooks/run-with-flags-no-output.test.js at the pinned upstream
        revision.
    sources/tests/hooks/run-with-flags-truncation.test.js.txt:
      type: example
      description: tests/hooks/run-with-flags-truncation.test.js at the pinned
        upstream revision.
    sources/tests/hooks/session-activity-tracker.test.js.txt:
      type: example
      description: tests/hooks/session-activity-tracker.test.js at the pinned upstream
        revision.
    sources/tests/hooks/session-end.test.js.txt:
      type: example
      description: tests/hooks/session-end.test.js at the pinned upstream revision.
    sources/tests/hooks/session-start-alias-unavailable.test.js.txt:
      type: example
      description: tests/hooks/session-start-alias-unavailable.test.js at the pinned
        upstream revision.
    sources/tests/hooks/skill-run-tracker.test.js.txt:
      type: example
      description: tests/hooks/skill-run-tracker.test.js at the pinned upstream revision.
    sources/tests/hooks/stop-format-typecheck.test.js.txt:
      type: example
      description: tests/hooks/stop-format-typecheck.test.js at the pinned upstream
        revision.
    sources/tests/hooks/stop-hooks-stdout.test.js.txt:
      type: example
      description: tests/hooks/stop-hooks-stdout.test.js at the pinned upstream revision.
    sources/tests/hooks/suggest-compact.test.js.txt:
      type: example
      description: tests/hooks/suggest-compact.test.js at the pinned upstream revision.
    sources/tests/hooks/test_insaits_security_monitor.py.txt:
      type: example
      description: tests/hooks/test_insaits_security_monitor.py at the pinned upstream
        revision.
    sources/tests/hooks/workspace-formatter.test.js.txt:
      type: example
      description: tests/hooks/workspace-formatter.test.js at the pinned upstream revision.
    sources/tests/integration/hooks.test.js.txt:
      type: example
      description: tests/integration/hooks.test.js at the pinned upstream revision.
    sources/tests/integration/plan-canvas-e2e.test.js.txt:
      type: example
      description: tests/integration/plan-canvas-e2e.test.js at the pinned upstream
        revision.
    sources/tests/integration/ui-canvas-e2e.test.js.txt:
      type: example
      description: tests/integration/ui-canvas-e2e.test.js at the pinned upstream revision.
    sources/tests/lib/agent-compress.test.js.txt:
      type: example
      description: tests/lib/agent-compress.test.js at the pinned upstream revision.
    sources/tests/lib/agent-data-home.test.js.txt:
      type: example
      description: tests/lib/agent-data-home.test.js at the pinned upstream revision.
    sources/tests/lib/agent-proximity-projection.test.js.txt:
      type: example
      description: tests/lib/agent-proximity-projection.test.js at the pinned upstream
        revision.
    sources/tests/lib/agent-proximity-shadow-trail.test.js.txt:
      type: example
      description: tests/lib/agent-proximity-shadow-trail.test.js at the pinned
        upstream revision.
    sources/tests/lib/agent-proximity.test.js.txt:
      type: example
      description: tests/lib/agent-proximity.test.js at the pinned upstream revision.
    sources/tests/lib/agent-tool-map.test.js.txt:
      type: example
      description: tests/lib/agent-tool-map.test.js at the pinned upstream revision.
    sources/tests/lib/antigravity-cli-bootstrap.test.js.txt:
      type: example
      description: tests/lib/antigravity-cli-bootstrap.test.js at the pinned upstream
        revision.
    sources/tests/lib/antigravity-hook-bridge.test.js.txt:
      type: example
      description: tests/lib/antigravity-hook-bridge.test.js at the pinned upstream
        revision.
    sources/tests/lib/antigravity-hook-consent.test.js.txt:
      type: example
      description: tests/lib/antigravity-hook-consent.test.js at the pinned upstream
        revision.
    sources/tests/lib/antigravity-install-target.test.js.txt:
      type: example
      description: tests/lib/antigravity-install-target.test.js at the pinned upstream
        revision.
    sources/tests/lib/antigravity-legacy-migration.test.js.txt:
      type: example
      description: tests/lib/antigravity-legacy-migration.test.js at the pinned
        upstream revision.
    sources/tests/lib/antigravity-lifecycle.test.js.txt:
      type: example
      description: tests/lib/antigravity-lifecycle.test.js at the pinned upstream revision.
    sources/tests/lib/antigravity-mcp-policy.test.js.txt:
      type: example
      description: tests/lib/antigravity-mcp-policy.test.js at the pinned upstream revision.
    sources/tests/lib/antigravity-rule.test.js.txt:
      type: example
      description: tests/lib/antigravity-rule.test.js at the pinned upstream revision.
    sources/tests/lib/antigravity-tier1.test.js.txt:
      type: example
      description: tests/lib/antigravity-tier1.test.js at the pinned upstream revision.
    sources/tests/lib/astra-review-codex.test.js.txt:
      type: example
      description: tests/lib/astra-review-codex.test.js at the pinned upstream revision.
    sources/tests/lib/astra-review-fix.test.js.txt:
      type: example
      description: tests/lib/astra-review-fix.test.js at the pinned upstream revision.
    sources/tests/lib/astra-review-prompt.test.js.txt:
      type: example
      description: tests/lib/astra-review-prompt.test.js at the pinned upstream revision.
    sources/tests/lib/astra-review-scope.test.js.txt:
      type: example
      description: tests/lib/astra-review-scope.test.js at the pinned upstream revision.
    sources/tests/lib/atomic-write.test.js.txt:
      type: example
      description: tests/lib/atomic-write.test.js at the pinned upstream revision.
    sources/tests/lib/changed-files-store.test.js.txt:
      type: example
      description: tests/lib/changed-files-store.test.js at the pinned upstream revision.
    sources/tests/lib/claude-commit-attribution.test.js.txt:
      type: example
      description: tests/lib/claude-commit-attribution.test.js at the pinned upstream
        revision.
    sources/tests/lib/claude-config-tilde.test.js.txt:
      type: example
      description: tests/lib/claude-config-tilde.test.js at the pinned upstream revision.
    sources/tests/lib/claude-history-alias-unavailable.test.js.txt:
      type: example
      description: tests/lib/claude-history-alias-unavailable.test.js at the pinned
        upstream revision.
    sources/tests/lib/claude-plugin-setup.test.js.txt:
      type: example
      description: tests/lib/claude-plugin-setup.test.js at the pinned upstream revision.
    sources/tests/lib/claude-scope-migration.test.js.txt:
      type: example
      description: tests/lib/claude-scope-migration.test.js at the pinned upstream revision.
    sources/tests/lib/claude-settings-array.test.js.txt:
      type: example
      description: tests/lib/claude-settings-array.test.js at the pinned upstream revision.
    sources/tests/lib/claude-settings-lock.test.js.txt:
      type: example
      description: tests/lib/claude-settings-lock.test.js at the pinned upstream revision.
    sources/tests/lib/claude-settings.test.js.txt:
      type: example
      description: tests/lib/claude-settings.test.js at the pinned upstream revision.
    sources/tests/lib/codex-legacy-sync.test.js.txt:
      type: example
      description: tests/lib/codex-legacy-sync.test.js at the pinned upstream revision.
    sources/tests/lib/codex-plugin-setup.test.js.txt:
      type: example
      description: tests/lib/codex-plugin-setup.test.js at the pinned upstream revision.
    sources/tests/lib/command-plugin-root.test.js.txt:
      type: example
      description: tests/lib/command-plugin-root.test.js at the pinned upstream revision.
    sources/tests/lib/compute-sponsor.test.js.txt:
      type: example
      description: tests/lib/compute-sponsor.test.js at the pinned upstream revision.
    sources/tests/lib/context-carrier-fixture.test.js.txt:
      type: example
      description: tests/lib/context-carrier-fixture.test.js at the pinned upstream
        revision.
    sources/tests/lib/context-gate-state.test.js.txt:
      type: example
      description: tests/lib/context-gate-state.test.js at the pinned upstream revision.
    sources/tests/lib/context-neighbors.test.js.txt:
      type: example
      description: tests/lib/context-neighbors.test.js at the pinned upstream revision.
    sources/tests/lib/context-pack-registry.test.js.txt:
      type: example
      description: tests/lib/context-pack-registry.test.js at the pinned upstream revision.
    sources/tests/lib/context-resources.test.js.txt:
      type: example
      description: tests/lib/context-resources.test.js at the pinned upstream revision.
    sources/tests/lib/context-workflow-intent.test.js.txt:
      type: example
      description: tests/lib/context-workflow-intent.test.js at the pinned upstream
        revision.
    sources/tests/lib/control-pane-actions.test.js.txt:
      type: example
      description: tests/lib/control-pane-actions.test.js at the pinned upstream revision.
    sources/tests/lib/control-pane-contention.test.js.txt:
      type: example
      description: tests/lib/control-pane-contention.test.js at the pinned upstream
        revision.
    sources/tests/lib/control-pane-message-sink.test.js.txt:
      type: example
      description: tests/lib/control-pane-message-sink.test.js at the pinned upstream
        revision.
    sources/tests/lib/control-pane-output.test.js.txt:
      type: example
      description: tests/lib/control-pane-output.test.js at the pinned upstream revision.
    sources/tests/lib/control-pane-proximity.test.js.txt:
      type: example
      description: tests/lib/control-pane-proximity.test.js at the pinned upstream revision.
    sources/tests/lib/control-pane-state.test.js.txt:
      type: example
      description: tests/lib/control-pane-state.test.js at the pinned upstream revision.
    sources/tests/lib/control-pane-ui.test.js.txt:
      type: example
      description: tests/lib/control-pane-ui.test.js at the pinned upstream revision.
    sources/tests/lib/control-plane-view-ui-a11y.test.js.txt:
      type: example
      description: tests/lib/control-plane-view-ui-a11y.test.js at the pinned upstream
        revision.
    sources/tests/lib/control-plane-view-ui.test.js.txt:
      type: example
      description: tests/lib/control-plane-view-ui.test.js at the pinned upstream revision.
    sources/tests/lib/control-plane-view.test.js.txt:
      type: example
      description: tests/lib/control-plane-view.test.js at the pinned upstream revision.
    sources/tests/lib/copilot-install-target.test.js.txt:
      type: example
      description: tests/lib/copilot-install-target.test.js at the pinned upstream revision.
    sources/tests/lib/copilot-script-boundary.test.js.txt:
      type: example
      description: tests/lib/copilot-script-boundary.test.js at the pinned upstream
        revision.
    sources/tests/lib/cursor-agent-names.test.js.txt:
      type: example
      description: tests/lib/cursor-agent-names.test.js at the pinned upstream revision.
    sources/tests/lib/dev-command.test.js.txt:
      type: example
      description: tests/lib/dev-command.test.js at the pinned upstream revision.
    sources/tests/lib/dry-run.test.js.txt:
      type: example
      description: tests/lib/dry-run.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/canonical.test.js.txt:
      type: example
      description: tests/lib/eval-harness/canonical.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/capsule.test.js.txt:
      type: example
      description: tests/lib/eval-harness/capsule.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/cli.test.js.txt:
      type: example
      description: tests/lib/eval-harness/cli.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/envelope.test.js.txt:
      type: example
      description: tests/lib/eval-harness/envelope.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/gate.test.js.txt:
      type: example
      description: tests/lib/eval-harness/gate.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/helpers.js.txt:
      type: example
      description: tests/lib/eval-harness/helpers.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/receipt.test.js.txt:
      type: example
      description: tests/lib/eval-harness/receipt.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/replay-async.test.js.txt:
      type: example
      description: tests/lib/eval-harness/replay-async.test.js at the pinned upstream
        revision.
    sources/tests/lib/eval-harness/replay.test.js.txt:
      type: example
      description: tests/lib/eval-harness/replay.test.js at the pinned upstream revision.
    sources/tests/lib/eval-harness/retrospective.test.js.txt:
      type: example
      description: tests/lib/eval-harness/retrospective.test.js at the pinned upstream
        revision.
    sources/tests/lib/eval-harness/security.test.js.txt:
      type: example
      description: tests/lib/eval-harness/security.test.js at the pinned upstream revision.
    sources/tests/lib/extracted-resolver-wsl.test.js.txt:
      type: example
      description: tests/lib/extracted-resolver-wsl.test.js at the pinned upstream revision.
    sources/tests/lib/feedback-links.test.js.txt:
      type: example
      description: tests/lib/feedback-links.test.js at the pinned upstream revision.
    sources/tests/lib/file-tail.test.js.txt:
      type: example
      description: tests/lib/file-tail.test.js at the pinned upstream revision.
    sources/tests/lib/github-coordination-branches.test.js.txt:
      type: example
      description: tests/lib/github-coordination-branches.test.js at the pinned
        upstream revision.
    sources/tests/lib/github-coordination-gh-api.test.js.txt:
      type: example
      description: tests/lib/github-coordination-gh-api.test.js at the pinned upstream
        revision.
    sources/tests/lib/github-coordination-policy.test.js.txt:
      type: example
      description: tests/lib/github-coordination-policy.test.js at the pinned upstream
        revision.
    sources/tests/lib/github-coordination-store.test.js.txt:
      type: example
      description: tests/lib/github-coordination-store.test.js at the pinned upstream
        revision.
    sources/tests/lib/github-coordination.test.js.txt:
      type: example
      description: tests/lib/github-coordination.test.js at the pinned upstream revision.
    sources/tests/lib/github-origin.test.js.txt:
      type: example
      description: tests/lib/github-origin.test.js at the pinned upstream revision.
    sources/tests/lib/grok-canonical-install.test.js.txt:
      type: example
      description: tests/lib/grok-canonical-install.test.js at the pinned upstream revision.
    sources/tests/lib/grok-harness-adapter.test.js.txt:
      type: example
      description: tests/lib/grok-harness-adapter.test.js at the pinned upstream revision.
    sources/tests/lib/grok-source-transport.test.js.txt:
      type: example
      description: tests/lib/grok-source-transport.test.js at the pinned upstream revision.
    sources/tests/lib/guarded-write.test.js.txt:
      type: example
      description: tests/lib/guarded-write.test.js at the pinned upstream revision.
    sources/tests/lib/harness-capabilities.test.js.txt:
      type: example
      description: tests/lib/harness-capabilities.test.js at the pinned upstream revision.
    sources/tests/lib/helpers/assert-file-postimage.js.txt:
      type: example
      description: tests/lib/helpers/assert-file-postimage.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/command-log-worker.js.txt:
      type: example
      description: tests/lib/helpers/command-log-worker.js at the pinned upstream revision.
    sources/tests/lib/helpers/context-carrier-fixture.js.txt:
      type: example
      description: tests/lib/helpers/context-carrier-fixture.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/context-fixture.js.txt:
      type: example
      description: tests/lib/helpers/context-fixture.js at the pinned upstream revision.
    sources/tests/lib/helpers/context-suggestion-clock.js.txt:
      type: example
      description: tests/lib/helpers/context-suggestion-clock.js at the pinned
        upstream revision.
    sources/tests/lib/helpers/control-pane-contention-server.js.txt:
      type: example
      description: tests/lib/helpers/control-pane-contention-server.js at the pinned
        upstream revision.
    sources/tests/lib/helpers/load-with-file-system.js.txt:
      type: example
      description: tests/lib/helpers/load-with-file-system.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/mini-test-runner.js.txt:
      type: example
      description: tests/lib/helpers/mini-test-runner.js at the pinned upstream revision.
    sources/tests/lib/helpers/plugin-bootstrap-epipe.js.txt:
      type: example
      description: tests/lib/helpers/plugin-bootstrap-epipe.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/session-alias-worker.js.txt:
      type: example
      description: tests/lib/helpers/session-alias-worker.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/settings-lock-worker.js.txt:
      type: example
      description: tests/lib/helpers/settings-lock-worker.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/skill-runs-worker.js.txt:
      type: example
      description: tests/lib/helpers/skill-runs-worker.js at the pinned upstream revision.
    sources/tests/lib/helpers/state-store-worker.js.txt:
      type: example
      description: tests/lib/helpers/state-store-worker.js at the pinned upstream revision.
    sources/tests/lib/helpers/symlink-support.js.txt:
      type: example
      description: tests/lib/helpers/symlink-support.js at the pinned upstream revision.
    sources/tests/lib/helpers/symlink-support.test.js.txt:
      type: example
      description: tests/lib/helpers/symlink-support.test.js at the pinned upstream
        revision.
    sources/tests/lib/helpers/windows-test-env.js.txt:
      type: example
      description: tests/lib/helpers/windows-test-env.js at the pinned upstream revision.
    sources/tests/lib/helpers/work-item-fifo-worker.js.txt:
      type: example
      description: tests/lib/helpers/work-item-fifo-worker.js at the pinned upstream
        revision.
    sources/tests/lib/hook-consent.test.js.txt:
      type: example
      description: tests/lib/hook-consent.test.js at the pinned upstream revision.
    sources/tests/lib/hook-session.test.js.txt:
      type: example
      description: tests/lib/hook-session.test.js at the pinned upstream revision.
    sources/tests/lib/hooks/recovery-hints.test.js.txt:
      type: example
      description: tests/lib/hooks/recovery-hints.test.js at the pinned upstream revision.
    sources/tests/lib/inline-fallback-shell.test.js.txt:
      type: example
      description: tests/lib/inline-fallback-shell.test.js at the pinned upstream revision.
    sources/tests/lib/inspection.test.js.txt:
      type: example
      description: tests/lib/inspection.test.js at the pinned upstream revision.
    sources/tests/lib/install-claude-skill-migration.test.js.txt:
      type: example
      description: tests/lib/install-claude-skill-migration.test.js at the pinned
        upstream revision.
    sources/tests/lib/install-codex-config-preservation.test.js.txt:
      type: example
      description: tests/lib/install-codex-config-preservation.test.js at the pinned
        upstream revision.
    sources/tests/lib/install-config.test.js.txt:
      type: example
      description: tests/lib/install-config.test.js at the pinned upstream revision.
    sources/tests/lib/install-executor.test.js.txt:
      type: example
      description: tests/lib/install-executor.test.js at the pinned upstream revision.
    sources/tests/lib/install-lifecycle.test.js.txt:
      type: example
      description: tests/lib/install-lifecycle.test.js at the pinned upstream revision.
    sources/tests/lib/install-link-rewrite.test.js.txt:
      type: example
      description: tests/lib/install-link-rewrite.test.js at the pinned upstream revision.
    sources/tests/lib/install-manifests.test.js.txt:
      type: example
      description: tests/lib/install-manifests.test.js at the pinned upstream revision.
    sources/tests/lib/install-mcp-exclusions.test.js.txt:
      type: example
      description: tests/lib/install-mcp-exclusions.test.js at the pinned upstream revision.
    sources/tests/lib/install-plan-boundary.test.js.txt:
      type: example
      description: tests/lib/install-plan-boundary.test.js at the pinned upstream revision.
    sources/tests/lib/install-plugin-namespace.test.js.txt:
      type: example
      description: tests/lib/install-plugin-namespace.test.js at the pinned upstream
        revision.
    sources/tests/lib/install-request.test.js.txt:
      type: example
      description: tests/lib/install-request.test.js at the pinned upstream revision.
    sources/tests/lib/install-stale-operations.test.js.txt:
      type: example
      description: tests/lib/install-stale-operations.test.js at the pinned upstream
        revision.
    sources/tests/lib/install-state-projection.test.js.txt:
      type: example
      description: tests/lib/install-state-projection.test.js at the pinned upstream
        revision.
    sources/tests/lib/install-state-selective-reinstall.test.js.txt:
      type: example
      description: tests/lib/install-state-selective-reinstall.test.js at the pinned
        upstream revision.
    sources/tests/lib/install-state.test.js.txt:
      type: example
      description: tests/lib/install-state.test.js at the pinned upstream revision.
    sources/tests/lib/install-targets.test.js.txt:
      type: example
      description: tests/lib/install-targets.test.js at the pinned upstream revision.
    sources/tests/lib/invocation-environment.test.js.txt:
      type: example
      description: tests/lib/invocation-environment.test.js at the pinned upstream revision.
    sources/tests/lib/llm-summary-recent-turns.test.js.txt:
      type: example
      description: tests/lib/llm-summary-recent-turns.test.js at the pinned upstream
        revision.
    sources/tests/lib/llm-summary.test.js.txt:
      type: example
      description: tests/lib/llm-summary.test.js at the pinned upstream revision.
    sources/tests/lib/locale-install.test.js.txt:
      type: example
      description: tests/lib/locale-install.test.js at the pinned upstream revision.
    sources/tests/lib/loopback-guard.test.js.txt:
      type: example
      description: tests/lib/loopback-guard.test.js at the pinned upstream revision.
    sources/tests/lib/mcp-config.test.js.txt:
      type: example
      description: tests/lib/mcp-config.test.js at the pinned upstream revision.
    sources/tests/lib/missing-dependency.test.js.txt:
      type: example
      description: tests/lib/missing-dependency.test.js at the pinned upstream revision.
    sources/tests/lib/mistral-vibe-install-target.test.js.txt:
      type: example
      description: tests/lib/mistral-vibe-install-target.test.js at the pinned
        upstream revision.
    sources/tests/lib/multi-harness-setup.test.js.txt:
      type: example
      description: tests/lib/multi-harness-setup.test.js at the pinned upstream revision.
    sources/tests/lib/npm-pack-output.js.txt:
      type: example
      description: tests/lib/npm-pack-output.js at the pinned upstream revision.
    sources/tests/lib/npm-pack-output.test.js.txt:
      type: example
      description: tests/lib/npm-pack-output.test.js at the pinned upstream revision.
    sources/tests/lib/opencode-consent-legacy-lock.test.js.txt:
      type: example
      description: tests/lib/opencode-consent-legacy-lock.test.js at the pinned
        upstream revision.
    sources/tests/lib/opencode-hook-consent-safety.test.js.txt:
      type: example
      description: tests/lib/opencode-hook-consent-safety.test.js at the pinned
        upstream revision.
    sources/tests/lib/opencode-install-lock.test.js.txt:
      type: example
      description: tests/lib/opencode-install-lock.test.js at the pinned upstream revision.
    sources/tests/lib/opencode-legacy-migration.test.js.txt:
      type: example
      description: tests/lib/opencode-legacy-migration.test.js at the pinned upstream
        revision.
    sources/tests/lib/opencode-script-boundary.test.js.txt:
      type: example
      description: tests/lib/opencode-script-boundary.test.js at the pinned upstream
        revision.
    sources/tests/lib/orchestration-session.test.js.txt:
      type: example
      description: tests/lib/orchestration-session.test.js at the pinned upstream revision.
    sources/tests/lib/package-manager.test.js.txt:
      type: example
      description: tests/lib/package-manager.test.js at the pinned upstream revision.
    sources/tests/lib/package-source.test.js.txt:
      type: example
      description: tests/lib/package-source.test.js at the pinned upstream revision.
    sources/tests/lib/path-safety.test.js.txt:
      type: example
      description: tests/lib/path-safety.test.js at the pinned upstream revision.
    sources/tests/lib/plan-canvas-agent-identity.test.js.txt:
      type: example
      description: tests/lib/plan-canvas-agent-identity.test.js at the pinned upstream
        revision.
    sources/tests/lib/plan-canvas-markdown.test.js.txt:
      type: example
      description: tests/lib/plan-canvas-markdown.test.js at the pinned upstream revision.
    sources/tests/lib/plan-canvas-sessions.test.js.txt:
      type: example
      description: tests/lib/plan-canvas-sessions.test.js at the pinned upstream revision.
    sources/tests/lib/platform-launch.test.js.txt:
      type: example
      description: tests/lib/platform-launch.test.js at the pinned upstream revision.
    sources/tests/lib/powershell-destructive-command.test.js.txt:
      type: example
      description: tests/lib/powershell-destructive-command.test.js at the pinned
        upstream revision.
    sources/tests/lib/project-detect-directory-scan.test.js.txt:
      type: example
      description: tests/lib/project-detect-directory-scan.test.js at the pinned
        upstream revision.
    sources/tests/lib/project-detect-go-requires.test.js.txt:
      type: example
      description: tests/lib/project-detect-go-requires.test.js at the pinned upstream
        revision.
    sources/tests/lib/project-detect-python-arrays.test.js.txt:
      type: example
      description: tests/lib/project-detect-python-arrays.test.js at the pinned
        upstream revision.
    sources/tests/lib/project-detect.test.js.txt:
      type: example
      description: tests/lib/project-detect.test.js at the pinned upstream revision.
    sources/tests/lib/proximity-viz-a11y.test.js.txt:
      type: example
      description: tests/lib/proximity-viz-a11y.test.js at the pinned upstream revision.
    sources/tests/lib/resolve-ecc-root.test.js.txt:
      type: example
      description: tests/lib/resolve-ecc-root.test.js at the pinned upstream revision.
    sources/tests/lib/resolve-formatter.test.js.txt:
      type: example
      description: tests/lib/resolve-formatter.test.js at the pinned upstream revision.
    sources/tests/lib/selective-install.test.js.txt:
      type: example
      description: tests/lib/selective-install.test.js at the pinned upstream revision.
    sources/tests/lib/serialized-hook-wsl.test.js.txt:
      type: example
      description: tests/lib/serialized-hook-wsl.test.js at the pinned upstream revision.
    sources/tests/lib/session-adapters-codex.test.js.txt:
      type: example
      description: tests/lib/session-adapters-codex.test.js at the pinned upstream revision.
    sources/tests/lib/session-adapters-opencode.test.js.txt:
      type: example
      description: tests/lib/session-adapters-opencode.test.js at the pinned upstream
        revision.
    sources/tests/lib/session-adapters.test.js.txt:
      type: example
      description: tests/lib/session-adapters.test.js at the pinned upstream revision.
    sources/tests/lib/session-aliases-concurrency.test.js.txt:
      type: example
      description: tests/lib/session-aliases-concurrency.test.js at the pinned
        upstream revision.
    sources/tests/lib/session-aliases-own-keys.test.js.txt:
      type: example
      description: tests/lib/session-aliases-own-keys.test.js at the pinned upstream
        revision.
    sources/tests/lib/session-aliases-read.test.js.txt:
      type: example
      description: tests/lib/session-aliases-read.test.js at the pinned upstream revision.
    sources/tests/lib/session-aliases.test.js.txt:
      type: example
      description: tests/lib/session-aliases.test.js at the pinned upstream revision.
    sources/tests/lib/session-bridge.test.js.txt:
      type: example
      description: tests/lib/session-bridge.test.js at the pinned upstream revision.
    sources/tests/lib/session-cost-snapshot.test.js.txt:
      type: example
      description: tests/lib/session-cost-snapshot.test.js at the pinned upstream revision.
    sources/tests/lib/session-id-collisions.test.js.txt:
      type: example
      description: tests/lib/session-id-collisions.test.js at the pinned upstream revision.
    sources/tests/lib/session-manager-lookup.test.js.txt:
      type: example
      description: tests/lib/session-manager-lookup.test.js at the pinned upstream revision.
    sources/tests/lib/session-manager.test.js.txt:
      type: example
      description: tests/lib/session-manager.test.js at the pinned upstream revision.
    sources/tests/lib/session-recording-atomic.test.js.txt:
      type: example
      description: tests/lib/session-recording-atomic.test.js at the pinned upstream
        revision.
    sources/tests/lib/setup-readline-cancellation.test.js.txt:
      type: example
      description: tests/lib/setup-readline-cancellation.test.js at the pinned
        upstream revision.
    sources/tests/lib/shell-split.test.js.txt:
      type: example
      description: tests/lib/shell-split.test.js at the pinned upstream revision.
    sources/tests/lib/shell-substitution.test.js.txt:
      type: example
      description: tests/lib/shell-substitution.test.js at the pinned upstream revision.
    sources/tests/lib/skill-dashboard.test.js.txt:
      type: example
      description: tests/lib/skill-dashboard.test.js at the pinned upstream revision.
    sources/tests/lib/skill-evolution-storage.test.js.txt:
      type: example
      description: tests/lib/skill-evolution-storage.test.js at the pinned upstream
        revision.
    sources/tests/lib/skill-evolution.test.js.txt:
      type: example
      description: tests/lib/skill-evolution.test.js at the pinned upstream revision.
    sources/tests/lib/skill-improvement.test.js.txt:
      type: example
      description: tests/lib/skill-improvement.test.js at the pinned upstream revision.
    sources/tests/lib/skill-tracker-concurrency.test.js.txt:
      type: example
      description: tests/lib/skill-tracker-concurrency.test.js at the pinned upstream
        revision.
    sources/tests/lib/skill-tracker-timestamps.test.js.txt:
      type: example
      description: tests/lib/skill-tracker-timestamps.test.js at the pinned upstream
        revision.
    sources/tests/lib/state-store-concurrency.test.js.txt:
      type: example
      description: tests/lib/state-store-concurrency.test.js at the pinned upstream
        revision.
    sources/tests/lib/state-store-persistence.test.js.txt:
      type: example
      description: tests/lib/state-store-persistence.test.js at the pinned upstream
        revision.
    sources/tests/lib/state-store-read-cache.test.js.txt:
      type: example
      description: tests/lib/state-store-read-cache.test.js at the pinned upstream revision.
    sources/tests/lib/state-store.test.js.txt:
      type: example
      description: tests/lib/state-store.test.js at the pinned upstream revision.
    sources/tests/lib/statusline-render.test.js.txt:
      type: example
      description: tests/lib/statusline-render.test.js at the pinned upstream revision.
    sources/tests/lib/terminal-spinner.test.js.txt:
      type: example
      description: tests/lib/terminal-spinner.test.js at the pinned upstream revision.
    sources/tests/lib/terminal-welcome.test.js.txt:
      type: example
      description: tests/lib/terminal-welcome.test.js at the pinned upstream revision.
    sources/tests/lib/tmux-worktree-orchestrator.test.js.txt:
      type: example
      description: tests/lib/tmux-worktree-orchestrator.test.js at the pinned upstream
        revision.
    sources/tests/lib/ui-canvas-delivery.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-delivery.test.js at the pinned upstream revision.
    sources/tests/lib/ui-canvas-feedback.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-feedback.test.js at the pinned upstream revision.
    sources/tests/lib/ui-canvas-fields.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-fields.test.js at the pinned upstream revision.
    sources/tests/lib/ui-canvas-legacy-transitions.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-legacy-transitions.test.js at the pinned
        upstream revision.
    sources/tests/lib/ui-canvas-server-routes.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-server-routes.test.js at the pinned upstream
        revision.
    sources/tests/lib/ui-canvas-state-immutable.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-state-immutable.test.js at the pinned upstream
        revision.
    sources/tests/lib/ui-canvas-ui.test.js.txt:
      type: example
      description: tests/lib/ui-canvas-ui.test.js at the pinned upstream revision.
    sources/tests/lib/utils.test.js.txt:
      type: example
      description: tests/lib/utils.test.js at the pinned upstream revision.
    sources/tests/lib/windows-bash.test.js.txt:
      type: example
      description: tests/lib/windows-bash.test.js at the pinned upstream revision.
    sources/tests/lib/windows-test-env.test.js.txt:
      type: example
      description: tests/lib/windows-test-env.test.js at the pinned upstream revision.
    sources/tests/lib/work-item-runner.test.js.txt:
      type: example
      description: tests/lib/work-item-runner.test.js at the pinned upstream revision.
    sources/tests/lib/work-item-verification.test.js.txt:
      type: example
      description: tests/lib/work-item-verification.test.js at the pinned upstream revision.
    sources/tests/lib/worktree-lifecycle.test.js.txt:
      type: example
      description: tests/lib/worktree-lifecycle.test.js at the pinned upstream revision.
    sources/tests/opencode-agent-conversion.test.js.txt:
      type: example
      description: tests/opencode-agent-conversion.test.js at the pinned upstream revision.
    sources/tests/opencode-config.test.js.txt:
      type: example
      description: tests/opencode-config.test.js at the pinned upstream revision.
    sources/tests/opencode-plugin-hooks.test.js.txt:
      type: example
      description: tests/opencode-plugin-hooks.test.js at the pinned upstream revision.
    sources/tests/opencode-plugin-loader-contract.test.js.txt:
      type: example
      description: tests/opencode-plugin-loader-contract.test.js at the pinned
        upstream revision.
    sources/tests/opencode-review-agents.test.js.txt:
      type: example
      description: tests/opencode-review-agents.test.js at the pinned upstream revision.
    sources/tests/opencode-tools.test.js.txt:
      type: example
      description: tests/opencode-tools.test.js at the pinned upstream revision.
    sources/tests/pi/agent-convert.test.js.txt:
      type: example
      description: tests/pi/agent-convert.test.js at the pinned upstream revision.
    sources/tests/pi/agent-emit.test.js.txt:
      type: example
      description: tests/pi/agent-emit.test.js at the pinned upstream revision.
    sources/tests/pi/agent-ir.test.js.txt:
      type: example
      description: tests/pi/agent-ir.test.js at the pinned upstream revision.
    sources/tests/pi/pi-extension-adapter.test.js.txt:
      type: example
      description: tests/pi/pi-extension-adapter.test.js at the pinned upstream revision.
    sources/tests/pi/pi-hook-runtime.test.js.txt:
      type: example
      description: tests/pi/pi-hook-runtime.test.js at the pinned upstream revision.
    sources/tests/pi/pi-package-manifest.test.js.txt:
      type: example
      description: tests/pi/pi-package-manifest.test.js at the pinned upstream revision.
    sources/tests/plugin-manifest.test.js.txt:
      type: example
      description: tests/plugin-manifest.test.js at the pinned upstream revision.
    sources/tests/qoder-plugin.test.js.txt:
      type: example
      description: tests/qoder-plugin.test.js at the pinned upstream revision.
    sources/tests/run-all.js.txt:
      type: example
      description: tests/run-all.js at the pinned upstream revision.
    sources/tests/scripts/antigravity-hook-bridge.test.js.txt:
      type: example
      description: tests/scripts/antigravity-hook-bridge.test.js at the pinned
        upstream revision.
    sources/tests/scripts/antigravity-hook-policy.test.js.txt:
      type: example
      description: tests/scripts/antigravity-hook-policy.test.js at the pinned
        upstream revision.
    sources/tests/scripts/antigravity-native-plugin.test.js.txt:
      type: example
      description: tests/scripts/antigravity-native-plugin.test.js at the pinned
        upstream revision.
    sources/tests/scripts/astra-review.test.js.txt:
      type: example
      description: tests/scripts/astra-review.test.js at the pinned upstream revision.
    sources/tests/scripts/auto-update-signal.test.js.txt:
      type: example
      description: tests/scripts/auto-update-signal.test.js at the pinned upstream revision.
    sources/tests/scripts/auto-update.test.js.txt:
      type: example
      description: tests/scripts/auto-update.test.js at the pinned upstream revision.
    sources/tests/scripts/build-opencode.test.js.txt:
      type: example
      description: tests/scripts/build-opencode.test.js at the pinned upstream revision.
    sources/tests/scripts/build-pi-core.test.js.txt:
      type: example
      description: tests/scripts/build-pi-core.test.js at the pinned upstream revision.
    sources/tests/scripts/catalog.test.js.txt:
      type: example
      description: tests/scripts/catalog.test.js at the pinned upstream revision.
    sources/tests/scripts/check-unicode-safety.test.js.txt:
      type: example
      description: tests/scripts/check-unicode-safety.test.js at the pinned upstream
        revision.
    sources/tests/scripts/claw.test.js.txt:
      type: example
      description: tests/scripts/claw.test.js at the pinned upstream revision.
    sources/tests/scripts/command-runtime.test.js.txt:
      type: example
      description: tests/scripts/command-runtime.test.js at the pinned upstream revision.
    sources/tests/scripts/consult.test.js.txt:
      type: example
      description: tests/scripts/consult.test.js at the pinned upstream revision.
    sources/tests/scripts/control-pane.test.js.txt:
      type: example
      description: tests/scripts/control-pane.test.js at the pinned upstream revision.
    sources/tests/scripts/coordination-goals.test.js.txt:
      type: example
      description: tests/scripts/coordination-goals.test.js at the pinned upstream revision.
    sources/tests/scripts/coordination-inventory.test.js.txt:
      type: example
      description: tests/scripts/coordination-inventory.test.js at the pinned upstream
        revision.
    sources/tests/scripts/council-multi-model.test.js.txt:
      type: example
      description: tests/scripts/council-multi-model.test.js at the pinned upstream
        revision.
    sources/tests/scripts/dashboard-web.test.js.txt:
      type: example
      description: tests/scripts/dashboard-web.test.js at the pinned upstream revision.
    sources/tests/scripts/discussion-audit.test.js.txt:
      type: example
      description: tests/scripts/discussion-audit.test.js at the pinned upstream revision.
    sources/tests/scripts/doctor.test.js.txt:
      type: example
      description: tests/scripts/doctor.test.js at the pinned upstream revision.
    sources/tests/scripts/dsh-generate-hooks-config.test.js.txt:
      type: example
      description: tests/scripts/dsh-generate-hooks-config.test.js at the pinned
        upstream revision.
    sources/tests/scripts/ecc-dashboard.test.js.txt:
      type: example
      description: tests/scripts/ecc-dashboard.test.js at the pinned upstream revision.
    sources/tests/scripts/ecc-universal-bin.test.js.txt:
      type: example
      description: tests/scripts/ecc-universal-bin.test.js at the pinned upstream revision.
    sources/tests/scripts/ecc.test.js.txt:
      type: example
      description: tests/scripts/ecc.test.js at the pinned upstream revision.
    sources/tests/scripts/eval-harness-package.test.js.txt:
      type: example
      description: tests/scripts/eval-harness-package.test.js at the pinned upstream
        revision.
    sources/tests/scripts/feedback.test.js.txt:
      type: example
      description: tests/scripts/feedback.test.js at the pinned upstream revision.
    sources/tests/scripts/gemini-adapt-agents.test.js.txt:
      type: example
      description: tests/scripts/gemini-adapt-agents.test.js at the pinned upstream
        revision.
    sources/tests/scripts/generate-skill-triggers.test.js.txt:
      type: example
      description: tests/scripts/generate-skill-triggers.test.js at the pinned
        upstream revision.
    sources/tests/scripts/github-coordination.test.js.txt:
      type: example
      description: tests/scripts/github-coordination.test.js at the pinned upstream
        revision.
    sources/tests/scripts/harness-audit-consumer-boundary.test.js.txt:
      type: example
      description: tests/scripts/harness-audit-consumer-boundary.test.js at the pinned
        upstream revision.
    sources/tests/scripts/harness-audit.test.js.txt:
      type: example
      description: tests/scripts/harness-audit.test.js at the pinned upstream revision.
    sources/tests/scripts/install-apply.test.js.txt:
      type: example
      description: tests/scripts/install-apply.test.js at the pinned upstream revision.
    sources/tests/scripts/install-dry-run.test.js.txt:
      type: example
      description: tests/scripts/install-dry-run.test.js at the pinned upstream revision.
    sources/tests/scripts/install-guided-global-dry-run.test.js.txt:
      type: example
      description: tests/scripts/install-guided-global-dry-run.test.js at the pinned
        upstream revision.
    sources/tests/scripts/install-guided.test.js.txt:
      type: example
      description: tests/scripts/install-guided.test.js at the pinned upstream revision.
    sources/tests/scripts/install-plan.test.js.txt:
      type: example
      description: tests/scripts/install-plan.test.js at the pinned upstream revision.
    sources/tests/scripts/install-ps1.test.js.txt:
      type: example
      description: tests/scripts/install-ps1.test.js at the pinned upstream revision.
    sources/tests/scripts/install-readme-clarity.test.js.txt:
      type: example
      description: tests/scripts/install-readme-clarity.test.js at the pinned upstream
        revision.
    sources/tests/scripts/install-sh.test.js.txt:
      type: example
      description: tests/scripts/install-sh.test.js at the pinned upstream revision.
    sources/tests/scripts/ito-cli-bridge.test.js.txt:
      type: example
      description: tests/scripts/ito-cli-bridge.test.js at the pinned upstream revision.
    sources/tests/scripts/ito-compute-sponsor.test.js.txt:
      type: example
      description: tests/scripts/ito-compute-sponsor.test.js at the pinned upstream
        revision.
    sources/tests/scripts/list-installed.test.js.txt:
      type: example
      description: tests/scripts/list-installed.test.js at the pinned upstream revision.
    sources/tests/scripts/loop-status.test.js.txt:
      type: example
      description: tests/scripts/loop-status.test.js at the pinned upstream revision.
    sources/tests/scripts/manual-claude-namespace.test.js.txt:
      type: example
      description: tests/scripts/manual-claude-namespace.test.js at the pinned
        upstream revision.
    sources/tests/scripts/manual-hook-install-docs.test.js.txt:
      type: example
      description: tests/scripts/manual-hook-install-docs.test.js at the pinned
        upstream revision.
    sources/tests/scripts/npm-publish-surface.test.js.txt:
      type: example
      description: tests/scripts/npm-publish-surface.test.js at the pinned upstream
        revision.
    sources/tests/scripts/observability-readiness.test.js.txt:
      type: example
      description: tests/scripts/observability-readiness.test.js at the pinned
        upstream revision.
    sources/tests/scripts/openclaw-persona-forge-gacha.test.js.txt:
      type: example
      description: tests/scripts/openclaw-persona-forge-gacha.test.js at the pinned
        upstream revision.
    sources/tests/scripts/opencode-modular-telemetry.test.js.txt:
      type: example
      description: tests/scripts/opencode-modular-telemetry.test.js at the pinned
        upstream revision.
    sources/tests/scripts/operator-readiness-dashboard.test.js.txt:
      type: example
      description: tests/scripts/operator-readiness-dashboard.test.js at the pinned
        upstream revision.
    sources/tests/scripts/orchestrate-codex-worker.test.js.txt:
      type: example
      description: tests/scripts/orchestrate-codex-worker.test.js at the pinned
        upstream revision.
    sources/tests/scripts/orchestration-status.test.js.txt:
      type: example
      description: tests/scripts/orchestration-status.test.js at the pinned upstream
        revision.
    sources/tests/scripts/ownership-guard.test.js.txt:
      type: example
      description: tests/scripts/ownership-guard.test.js at the pinned upstream revision.
    sources/tests/scripts/plan-canvas.test.js.txt:
      type: example
      description: tests/scripts/plan-canvas.test.js at the pinned upstream revision.
    sources/tests/scripts/platform-audit.test.js.txt:
      type: example
      description: tests/scripts/platform-audit.test.js at the pinned upstream revision.
    sources/tests/scripts/plugin-install-without-node-modules.test.js.txt:
      type: example
      description: tests/scripts/plugin-install-without-node-modules.test.js at the
        pinned upstream revision.
    sources/tests/scripts/post-bash-command-log-concurrency.test.js.txt:
      type: example
      description: tests/scripts/post-bash-command-log-concurrency.test.js at the
        pinned upstream revision.
    sources/tests/scripts/post-bash-command-log.test.js.txt:
      type: example
      description: tests/scripts/post-bash-command-log.test.js at the pinned upstream
        revision.
    sources/tests/scripts/preview-pack-smoke.test.js.txt:
      type: example
      description: tests/scripts/preview-pack-smoke.test.js at the pinned upstream revision.
    sources/tests/scripts/profile-carrier.test.js.txt:
      type: example
      description: tests/scripts/profile-carrier.test.js at the pinned upstream revision.
    sources/tests/scripts/profile-interactive.test.js.txt:
      type: example
      description: tests/scripts/profile-interactive.test.js at the pinned upstream
        revision.
    sources/tests/scripts/profile-selection.test.js.txt:
      type: example
      description: tests/scripts/profile-selection.test.js at the pinned upstream revision.
    sources/tests/scripts/profile.test.js.txt:
      type: example
      description: tests/scripts/profile.test.js at the pinned upstream revision.
    sources/tests/scripts/qwen-adapt-agents.test.js.txt:
      type: example
      description: tests/scripts/qwen-adapt-agents.test.js at the pinned upstream revision.
    sources/tests/scripts/release-announce.test.js.txt:
      type: example
      description: tests/scripts/release-announce.test.js at the pinned upstream revision.
    sources/tests/scripts/release-approval-gate.test.js.txt:
      type: example
      description: tests/scripts/release-approval-gate.test.js at the pinned upstream
        revision.
    sources/tests/scripts/release-heading.test.js.txt:
      type: example
      description: tests/scripts/release-heading.test.js at the pinned upstream revision.
    sources/tests/scripts/release-publish.test.js.txt:
      type: example
      description: tests/scripts/release-publish.test.js at the pinned upstream revision.
    sources/tests/scripts/release-video-suite.test.js.txt:
      type: example
      description: tests/scripts/release-video-suite.test.js at the pinned upstream
        revision.
    sources/tests/scripts/release.test.js.txt:
      type: example
      description: tests/scripts/release.test.js at the pinned upstream revision.
    sources/tests/scripts/repair.test.js.txt:
      type: example
      description: tests/scripts/repair.test.js at the pinned upstream revision.
    sources/tests/scripts/session-inspect.test.js.txt:
      type: example
      description: tests/scripts/session-inspect.test.js at the pinned upstream revision.
    sources/tests/scripts/sessions-cli.test.js.txt:
      type: example
      description: tests/scripts/sessions-cli.test.js at the pinned upstream revision.
    sources/tests/scripts/setup-options.test.js.txt:
      type: example
      description: tests/scripts/setup-options.test.js at the pinned upstream revision.
    sources/tests/scripts/setup-package-manager.test.js.txt:
      type: example
      description: tests/scripts/setup-package-manager.test.js at the pinned upstream
        revision.
    sources/tests/scripts/setup.test.js.txt:
      type: example
      description: tests/scripts/setup.test.js at the pinned upstream revision.
    sources/tests/scripts/skill-create-output.test.js.txt:
      type: example
      description: tests/scripts/skill-create-output.test.js at the pinned upstream
        revision.
    sources/tests/scripts/skill-stocktake-discovery.test.js.txt:
      type: example
      description: tests/scripts/skill-stocktake-discovery.test.js at the pinned
        upstream revision.
    sources/tests/scripts/skill-stocktake-save-results.test.js.txt:
      type: example
      description: tests/scripts/skill-stocktake-save-results.test.js at the pinned
        upstream revision.
    sources/tests/scripts/skills-health-missing-lib.test.js.txt:
      type: example
      description: tests/scripts/skills-health-missing-lib.test.js at the pinned
        upstream revision.
    sources/tests/scripts/sync-ecc-to-codex.test.js.txt:
      type: example
      description: tests/scripts/sync-ecc-to-codex.test.js at the pinned upstream revision.
    sources/tests/scripts/trae-install.test.js.txt:
      type: example
      description: tests/scripts/trae-install.test.js at the pinned upstream revision.
    sources/tests/scripts/ui-canvas-ack.test.js.txt:
      type: example
      description: tests/scripts/ui-canvas-ack.test.js at the pinned upstream revision.
    sources/tests/scripts/ui-canvas-numeric-replay.test.js.txt:
      type: example
      description: tests/scripts/ui-canvas-numeric-replay.test.js at the pinned
        upstream revision.
    sources/tests/scripts/ui-canvas-replay-validation.test.js.txt:
      type: example
      description: tests/scripts/ui-canvas-replay-validation.test.js at the pinned
        upstream revision.
    sources/tests/scripts/ui-canvas.test.js.txt:
      type: example
      description: tests/scripts/ui-canvas.test.js at the pinned upstream revision.
    sources/tests/scripts/uninstall.test.js.txt:
      type: example
      description: tests/scripts/uninstall.test.js at the pinned upstream revision.
    sources/tests/scripts/validate-carrier-closure.test.js.txt:
      type: example
      description: tests/scripts/validate-carrier-closure.test.js at the pinned
        upstream revision.
    sources/tests/scripts/welcome.test.js.txt:
      type: example
      description: tests/scripts/welcome.test.js at the pinned upstream revision.
    sources/tests/scripts/work-items-github.test.js.txt:
      type: example
      description: tests/scripts/work-items-github.test.js at the pinned upstream revision.
    sources/tests/scripts/work-items-identity.test.js.txt:
      type: example
      description: tests/scripts/work-items-identity.test.js at the pinned upstream
        revision.
    sources/tests/scripts/work-items.test.js.txt:
      type: example
      description: tests/scripts/work-items.test.js at the pinned upstream revision.
    sources/tests/security/rag-pipeline-reviewer-boundaries.test.js.txt:
      type: example
      description: tests/security/rag-pipeline-reviewer-boundaries.test.js at the
        pinned upstream revision.
    sources/tests/skills/build-agreement.test.js.txt:
      type: example
      description: tests/skills/build-agreement.test.js at the pinned upstream revision.
    sources/tests/skills/ck-forget.test.js.txt:
      type: example
      description: tests/skills/ck-forget.test.js at the pinned upstream revision.
    sources/tests/skills/ck-init.test.js.txt:
      type: example
      description: tests/skills/ck-init.test.js at the pinned upstream revision.
    sources/tests/skills/ck-migrate.test.js.txt:
      type: example
      description: tests/skills/ck-migrate.test.js at the pinned upstream revision.
    sources/tests/skills/ck-paths.test.js.txt:
      type: example
      description: tests/skills/ck-paths.test.js at the pinned upstream revision.
    sources/tests/skills/context-budget.test.js.txt:
      type: example
      description: tests/skills/context-budget.test.js at the pinned upstream revision.
    sources/tests/skills/delivery-gate-quality-gate.test.js.txt:
      type: example
      description: tests/skills/delivery-gate-quality-gate.test.js at the pinned
        upstream revision.
    sources/tests/skills/desk-pattern-skills.test.js.txt:
      type: example
      description: tests/skills/desk-pattern-skills.test.js at the pinned upstream revision.
    sources/tests/skills/django-celery.test.js.txt:
      type: example
      description: tests/skills/django-celery.test.js at the pinned upstream revision.
    sources/tests/skills/docker-patterns.test.js.txt:
      type: example
      description: tests/skills/docker-patterns.test.js at the pinned upstream revision.
    sources/tests/skills/docs-governance.test.js.txt:
      type: example
      description: tests/skills/docs-governance.test.js at the pinned upstream revision.
    sources/tests/skills/frontend-design-direction.test.js.txt:
      type: example
      description: tests/skills/frontend-design-direction.test.js at the pinned
        upstream revision.
    sources/tests/skills/frontend-slides-export-pdf.test.js.txt:
      type: example
      description: tests/skills/frontend-slides-export-pdf.test.js at the pinned
        upstream revision.
    sources/tests/skills/intent-driven-development.test.js.txt:
      type: example
      description: tests/skills/intent-driven-development.test.js at the pinned
        upstream revision.
    sources/tests/skills/mcp-dependency-review.test.js.txt:
      type: example
      description: tests/skills/mcp-dependency-review.test.js at the pinned upstream
        revision.
    sources/tests/skills/module-governance.test.js.txt:
      type: example
      description: tests/skills/module-governance.test.js at the pinned upstream revision.
    sources/tests/skills/opensource-forker-history.test.js.txt:
      type: example
      description: tests/skills/opensource-forker-history.test.js at the pinned
        upstream revision.
    sources/tests/skills/opensource-pipeline-publish-guard.test.js.txt:
      type: example
      description: tests/skills/opensource-pipeline-publish-guard.test.js at the
        pinned upstream revision.
    sources/tests/skills/plan-orchestrate-registry.test.js.txt:
      type: example
      description: tests/skills/plan-orchestrate-registry.test.js at the pinned
        upstream revision.
    sources/tests/skills/plugin-root-invocations.test.js.txt:
      type: example
      description: tests/skills/plugin-root-invocations.test.js at the pinned upstream
        revision.
    sources/tests/skills/prompt-caching-strategy.test.js.txt:
      type: example
      description: tests/skills/prompt-caching-strategy.test.js at the pinned upstream
        revision.
    sources/tests/skills/rails-security.test.js.txt:
      type: example
      description: tests/skills/rails-security.test.js at the pinned upstream revision.
    sources/tests/skills/repo-scan-install.test.js.txt:
      type: example
      description: tests/skills/repo-scan-install.test.js at the pinned upstream revision.
    sources/tests/skills/sanitizer-unreadable.test.js.txt:
      type: example
      description: tests/skills/sanitizer-unreadable.test.js at the pinned upstream
        revision.
    sources/tests/skills/terminal-opener.test.js.txt:
      type: example
      description: tests/skills/terminal-opener.test.js at the pinned upstream revision.
    sources/tests/skills/test_approval_delivery_claims.py.txt:
      type: example
      description: tests/skills/test_approval_delivery_claims.py at the pinned
        upstream revision.
    sources/tests/skills/typescript-patterns.test.js.txt:
      type: example
      description: tests/skills/typescript-patterns.test.js at the pinned upstream revision.
    sources/tests/skills/yoruba-localization.test.js.txt:
      type: example
      description: tests/skills/yoruba-localization.test.js at the pinned upstream revision.
    sources/tests/test_agent_self_evaluation.py.txt:
      type: example
      description: tests/test_agent_self_evaluation.py at the pinned upstream revision.
    sources/tests/test_astraflow_provider.py.txt:
      type: example
      description: tests/test_astraflow_provider.py at the pinned upstream revision.
    sources/tests/test_atlas_provider.py.txt:
      type: example
      description: tests/test_atlas_provider.py at the pinned upstream revision.
    sources/tests/test_builder.py.txt:
      type: example
      description: tests/test_builder.py at the pinned upstream revision.
    sources/tests/test_claude_provider.py.txt:
      type: example
      description: tests/test_claude_provider.py at the pinned upstream revision.
    sources/tests/test_docs_governance_audit.py.txt:
      type: example
      description: tests/test_docs_governance_audit.py at the pinned upstream revision.
    sources/tests/test_executor.py.txt:
      type: example
      description: tests/test_executor.py at the pinned upstream revision.
    sources/tests/test_invariant_runner.py.txt:
      type: example
      description: tests/test_invariant_runner.py at the pinned upstream revision.
    sources/tests/test_minimax_current_contract.py.txt:
      type: example
      description: tests/test_minimax_current_contract.py at the pinned upstream revision.
    sources/tests/test_minimax_provider.py.txt:
      type: example
      description: tests/test_minimax_provider.py at the pinned upstream revision.
    sources/tests/test_model_config.py.txt:
      type: example
      description: tests/test_model_config.py at the pinned upstream revision.
    sources/tests/test_ollama_usage.py.txt:
      type: example
      description: tests/test_ollama_usage.py at the pinned upstream revision.
    sources/tests/test_provider_http_status.py.txt:
      type: example
      description: tests/test_provider_http_status.py at the pinned upstream revision.
    sources/tests/test_provider_tools.py.txt:
      type: example
      description: tests/test_provider_tools.py at the pinned upstream revision.
    sources/tests/test_react_provider_lifecycle.py.txt:
      type: example
      description: tests/test_react_provider_lifecycle.py at the pinned upstream revision.
    sources/tests/test_react_provider_queue.py.txt:
      type: example
      description: tests/test_react_provider_queue.py at the pinned upstream revision.
    sources/tests/test_react_responsiveness.py.txt:
      type: example
      description: tests/test_react_responsiveness.py at the pinned upstream revision.
    sources/tests/test_reasoning.py.txt:
      type: example
      description: tests/test_reasoning.py at the pinned upstream revision.
    sources/tests/test_resolver.py.txt:
      type: example
      description: tests/test_resolver.py at the pinned upstream revision.
    sources/tests/test_selector.py.txt:
      type: example
      description: tests/test_selector.py at the pinned upstream revision.
    sources/tests/test_selector_workflows.py.txt:
      type: example
      description: tests/test_selector_workflows.py at the pinned upstream revision.
    sources/tests/test_taste_blender.py.txt:
      type: example
      description: tests/test_taste_blender.py at the pinned upstream revision.
    sources/tests/test_taste_mint3d.py.txt:
      type: example
      description: tests/test_taste_mint3d.py at the pinned upstream revision.
    sources/tests/test_taste_overlays.py.txt:
      type: example
      description: tests/test_taste_overlays.py at the pinned upstream revision.
    sources/tests/test_taste_pipeline.py.txt:
      type: example
      description: tests/test_taste_pipeline.py at the pinned upstream revision.
    sources/tests/test_taste_resolve.py.txt:
      type: example
      description: tests/test_taste_resolve.py at the pinned upstream revision.
    sources/tests/test_taste_transport.py.txt:
      type: example
      description: tests/test_taste_transport.py at the pinned upstream revision.
    sources/tests/test_taste_verify.py.txt:
      type: example
      description: tests/test_taste_verify.py at the pinned upstream revision.
    sources/tests/test_taste_workflow_graphs.py.txt:
      type: example
      description: tests/test_taste_workflow_graphs.py at the pinned upstream revision.
    sources/tests/test_templates.py.txt:
      type: example
      description: tests/test_templates.py at the pinned upstream revision.
    sources/tests/test_types.py.txt:
      type: example
      description: tests/test_types.py at the pinned upstream revision.
    sources/tests/test_videodb_ws_listener.py.txt:
      type: example
      description: tests/test_videodb_ws_listener.py at the pinned upstream revision.
    sources/yarn.lock.txt:
      type: dependency
      description: yarn.lock at the pinned upstream revision.
    sources/ecc2/src/tui/dashboard.rs.txt:
      type: script
      description: Rust terminal dashboard and operator workflow implementation
        retained as inert source.
      capabilities:
        - dashboard
        - terminal
        - queue
        - harness status
  omittedResources:
    - sourcePath: scaffolds/cursor/rules/ecc-agent-data-home.mdc
      reason: Resource type is outside the reviewed text and source formats.
    - sourcePath: scripts/codex-git-hooks/pre-commit
      reason: Resource type is outside the reviewed text and source formats.
    - sourcePath: scripts/codex-git-hooks/pre-push
      reason: Resource type is outside the reviewed text and source formats.
    - sourcePath: scripts/dev/gateguard-eval.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/dev/gateguard-latency.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/gateguard-report.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/hooks/gateguard-fact-force.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/hooks/gateguard-heredoc.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-change-profile.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-code-lexer.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-file-context.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-metrics.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-readonly-shell.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-search-evidence.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-search-filters.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-state.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-target-class.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: scripts/lib/gateguard-turn-scan.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/ci/gateguard-env-documented.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/docker/gateguard-effectiveness.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/docker/gateguard-intent.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-metrics/metrics.jsonl
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-metrics/metrics.jsonl.1
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/01-docs-heavy-session.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/02-scaffold-module.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/03-bugfix-after-scoped-search.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/04-cold-writes.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/05-exported-api-edits.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/06-internal-only-edits.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/07-data-handling-edits.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/08-comment-only-edits.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/09-sensitive-targets.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/10-subagent-edits.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/11-first-shell-commands.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/12-windows-paths.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/13-bypass-search-filters.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/14-bypass-turn-and-batch.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/15-bypass-siblings.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/16-cap-with-sensitive.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/17-bypass-comment-context.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/18-exported-members.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/19-notebook-edits.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/20-hard-linked-targets.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/fixtures/gateguard-scenarios/21-bypass-filter-forms.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/hooks/gateguard-batch-message.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/hooks/gateguard-fact-force.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/hooks/gateguard-metrics.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/hooks/gateguard-scenarios.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/hooks/governance-capture.test.js
      reason: Credential-pattern match held, including possible test placeholders.
    - sourcePath: tests/hooks/pre-bash-commit-quality.test.js
      reason: Credential-pattern match held, including possible test placeholders.
    - sourcePath: tests/hooks/session-activity-tracker-output.test.js
      reason: Credential-pattern match held, including possible test placeholders.
    - sourcePath: tests/lib/gateguard-change-profile.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-code-lexer.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-file-context.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-metrics.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-readonly-shell.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-search-evidence.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-search-filters.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-state.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-target-class.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/gateguard-turn-scan.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/lib/mcp-inventory.test.js
      reason: Credential-pattern match held, including possible test placeholders.
    - sourcePath: tests/scripts/codex-hooks.test.js
      reason: Credential-pattern match held, including possible test placeholders.
    - sourcePath: tests/scripts/gateguard-eval.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/scripts/gateguard-latency.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: tests/scripts/gateguard-report.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 326146379f01bb137c0a5d3c54770c1aa31076705c8b88a7f6b26a460f6221b2
  sources/VERSION.txt:
    sourcePath: VERSION
    mode: "100644"
    sha256: 4d66ce434c5ffb80f286227e918f77e14a9bc80e7bcc445353c02d484c33b699
  sources/ecc2/Cargo.lock.txt:
    sourcePath: ecc2/Cargo.lock
    mode: "100644"
    sha256: 307934fcecf94a288b0f58d20677bfff3f8f3d9d1e70f42e4091f6bc864ea92b
  sources/ecc2/Cargo.toml.txt:
    sourcePath: ecc2/Cargo.toml
    mode: "100644"
    sha256: 1741cfc62d550e448e488158f7b45f82965f06ff3cce79d2e8736dbd9486d77c
  sources/ecc2/README.md.txt:
    sourcePath: ecc2/README.md
    mode: "100644"
    sha256: faf4104bac23e1820081ded96a80adec857dcd6bad04eae3451aed1813640091
  sources/ecc2/rust-toolchain.toml.txt:
    sourcePath: ecc2/rust-toolchain.toml
    mode: "100644"
    sha256: 1a5d981240c176312c98b49623ad16d4236c58983348b1d9c35fdcfa2310ba39
  sources/ecc2/src/comms/mod.rs.txt:
    sourcePath: ecc2/src/comms/mod.rs
    mode: "100644"
    sha256: 1b070c32818d58790c8b13d8df0836f20e76a26758b7315f2b196b423f42b3f4
  sources/ecc2/src/config/mod.rs.txt:
    sourcePath: ecc2/src/config/mod.rs
    mode: "100644"
    sha256: 90fe967dd1381c9d1474168317e1c637027862e85e055fd43c2e4ce726c465e1
  sources/ecc2/src/harness_eval.rs.txt:
    sourcePath: ecc2/src/harness_eval.rs
    mode: "100644"
    sha256: 5535d6aa34dda9d8cc13ed45c0e91fb62c08e0404be150226d768ff9069dfec2
  sources/ecc2/src/main.rs.txt:
    sourcePath: ecc2/src/main.rs
    mode: "100644"
    sha256: 2a770f26fb07c7b68a1bc5101c483cd0c2d36fc0404b7c8da7164c1188c5284a
  sources/ecc2/src/notifications.rs.txt:
    sourcePath: ecc2/src/notifications.rs
    mode: "100644"
    sha256: fffba32b9317be71c0a66776fa72ea1bbf2e68a91679725e0fdb2dc1c58f656e
  sources/ecc2/src/observability/mod.rs.txt:
    sourcePath: ecc2/src/observability/mod.rs
    mode: "100644"
    sha256: 2886756a2967f312f400c9833443ebe1b8690ce4e236d2ad225c9602890841bc
  sources/ecc2/src/session/daemon.rs.txt:
    sourcePath: ecc2/src/session/daemon.rs
    mode: "100644"
    sha256: 44683fcaf1121061ea4e187bdd317b9b3c56e4cf55b6c95b199298aa53bd644b
  sources/ecc2/src/session/manager.rs.txt:
    sourcePath: ecc2/src/session/manager.rs
    mode: "100644"
    sha256: 76b134a58548f529b4bcdba6917b48f6161f4177b9f1c2ebc0eceb6e442a2c79
  sources/ecc2/src/session/mod.rs.txt:
    sourcePath: ecc2/src/session/mod.rs
    mode: "100644"
    sha256: a3311ba42b27b0db30d808dd102c120cc75e182c5a84776b816ef39cddc0d646
  sources/ecc2/src/session/output.rs.txt:
    sourcePath: ecc2/src/session/output.rs
    mode: "100644"
    sha256: 1645f1b8a1fa8bbfac231f5d71f80c178f769cd5e7e9084de52dd1cf22483037
  sources/ecc2/src/session/runtime.rs.txt:
    sourcePath: ecc2/src/session/runtime.rs
    mode: "100644"
    sha256: 66567d72cb54425c1c1a371d6a0634a008db165025c11248ab073ade95979196
  sources/ecc2/src/session/store.rs.txt:
    sourcePath: ecc2/src/session/store.rs
    mode: "100644"
    sha256: 0c0348224f548893d494cfa79c18e76e0a6dc5fbd734ba84e712959c5b5fd408
  sources/ecc2/src/tui/app.rs.txt:
    sourcePath: ecc2/src/tui/app.rs
    mode: "100644"
    sha256: 55b5123c773f0cbbb56a6eacb432b4401382c1ab3e76275a67ec8b126bba6bfc
  sources/ecc2/src/tui/mod.rs.txt:
    sourcePath: ecc2/src/tui/mod.rs
    mode: "100644"
    sha256: b17c77c19e5a03890750fb7874eb1847251ab6d41116135f7d5126d646413c54
  sources/ecc2/src/tui/widgets.rs.txt:
    sourcePath: ecc2/src/tui/widgets.rs
    mode: "100644"
    sha256: 8fed6989c9e3c38ea1c446fcba2c8714faa1fe2ce512d55a36eff9d957877e43
  sources/ecc2/src/worktree/mod.rs.txt:
    sourcePath: ecc2/src/worktree/mod.rs
    mode: "100644"
    sha256: e89a873ec474147d6eb20e43f87c4299f5deebc61d2db2922c6cfbc0cd215da3
  sources/eslint.config.js.txt:
    sourcePath: eslint.config.js
    mode: "100644"
    sha256: 9fee73fe4b90a568e28831c86cc5ecefe47b589aad11e83ead6480f8bd942bc2
  sources/package-lock.json.txt:
    sourcePath: package-lock.json
    mode: "100644"
    sha256: 80ec19a303ce5c88c583c326afff2af6ab05e19935a706ee21e1c5499750b448
  sources/package.json.txt:
    sourcePath: package.json
    mode: "100644"
    sha256: e41d365b920f0a96ecf7e97329f6c05c6671f54352ef362f9d8f87c9b6953646
  sources/pyproject.toml.txt:
    sourcePath: pyproject.toml
    mode: "100644"
    sha256: 02a1af9b3c8f98a06eb4e7d50bb6456faeb1170f046bd4fda65a09a69cf85a36
  sources/scaffolds/cursor/ecc-agent-data.json.txt:
    sourcePath: scaffolds/cursor/ecc-agent-data.json
    mode: "100644"
    sha256: fb417ea06975db51852d6faca8e3bde24f077df68345b4be26fb84ac31d07f8b
  sources/scaffolds/cursor/hooks.json.txt:
    sourcePath: scaffolds/cursor/hooks.json
    mode: "100644"
    sha256: 1f88aea215d19421762074f7a264a1cd64be73b51b933d2c9da6b27b865d3e12
  sources/schemas/agent.schema.json.txt:
    sourcePath: schemas/agent.schema.json
    mode: "100644"
    sha256: a020fa682fc01f26d6ca7879be7889ab48ebf3efc800227d5cdc126c9374de5f
  sources/schemas/capsule-envelope.schema.json.txt:
    sourcePath: schemas/capsule-envelope.schema.json
    mode: "100644"
    sha256: 82afdc65884ce8a633a5844fd10dd59e000b5b86c2cb06d06524bcb82c23f4a9
  sources/schemas/context-carrier.schema.json.txt:
    sourcePath: schemas/context-carrier.schema.json
    mode: "100644"
    sha256: f05f2a8a28420708bc6b9940b0b738110de17c45aa5923317b9279c8b2ead78c
  sources/schemas/context-pack-registry.schema.json.txt:
    sourcePath: schemas/context-pack-registry.schema.json
    mode: "100644"
    sha256: 552cb39b0d4ef317c250dfaa50bbaab233d50ed79a696c82612f82074012b58f
  sources/schemas/ecc-install-config.schema.json.txt:
    sourcePath: schemas/ecc-install-config.schema.json
    mode: "100644"
    sha256: a6ad2dd4eb34e5aee31e3f6f190046a7e13b9cc8c320c0616b44f10907517915
  sources/schemas/hooks-metadata.schema.json.txt:
    sourcePath: schemas/hooks-metadata.schema.json
    mode: "100644"
    sha256: 91fe0a993fa956202d1fc83ddc187fdc8221f7eb703e2fa5757063ee518850ec
  sources/schemas/hooks.schema.json.txt:
    sourcePath: schemas/hooks.schema.json
    mode: "100644"
    sha256: 10be479169ed75a0640a46ba14ccd9b2c76ce16bfbd29b851421407f4a62236e
  sources/schemas/install-components.schema.json.txt:
    sourcePath: schemas/install-components.schema.json
    mode: "100644"
    sha256: 91c783311623bc8ec1999c08ea9183e73b075ca3f98de6b8dd372d296180731b
  sources/schemas/install-modules.schema.json.txt:
    sourcePath: schemas/install-modules.schema.json
    mode: "100644"
    sha256: 7052e28207c68043cac5044c430af890a145b5f6d875dc1451df2c5d66356af7
  sources/schemas/install-profiles.schema.json.txt:
    sourcePath: schemas/install-profiles.schema.json
    mode: "100644"
    sha256: 190f29f52101cc536e6eb3d47e73c2744383e5bcad7e0f12f3b65a09367de279
  sources/schemas/install-state.schema.json.txt:
    sourcePath: schemas/install-state.schema.json
    mode: "100644"
    sha256: 363d8fc2a24693c8c70b8b9f5ae9f3d5356ba7b39ad9e3dffbe39ae3421afeaa
  sources/schemas/package-manager.schema.json.txt:
    sourcePath: schemas/package-manager.schema.json
    mode: "100644"
    sha256: e34096ad016af8f4b7b8625fcb38d65052c53b84fc6fa2b8e4f9b4331e3fee9f
  sources/schemas/plugin.schema.json.txt:
    sourcePath: schemas/plugin.schema.json
    mode: "100644"
    sha256: 7a7f3f889588c9425ef715cf0bd24307ac10aed4270e1683580b2c8cab726499
  sources/schemas/provenance.schema.json.txt:
    sourcePath: schemas/provenance.schema.json
    mode: "100644"
    sha256: e2a028b91199f90688cdb8e973624ecc47dee377d88b5d86d643ac5375bfdd4d
  sources/schemas/state-store.schema.json.txt:
    sourcePath: schemas/state-store.schema.json
    mode: "100644"
    sha256: 52d462b4ac87ce8634529e1f3ff464292436e518a3f77b93c611e6a2bcbab89b
  sources/scripts/agent-convert.js.txt:
    sourcePath: scripts/agent-convert.js
    mode: "100644"
    sha256: d74a3e21cf7edd3c8e7706da044e307d9c630ea5f1cdceb921480a97d2af6c38
  sources/scripts/antigravity/hook-bridge.js.txt:
    sourcePath: scripts/antigravity/hook-bridge.js
    mode: "100644"
    sha256: f6a23275d28f3e46828fc9115b599f77a8a08695fa66c813702d50146902434d
  sources/scripts/astra-review.js.txt:
    sourcePath: scripts/astra-review.js
    mode: "100644"
    sha256: be4b0b246fd8ecc2bbc33f3f4b574796a57287e7a777d45edc14a12972a57438
  sources/scripts/auto-update.js.txt:
    sourcePath: scripts/auto-update.js
    mode: "100644"
    sha256: e97450221286c973a34828f20eb5c31964f88feb8aef1aef79832c83e17b860d
  sources/scripts/build-opencode-agents.js.txt:
    sourcePath: scripts/build-opencode-agents.js
    mode: "100644"
    sha256: 7eb2678d71aa78cff4d0b5d00956ce078e199ed09260842673c50d0ca5b7a699
  sources/scripts/build-opencode.js.txt:
    sourcePath: scripts/build-opencode.js
    mode: "100644"
    sha256: c62b02a0a185c98e0d4eb57cf45246ef5ebc20118a8ed63e4121b44a97883a3a
  sources/scripts/build-pi-core.js.txt:
    sourcePath: scripts/build-pi-core.js
    mode: "100755"
    sha256: 95c662fee51ffb9d86bfd5a70857de240dc5d12fd7b7b8a14a81ecc5f31eddc7
  sources/scripts/catalog.js.txt:
    sourcePath: scripts/catalog.js
    mode: "100644"
    sha256: ede2801dce2abd2953f383df0146653182166f7e52b53b87b9c0f64ee4337c3d
  sources/scripts/ci/audit-closed-references.js.txt:
    sourcePath: scripts/ci/audit-closed-references.js
    mode: "100644"
    sha256: 38594ac7582c74dbbf4c7652c51307779ca956e138b9aac61911b112a84e7132
  sources/scripts/ci/catalog.js.txt:
    sourcePath: scripts/ci/catalog.js
    mode: "100644"
    sha256: 3c94e2dcb7fff40eb603f9aeca439295771bc2957e95bb7cdd138116596bfd64
  sources/scripts/ci/check-hooks-schema-keys.js.txt:
    sourcePath: scripts/ci/check-hooks-schema-keys.js
    mode: "100755"
    sha256: 0e856f65e03520cdf8b964ee7c53245c3f8ae30dad626184d07caa35a8d4aff4
  sources/scripts/ci/check-spec-freshness.js.txt:
    sourcePath: scripts/ci/check-spec-freshness.js
    mode: "100644"
    sha256: 5d7dc7bf08ffca97dc310300f650d1663af26b4e217a5d439428b67b28bd6e38
  sources/scripts/ci/check-unicode-safety.js.txt:
    sourcePath: scripts/ci/check-unicode-safety.js
    mode: "100644"
    sha256: 3d02cb033010678e3f23a15908508dcca89c339ff66c5b8f2d3aaa3468a0d464
  sources/scripts/ci/generate-command-registry.js.txt:
    sourcePath: scripts/ci/generate-command-registry.js
    mode: "100644"
    sha256: 3af61af72d60a9128ee701ebffcb2c9b06b9af48196131655efc91b41d5c0285
  sources/scripts/ci/issue-submission-guard.js.txt:
    sourcePath: scripts/ci/issue-submission-guard.js
    mode: "100644"
    sha256: 8581c2f32988e7929cd3b3a7c00da70efacbcd8a52e611e9cb310f9989ff7fa5
  sources/scripts/ci/pi-core-load-test.js.txt:
    sourcePath: scripts/ci/pi-core-load-test.js
    mode: "100755"
    sha256: 71f56de2e67b942d32984505ae45b9496349aeb6a8b9b77d0f9f176e9273ea3a
  sources/scripts/ci/pr-burst-guard.js.txt:
    sourcePath: scripts/ci/pr-burst-guard.js
    mode: "100644"
    sha256: e6fd274d9d98f1e0bec6ffb7955915ce7fa6923a5c78ccb233f19fdda557cc67
  sources/scripts/ci/scan-supply-chain-iocs.js.txt:
    sourcePath: scripts/ci/scan-supply-chain-iocs.js
    mode: "100755"
    sha256: 8e15f0374688698d97e1c374ad86b43fbacbc3691c98d26d0b10fb714adfd017
  sources/scripts/ci/skill-references.js.txt:
    sourcePath: scripts/ci/skill-references.js
    mode: "100644"
    sha256: 131d68a4929c15a82221038707a299ef3f182198975ae69b313e2ed9f9d4c8a1
  sources/scripts/ci/supply-chain-advisory-sources.js.txt:
    sourcePath: scripts/ci/supply-chain-advisory-sources.js
    mode: "100644"
    sha256: d996b66ff3f461014adbdb2d6f7ee61a01655ad185681fd53c750ec5e5667ba9
  sources/scripts/ci/validate-agents.js.txt:
    sourcePath: scripts/ci/validate-agents.js
    mode: "100644"
    sha256: fb691d2f12e2ce26fabb83a33ab08b4622dd9f6f7a6cd1a20598235fc9478f8e
  sources/scripts/ci/validate-carrier-closure.js.txt:
    sourcePath: scripts/ci/validate-carrier-closure.js
    mode: "100644"
    sha256: 64bafc8274fb25b20a4a7fb9713adfaae739cad36deeac6e0dc790d5a0107164
  sources/scripts/ci/validate-commands.js.txt:
    sourcePath: scripts/ci/validate-commands.js
    mode: "100644"
    sha256: 80695609810015df555a3e80a146ffbab351c50cae7deac040a15d418b35b216
  sources/scripts/ci/validate-grok-pin.js.txt:
    sourcePath: scripts/ci/validate-grok-pin.js
    mode: "100644"
    sha256: 2e8e5fe40db453e702ceac82707824038057dc92eb7007ba5763838dc79cd893
  sources/scripts/ci/validate-hooks.js.txt:
    sourcePath: scripts/ci/validate-hooks.js
    mode: "100644"
    sha256: c0adc20f2d32c186081873da418bac4447f03478ea6d803a2b2b9d657e9a77f6
  sources/scripts/ci/validate-install-manifests.js.txt:
    sourcePath: scripts/ci/validate-install-manifests.js
    mode: "100644"
    sha256: ad9baf92c51e8fc1cd4acd568a089b05531e547cf55e6f003bd806fbc5dd6733
  sources/scripts/ci/validate-no-personal-paths.js.txt:
    sourcePath: scripts/ci/validate-no-personal-paths.js
    mode: "100755"
    sha256: 4d0bfc417528772be739b88dba0cff1ada1d44ba3f0ba14f8df9e0a7655cb337
  sources/scripts/ci/validate-openspec-syntax.js.txt:
    sourcePath: scripts/ci/validate-openspec-syntax.js
    mode: "100644"
    sha256: 440073a2368b8b7e61534a8897ca8542bec3f114890995041d763efc1531c96d
  sources/scripts/ci/validate-rules.js.txt:
    sourcePath: scripts/ci/validate-rules.js
    mode: "100644"
    sha256: 341be401ccdf28a1479594e7f452985b9a55bd566178289af4292e395af882ed
  sources/scripts/ci/validate-skill-host-compat.js.txt:
    sourcePath: scripts/ci/validate-skill-host-compat.js
    mode: "100644"
    sha256: f2443ea0c60bf147c998e02ae7aa699d5a423052a826ef199a995ae562e23510
  sources/scripts/ci/validate-skills.js.txt:
    sourcePath: scripts/ci/validate-skills.js
    mode: "100644"
    sha256: ba8bc4d4cd793d6584b22ce6f753740970fe548c93be48b385faef44068ed148
  sources/scripts/ci/validate-workflow-security.js.txt:
    sourcePath: scripts/ci/validate-workflow-security.js
    mode: "100644"
    sha256: 6b4103303cd8b5ef1ee27fbf3884442bac266fcfa42045b768565af68f29d8d1
  sources/scripts/ci/verify-release-gates.js.txt:
    sourcePath: scripts/ci/verify-release-gates.js
    mode: "100644"
    sha256: e34eca29b312970a6624f0e34acd149f21715f818aa758dab8fcdf3bd2116e8f
  sources/scripts/claw.js.txt:
    sourcePath: scripts/claw.js
    mode: "100644"
    sha256: 67a2af5b67e9f058d39d7419cadcb9786674a97c9cbca742b7598414066afedd
  sources/scripts/codemaps/generate.ts.txt:
    sourcePath: scripts/codemaps/generate.ts
    mode: "100644"
    sha256: b117932eb1d339c6d5db89471222d429e95eeaef177a2e6095e5642243368047
  sources/scripts/codex/check-codex-global-state.sh.txt:
    sourcePath: scripts/codex/check-codex-global-state.sh
    mode: "100755"
    sha256: 043dfbbd02422ee6fef7f761614894f4d56bdb90354ccb3983fab75f93483018
  sources/scripts/codex/check-plugin-cache.js.txt:
    sourcePath: scripts/codex/check-plugin-cache.js
    mode: "100644"
    sha256: 68bf095ede5e423d26b483fa48bb2b727e6ae38f3de22e9f5c0f0838bc5a21d5
  sources/scripts/codex/install-global-git-hooks.sh.txt:
    sourcePath: scripts/codex/install-global-git-hooks.sh
    mode: "100755"
    sha256: c216694e67c9a44ce4331ea6db9d5b450417f5f68ce0855cbc8acf0cf9178eaf
  sources/scripts/codex/legacy-sync-state.js.txt:
    sourcePath: scripts/codex/legacy-sync-state.js
    mode: "100644"
    sha256: 0f73025c665cbfdf332fa55e8a27dc2c2d3d4ee0b013948b7b3483ede175b1c0
  sources/scripts/codex/merge-codex-config.js.txt:
    sourcePath: scripts/codex/merge-codex-config.js
    mode: "100644"
    sha256: 359495309e9e214b7dca0465d5148783aa5515f2736e1e160d22487693c05a29
  sources/scripts/codex/merge-mcp-config.js.txt:
    sourcePath: scripts/codex/merge-mcp-config.js
    mode: "100644"
    sha256: 5ca3b6a20c8cb993603c19153a17b46d2500c684b17d338da003ece4746d799e
  sources/scripts/config-health.py.txt:
    sourcePath: scripts/config-health.py
    mode: "100644"
    sha256: 81936e8726b29b829c1eae2725aab1a1ac30546b0aa15a3d250564b899bf7fb4
  sources/scripts/config_health_constants.py.txt:
    sourcePath: scripts/config_health_constants.py
    mode: "100644"
    sha256: b17063bef14d4279412868c601c53ad2947bc5e148d05f28c18276d8f97672ac
  sources/scripts/config_health_paths.py.txt:
    sourcePath: scripts/config_health_paths.py
    mode: "100644"
    sha256: 4b829c4210c9fecadd3a7fdcdc55b27f5426e7283ccd88bd888668bf5634d0ab
  sources/scripts/config_health_scan.py.txt:
    sourcePath: scripts/config_health_scan.py
    mode: "100644"
    sha256: 0113ca093774a2331ac8b2ebc1cc0fa440b5401428d398598caec249784ee011
  sources/scripts/consult.js.txt:
    sourcePath: scripts/consult.js
    mode: "100644"
    sha256: a22cc5f87b393a424d7b6246c510e3556ac06d9eae578a7d53b630f9e3e8ef7f
  sources/scripts/control-pane.js.txt:
    sourcePath: scripts/control-pane.js
    mode: "100755"
    sha256: a870aa12299d2ce8365ca1186429972bbf281581d597416dbaf7d038a94e823b
  sources/scripts/coordination-inventory.js.txt:
    sourcePath: scripts/coordination-inventory.js
    mode: "100644"
    sha256: 5990a646f6d4c8719789fbe9c88c1836df0db02f920b8cf9bba9b259023c6c59
  sources/scripts/dashboard-web.js.txt:
    sourcePath: scripts/dashboard-web.js
    mode: "100644"
    sha256: c7796c80f0cf9ce276e9840b87feeb421553478f80e92cd850804f4c5b7d8471
  sources/scripts/dev/generate-skill-triggers.js.txt:
    sourcePath: scripts/dev/generate-skill-triggers.js
    mode: "100644"
    sha256: 036c5eeb0364a76c2dcd8590876fb90b267222e6d4998b9a80cd1d0ea9e9b0d3
  sources/scripts/discord/announcement-core.mjs.txt:
    sourcePath: scripts/discord/announcement-core.mjs
    mode: "100644"
    sha256: 365ca1dbb3082a9efdc0ef68844d8a6134e80273cf8183e3fcdf86132ce2711d
  sources/scripts/discord/ecc-bot.mjs.txt:
    sourcePath: scripts/discord/ecc-bot.mjs
    mode: "100644"
    sha256: b775579050b90021692a69365f19311e6755908fe09558ca579d773aa39ca283
  sources/scripts/discord/register-commands.mjs.txt:
    sourcePath: scripts/discord/register-commands.mjs
    mode: "100644"
    sha256: d18cbaded3669f8c92fbe94b6c28d1ca264d5e7234d31a672c8f345d6d26eb05
  sources/scripts/discord/release-announce.mjs.txt:
    sourcePath: scripts/discord/release-announce.mjs
    mode: "100644"
    sha256: ca94152f9103576a41c76b8d548b268247788e190c0b600480c6407155898e7c
  sources/scripts/discussion-audit.js.txt:
    sourcePath: scripts/discussion-audit.js
    mode: "100644"
    sha256: da219b6d96a82c17c1b552733bb5624df0f42b088cb7b470af3d715786a09cce
  sources/scripts/doctor.js.txt:
    sourcePath: scripts/doctor.js
    mode: "100644"
    sha256: 4ec5a1c7fe9124ebeea5d3d939270a16b0974b789558a8a9cc313cf73ec70b6e
  sources/scripts/dsh/generate-hooks-config.js.txt:
    sourcePath: scripts/dsh/generate-hooks-config.js
    mode: "100644"
    sha256: 1a2251e834ac478e32b3ed55a4d8e2aeac929cf85fe0b13a95f7e9d4be9290ce
  sources/scripts/ecc.js.txt:
    sourcePath: scripts/ecc.js
    mode: "100755"
    sha256: 0031d5a40aad4dc2cdddaeed915dd7a6fecc6f333230a9957512178b8fc5fba1
  sources/scripts/eval-harness.js.txt:
    sourcePath: scripts/eval-harness.js
    mode: "100644"
    sha256: 1904d2c81c5401864d783be301034a26695ab7073d533663827876e35f020956
  sources/scripts/feedback.js.txt:
    sourcePath: scripts/feedback.js
    mode: "100644"
    sha256: f0cfdd94f5cff8860ccebcba44aec922a60952d30e76792f811180755876d634
  sources/scripts/gan-harness.sh.txt:
    sourcePath: scripts/gan-harness.sh
    mode: "100755"
    sha256: b2c702c1c442cbbf619bef132a3776828a2bf81dcec58bc8a6ea73715bd2aea8
  sources/scripts/gemini-adapt-agents.js.txt:
    sourcePath: scripts/gemini-adapt-agents.js
    mode: "100644"
    sha256: 1bbdd54d17eb81b0355e917e0b42e2b8057518fabfc63905da6c8ba5b065aec9
  sources/scripts/github-coordination.js.txt:
    sourcePath: scripts/github-coordination.js
    mode: "100644"
    sha256: 35ad5de2c702a9193d0fb3d376340fafa78998717b5ebcd87616384865727709
  sources/scripts/grok-install.js.txt:
    sourcePath: scripts/grok-install.js
    mode: "100644"
    sha256: 7b45c32b628b345460d84f8f48052994f76205c7603dee935428c5225386b321
  sources/scripts/harness-adapter-compliance.js.txt:
    sourcePath: scripts/harness-adapter-compliance.js
    mode: "100644"
    sha256: 922a18303ba17a288f63196e707924059c77bf8ace59ec53b1e1a697fcc59e1d
  sources/scripts/harness-audit.js.txt:
    sourcePath: scripts/harness-audit.js
    mode: "100644"
    sha256: 74135a2b114b06347037ac3821d97331a46217653beb660f8dc57b31e551d42c
  sources/scripts/hooks/antigravity-hook-bridge.js.txt:
    sourcePath: scripts/hooks/antigravity-hook-bridge.js
    mode: "100644"
    sha256: 29627cf353a5db9f4a490701b71fb0a62849a5c697debd3bce4f03a90bf24ca4
  sources/scripts/hooks/auto-tmux-dev.js.txt:
    sourcePath: scripts/hooks/auto-tmux-dev.js
    mode: "100755"
    sha256: e1d9d76ac7b62d2b2e76e2602a27b8b3ab2034e86b14c0687035f60badae8177
  sources/scripts/hooks/bash-hook-dispatcher.js.txt:
    sourcePath: scripts/hooks/bash-hook-dispatcher.js
    mode: "100644"
    sha256: 94586d9ed660a639a8df81e5dc902d0c7260254e8660bc54bd50cacb09e021ee
  sources/scripts/hooks/block-no-verify.js.txt:
    sourcePath: scripts/hooks/block-no-verify.js
    mode: "100644"
    sha256: 068b10ce0f345766554d0ef366daeb0761e6f9da9e3c78c6dff1469e34392a5e
  sources/scripts/hooks/check-console-log.js.txt:
    sourcePath: scripts/hooks/check-console-log.js
    mode: "100755"
    sha256: 909b2a1fb102142a445a88f67a51fa29192655438f79f0a972bcc73f1656c891
  sources/scripts/hooks/check-hook-enabled.js.txt:
    sourcePath: scripts/hooks/check-hook-enabled.js
    mode: "100755"
    sha256: 1a16c203727a1471c700c0adc44c67fb7c29e78db24b61a2a46e469fb41d5fba
  sources/scripts/hooks/config-protection.js.txt:
    sourcePath: scripts/hooks/config-protection.js
    mode: "100644"
    sha256: 9cfbc2b1fb09eecde1fc61419299eed91fa3bbbb71648226b73efd35754f65c1
  sources/scripts/hooks/context-gate.js.txt:
    sourcePath: scripts/hooks/context-gate.js
    mode: "100644"
    sha256: 68bebf06920e7715197d54a7fc19e567b05ae094867c477f753ec5eb94749c28
  sources/scripts/hooks/context-prompt-suggestions.js.txt:
    sourcePath: scripts/hooks/context-prompt-suggestions.js
    mode: "100644"
    sha256: c5b1ce6e06b632ff79a45f7f9ae9a5719eceacbed86537e4dc37ea4ece72edf9
  sources/scripts/hooks/cost-tracker.js.txt:
    sourcePath: scripts/hooks/cost-tracker.js
    mode: "100755"
    sha256: 327e40c8a973d64bb36cba9cdc96f3bed1d35781a14444fbc2ea7434f70021a8
  sources/scripts/hooks/cursor-session-env.js.txt:
    sourcePath: scripts/hooks/cursor-session-env.js
    mode: "100644"
    sha256: 7c64241f6be7abeb6e204eec2ace6ca9a519454a1f1d58d4a2b162cd7d6752de
  sources/scripts/hooks/design-quality-check.js.txt:
    sourcePath: scripts/hooks/design-quality-check.js
    mode: "100644"
    sha256: ffac3f7c2b226e68c808b7e23d515727e0db32e166ed14d25674dfa9a407be33
  sources/scripts/hooks/desktop-notify.js.txt:
    sourcePath: scripts/hooks/desktop-notify.js
    mode: "100644"
    sha256: 5375aab7ea5cefa29a340d1cddebd2d4c0984bf5031630f45e360c4f26f3c44c
  sources/scripts/hooks/doc-file-warning.js.txt:
    sourcePath: scripts/hooks/doc-file-warning.js
    mode: "100644"
    sha256: a91eea1e20c0affaf0460dd128afad46af5a0d71dc7f52d7e4b875c5607225d1
  sources/scripts/hooks/ecc-context-monitor.js.txt:
    sourcePath: scripts/hooks/ecc-context-monitor.js
    mode: "100644"
    sha256: c16277143bb7ec67d3e0235b82bc8b6b2cd498b08d2b3e6b311aa3e0387fd0fe
  sources/scripts/hooks/ecc-metrics-bridge.js.txt:
    sourcePath: scripts/hooks/ecc-metrics-bridge.js
    mode: "100644"
    sha256: a0ae0686636d345e8267f5c9c22b727ed3c8852bc7a2464cea3462a4f428ad82
  sources/scripts/hooks/ecc-statusline.js.txt:
    sourcePath: scripts/hooks/ecc-statusline.js
    mode: "100644"
    sha256: 5c74e6ca08c28793d88fc2bb9fd2c25760b56f93e8dd6bb1dccc32b0d9dadb9d
  sources/scripts/hooks/evaluate-session.js.txt:
    sourcePath: scripts/hooks/evaluate-session.js
    mode: "100644"
    sha256: e4b0ba613cd7045d1daba06bd2b2433579689fedb24c73c2d7f0a1d71cd49e26
  sources/scripts/hooks/governance-capture.js.txt:
    sourcePath: scripts/hooks/governance-capture.js
    mode: "100644"
    sha256: 06bb0cbba205f59a58fb2a8b1fc7f88b5f86ffacb4b79bb7dbf8d26fce606527
  sources/scripts/hooks/hook-input-limits.js.txt:
    sourcePath: scripts/hooks/hook-input-limits.js
    mode: "100644"
    sha256: abca331bfe8e4059dc54f9dfcf09bd6a68d023a9d807b7b4a6e96e505842e066
  sources/scripts/hooks/hook-input.js.txt:
    sourcePath: scripts/hooks/hook-input.js
    mode: "100644"
    sha256: 19d3a37507135542392c25820ccc25ce20dd7d52ea508d5b35c10262bb0bd125
  sources/scripts/hooks/hook-watchdog.js.txt:
    sourcePath: scripts/hooks/hook-watchdog.js
    mode: "100644"
    sha256: bc5e854df672971089288b12ad920988e0c933e3999b91d9a40f3576bd0bbca0
  sources/scripts/hooks/hookify-frontmatter.js.txt:
    sourcePath: scripts/hooks/hookify-frontmatter.js
    mode: "100644"
    sha256: 68a0b35ca141842b114143f205634b87e514e1380a1cc1cc63b4f1a969c9f95d
  sources/scripts/hooks/hookify-runtime.js.txt:
    sourcePath: scripts/hooks/hookify-runtime.js
    mode: "100644"
    sha256: ded7fc64176617ebf548af5191551ee16a4b99623ca1351624f614e5a0ddacec
  sources/scripts/hooks/insaits-security-monitor.py.txt:
    sourcePath: scripts/hooks/insaits-security-monitor.py
    mode: "100644"
    sha256: 44e701c596b4fb006ab46c4f82984d8616da47bebd4ae5fb51b5263e5955ce59
  sources/scripts/hooks/insaits-security-wrapper.js.txt:
    sourcePath: scripts/hooks/insaits-security-wrapper.js
    mode: "100644"
    sha256: 2090ee2cae5e6b35cf7c011b69cc99ef98f4f4a8eaf3c956493238729a0968f8
  sources/scripts/hooks/lib/shell-scan.js.txt:
    sourcePath: scripts/hooks/lib/shell-scan.js
    mode: "100644"
    sha256: ef42fdc12ece104a0f3017e5b632e800cf32d91b0e950c2e283580d18a98e552
  sources/scripts/hooks/lifecycle-hook-bootstrap.js.txt:
    sourcePath: scripts/hooks/lifecycle-hook-bootstrap.js
    mode: "100644"
    sha256: ee59182b56c4e7d0a6ccab3a6292c148df8b773a66de6f89df2530b4355fdb69
  sources/scripts/hooks/mcp-health-check.js.txt:
    sourcePath: scripts/hooks/mcp-health-check.js
    mode: "100644"
    sha256: 8a39aba8fc4984fdccda548e2543eaea61f9d67f253fba7837db20b60b0ce510
  sources/scripts/hooks/observe-runner.js.txt:
    sourcePath: scripts/hooks/observe-runner.js
    mode: "100644"
    sha256: 12a6cc569047400fa22f664df77a0eb97d5a4b873aa743119919fb7bdfda9e16
  sources/scripts/hooks/plan-canvas-pending.js.txt:
    sourcePath: scripts/hooks/plan-canvas-pending.js
    mode: "100644"
    sha256: 4d7c59d0e95a5054649a22df9415b1eb66e84550e8ca28d63c17214cd779cbbe
  sources/scripts/hooks/plan-canvas-sessions.js.txt:
    sourcePath: scripts/hooks/plan-canvas-sessions.js
    mode: "100644"
    sha256: 5a4e0864c7241044295c9f001990e3c53e8735c934e7298fef371a2eb55acc1a
  sources/scripts/hooks/plugin-hook-bootstrap.js.txt:
    sourcePath: scripts/hooks/plugin-hook-bootstrap.js
    mode: "100644"
    sha256: c1caf94b4eb7d3a86602bfd82251f01ed5e45d58a163f438f07a943401bf281a
  sources/scripts/hooks/post-bash-build-complete.js.txt:
    sourcePath: scripts/hooks/post-bash-build-complete.js
    mode: "100755"
    sha256: f47e296e4536ba71572c27b6611919d1b350bc1f2d293b1c1ddb2c7662e506b4
  sources/scripts/hooks/post-bash-command-log.js.txt:
    sourcePath: scripts/hooks/post-bash-command-log.js
    mode: "100644"
    sha256: b3bd3a2214b91e75dde5d391c9c8ee32c47e9a20fc40ccdf05b5efd3f15581e8
  sources/scripts/hooks/post-bash-dispatcher.js.txt:
    sourcePath: scripts/hooks/post-bash-dispatcher.js
    mode: "100644"
    sha256: bbcac5d8dbc983c0174455c624a98d66d9c54b13474409f9c0154d6d3567febe
  sources/scripts/hooks/post-bash-pr-created.js.txt:
    sourcePath: scripts/hooks/post-bash-pr-created.js
    mode: "100755"
    sha256: 291b09592685d151cb9f3b6cf67550f5178ee912b0042733552172adb57e873f
  sources/scripts/hooks/post-edit-accumulator.js.txt:
    sourcePath: scripts/hooks/post-edit-accumulator.js
    mode: "100644"
    sha256: 4aa4e53cc803c00b0d003d26642a17df052d3559a0fda274e5bf2fdc97847233
  sources/scripts/hooks/post-edit-console-warn.js.txt:
    sourcePath: scripts/hooks/post-edit-console-warn.js
    mode: "100644"
    sha256: de72d89dc4cedb4ba0ba799edacad79b69165ec9aac5be6d65950cd0cd3b5c2d
  sources/scripts/hooks/post-edit-format.js.txt:
    sourcePath: scripts/hooks/post-edit-format.js
    mode: "100644"
    sha256: dcbef388e282acbb1bd0b0437456e6f827a3410e6c18518710561011ba39fdb6
  sources/scripts/hooks/post-edit-typecheck.js.txt:
    sourcePath: scripts/hooks/post-edit-typecheck.js
    mode: "100644"
    sha256: ec751eb3d6e020613f61fb134beac4a5e3f3afcd14c840d8ac57f3f94d46223f
  sources/scripts/hooks/posttooluse-dispatcher.js.txt:
    sourcePath: scripts/hooks/posttooluse-dispatcher.js
    mode: "100644"
    sha256: bf37af48387af5fe1603c16e4245100ec63441e9d16ee29f698b7c4b91db77d2
  sources/scripts/hooks/pre-bash-commit-quality.js.txt:
    sourcePath: scripts/hooks/pre-bash-commit-quality.js
    mode: "100644"
    sha256: f1c460c4309e90f46ed71e90e80252f965260fbe1e29a17bb3e23eacba731437
  sources/scripts/hooks/pre-bash-dev-server-block.js.txt:
    sourcePath: scripts/hooks/pre-bash-dev-server-block.js
    mode: "100755"
    sha256: 3c3ef3bbdbabd6d21cdd989844ef6714f4bb2f065015a0e08c1f7eda5cf57779
  sources/scripts/hooks/pre-bash-dispatcher.js.txt:
    sourcePath: scripts/hooks/pre-bash-dispatcher.js
    mode: "100644"
    sha256: 5ddf5ec18c25272b5874f5fa5a19243ceb6fdf978b3c81fa04e337c59ed25716
  sources/scripts/hooks/pre-bash-git-push-reminder.js.txt:
    sourcePath: scripts/hooks/pre-bash-git-push-reminder.js
    mode: "100755"
    sha256: 171a7b03e588059aabab78cf64e10fa8170af112b1ceb6fa3d749df503c7fa72
  sources/scripts/hooks/pre-bash-tmux-reminder.js.txt:
    sourcePath: scripts/hooks/pre-bash-tmux-reminder.js
    mode: "100755"
    sha256: df1d631016eb98d0fd53787572d76ecc65be180f91e38f05adb76a964e824a4c
  sources/scripts/hooks/pre-compact.js.txt:
    sourcePath: scripts/hooks/pre-compact.js
    mode: "100644"
    sha256: 98eee132c60edc683066233b227e65f0a4e752683efe97384509577bbbfb8bd6
  sources/scripts/hooks/pre-write-doc-warn.js.txt:
    sourcePath: scripts/hooks/pre-write-doc-warn.js
    mode: "100644"
    sha256: 97c9f33bd4e7dac13d6ed27b551f25fa275a30448d32e626000c34c9c4329661
  sources/scripts/hooks/pretooluse-visible-output.js.txt:
    sourcePath: scripts/hooks/pretooluse-visible-output.js
    mode: "100644"
    sha256: 0508766aad2ff7540a717bacacc6e23e2452c65d75d0485039ec1a3eae7e6018
  sources/scripts/hooks/quality-gate.js.txt:
    sourcePath: scripts/hooks/quality-gate.js
    mode: "100755"
    sha256: d4b269071253fd5b6e3e1ecac9b517725b499cdc9b9acb0d85729d3ee89ea306
  sources/scripts/hooks/run-with-flags-shell.sh.txt:
    sourcePath: scripts/hooks/run-with-flags-shell.sh
    mode: "100755"
    sha256: a928085325e32f821a2a89be85bb26cab40e67c24c9869782d85e0b22b50173b
  sources/scripts/hooks/run-with-flags.js.txt:
    sourcePath: scripts/hooks/run-with-flags.js
    mode: "100755"
    sha256: a1f515b66df94716ed381960f41a34843874480b446ffb5bbc34ca207d03dd12
  sources/scripts/hooks/session-activity-tracker.js.txt:
    sourcePath: scripts/hooks/session-activity-tracker.js
    mode: "100644"
    sha256: efbac9cb76e6f871dd4a1b72ca12d34223b80c1751556da74c90aa6161da321f
  sources/scripts/hooks/session-end-marker.js.txt:
    sourcePath: scripts/hooks/session-end-marker.js
    mode: "100755"
    sha256: 52ce75262c8417c7955b61ead2409d1971fee65d95ca6fb508487e3259fde236
  sources/scripts/hooks/session-end.js.txt:
    sourcePath: scripts/hooks/session-end.js
    mode: "100644"
    sha256: 6dc5c31e3b5125a3fbf6ef8e72ab130f2dab5d557615de195c7230950d070116
  sources/scripts/hooks/session-start-bootstrap.js.txt:
    sourcePath: scripts/hooks/session-start-bootstrap.js
    mode: "100644"
    sha256: e1f2495e0846fdb8378b0d794e39134d52c01f8242c445faf0265227dfcddd50
  sources/scripts/hooks/session-start.js.txt:
    sourcePath: scripts/hooks/session-start.js
    mode: "100644"
    sha256: 42eba2dbe69334689b84222ff76d997e7d23296634352318050446ce72fa24a8
  sources/scripts/hooks/skill-run-tracker.js.txt:
    sourcePath: scripts/hooks/skill-run-tracker.js
    mode: "100644"
    sha256: 863ae2ba593332657d237bc23bba7ec1de4bcd56353176c82954eedcacb644e5
  sources/scripts/hooks/stop-format-typecheck.js.txt:
    sourcePath: scripts/hooks/stop-format-typecheck.js
    mode: "100644"
    sha256: db61dce8f0fee42fe0730ee10cf7c61c4e2c724bbc083fb3fca6acac4bd31ef3
  sources/scripts/hooks/suggest-compact.js.txt:
    sourcePath: scripts/hooks/suggest-compact.js
    mode: "100644"
    sha256: a51120cdc8eadf28d7e4109867991e628e76a097e33999ec9be19178a8c748b3
  sources/scripts/install-apply.js.txt:
    sourcePath: scripts/install-apply.js
    mode: "100755"
    sha256: 4dd71bae4ce1a8b1c50c3238b6888bfa6f319d025c4c05f43686fc5d7d2058dd
  sources/scripts/install-guided.js.txt:
    sourcePath: scripts/install-guided.js
    mode: "100644"
    sha256: 1a2cdf896cda8b7e6fcb1ae0d192afb0ef7ca31909c963cbcb01f8fede0d572b
  sources/scripts/install-plan.js.txt:
    sourcePath: scripts/install-plan.js
    mode: "100644"
    sha256: 7dd54ceb17de17f1d16f83d897c0ca651f1633f5da1a5af590c07a95c58f1f19
  sources/scripts/ito.js.txt:
    sourcePath: scripts/ito.js
    mode: "100755"
    sha256: 88724575ec96b3679f29a14584c4af95e5005fc0479c6d6c48e7791593856e22
  sources/scripts/lib/agent-compress.js.txt:
    sourcePath: scripts/lib/agent-compress.js
    mode: "100644"
    sha256: 566facf7e79cbfab9be863b5a5370822eda6430a16d22d81d264a422296f6d08
  sources/scripts/lib/agent-data-home.js.txt:
    sourcePath: scripts/lib/agent-data-home.js
    mode: "100644"
    sha256: afc7d0ebe7b747345063f716c18816d6351e94cc1641303a4568fe70858e5710
  sources/scripts/lib/agent-emit-pi.js.txt:
    sourcePath: scripts/lib/agent-emit-pi.js
    mode: "100644"
    sha256: 8c4add36aab4cfef4b7911277cdd7126fe69beea2aa636d928945f2a122f6060
  sources/scripts/lib/agent-ir.js.txt:
    sourcePath: scripts/lib/agent-ir.js
    mode: "100644"
    sha256: 48df3118c99f61894a14b7eef861788f54aff32b45c5069a109d21886b91dffc
  sources/scripts/lib/agent-proximity/distance.js.txt:
    sourcePath: scripts/lib/agent-proximity/distance.js
    mode: "100644"
    sha256: 37683392fbfe26e1d53d0b385c8dfdeb9a83c1f8c2bad0391a5f65c7ff67a349
  sources/scripts/lib/agent-proximity/graph.js.txt:
    sourcePath: scripts/lib/agent-proximity/graph.js
    mode: "100644"
    sha256: 6f0158a423e981ee0f1842a39f2b937dec315788a45491a86a598dd8a0d02258
  sources/scripts/lib/agent-proximity/index.js.txt:
    sourcePath: scripts/lib/agent-proximity/index.js
    mode: "100644"
    sha256: cbc0a5565ba366eb2577ef69a3a07b138026d7fa62fcb446e19c2d02c11de058
  sources/scripts/lib/agent-proximity/projection.js.txt:
    sourcePath: scripts/lib/agent-proximity/projection.js
    mode: "100644"
    sha256: f468d92168324ad8357b77e9cea70a73e774541b5910b7d4c2ac6d2d35c9abe6
  sources/scripts/lib/agent-proximity/shadow-trail.js.txt:
    sourcePath: scripts/lib/agent-proximity/shadow-trail.js
    mode: "100644"
    sha256: f6399b9e672fa5f4b6dcf03755789604f95bfb91794d83a8179aa2b6deac8119
  sources/scripts/lib/agent-tool-map.js.txt:
    sourcePath: scripts/lib/agent-tool-map.js
    mode: "100644"
    sha256: 540da2de0c829a807e6d47a9d4767ed8a896376246050ea1dd3f02a420d974de
  sources/scripts/lib/agent-tools.js.txt:
    sourcePath: scripts/lib/agent-tools.js
    mode: "100644"
    sha256: f6087c5e255c3268d939ef1a2e81dc1557f70252719e16c566e0fc1102fe02de
  sources/scripts/lib/antigravity-cli-bootstrap.js.txt:
    sourcePath: scripts/lib/antigravity-cli-bootstrap.js
    mode: "100644"
    sha256: 25497aae04a74342c40d55c761f6e09cb44cd30971513eca80fdf9ba09ff7b33
  sources/scripts/lib/antigravity-hooks.js.txt:
    sourcePath: scripts/lib/antigravity-hooks.js
    mode: "100644"
    sha256: 320a90893fd54fc277f49079cf01ae33a0bf428cf80c54fc8b05641898ecce65
  sources/scripts/lib/antigravity-mcp.js.txt:
    sourcePath: scripts/lib/antigravity-mcp.js
    mode: "100644"
    sha256: a02cbffae76f81ecf6cc4d81de234e6362c9c50cf0be96ea4e17d6c83370fac9
  sources/scripts/lib/antigravity-plugin.js.txt:
    sourcePath: scripts/lib/antigravity-plugin.js
    mode: "100644"
    sha256: c817e645bb73859b330a921519cae7aa3910bc1ae885c618b6f17091c9d278a6
  sources/scripts/lib/astra-review/codex.js.txt:
    sourcePath: scripts/lib/astra-review/codex.js
    mode: "100644"
    sha256: 09ef1c168a9ea33bc75a018a6d3173ebac0e7a3bb41acf2d7051fbe44bbf9d1d
  sources/scripts/lib/astra-review/fix.js.txt:
    sourcePath: scripts/lib/astra-review/fix.js
    mode: "100644"
    sha256: 3427942183e85f2e0cfe214e03991a56bc340763a88cf6a8d81b75335525502b
  sources/scripts/lib/astra-review/prompt.js.txt:
    sourcePath: scripts/lib/astra-review/prompt.js
    mode: "100644"
    sha256: ff3481d0f621e5eaeaa12fe04da14e89652ecfebac84b14c10738ba2e08776ba
  sources/scripts/lib/astra-review/scope.js.txt:
    sourcePath: scripts/lib/astra-review/scope.js
    mode: "100644"
    sha256: 3c44a806c89fdc3e44ca5fbc14443487680df220342da183b9e8924bf95eaafc
  sources/scripts/lib/atomic-write.js.txt:
    sourcePath: scripts/lib/atomic-write.js
    mode: "100644"
    sha256: c3661f075a37981b4b7b249152b2574049d975facade76fbfdfb76f2163848ae
  sources/scripts/lib/claude-commit-attribution.js.txt:
    sourcePath: scripts/lib/claude-commit-attribution.js
    mode: "100644"
    sha256: 0ad2d300e52a1d13aebcfb2ccc4339c3a8fa1aba86934ab47ff0a9b384b107a3
  sources/scripts/lib/claude-dry-run-sandbox.js.txt:
    sourcePath: scripts/lib/claude-dry-run-sandbox.js
    mode: "100644"
    sha256: 67ef6fd8c5d17c1e9e9e7a8cea3e069c787eef7bdab71d7e6f70b8319a343310
  sources/scripts/lib/claude-plugin-setup.js.txt:
    sourcePath: scripts/lib/claude-plugin-setup.js
    mode: "100644"
    sha256: 694ab90a7398a5f7832a4d875e34a2071a0ff1096c5c707b5390bfb843b2cd2b
  sources/scripts/lib/claude-scope-migration.js.txt:
    sourcePath: scripts/lib/claude-scope-migration.js
    mode: "100644"
    sha256: 1b5bbb4014743d87d9e261607e9cb6d2daeff27aed090ca584d9437f08172b37
  sources/scripts/lib/codex-legacy-sync.js.txt:
    sourcePath: scripts/lib/codex-legacy-sync.js
    mode: "100644"
    sha256: 48122e73cc260f420d913930300a2ee0660898c1462ae6eb35a248017bd29cde
  sources/scripts/lib/codex-plugin-setup.js.txt:
    sourcePath: scripts/lib/codex-plugin-setup.js
    mode: "100644"
    sha256: 3c605cf5a1d21a9aa5b0d98701f6c6b1a399fa29f7c01fb6d9240aa507f17065
  sources/scripts/lib/compute-sponsor.js.txt:
    sourcePath: scripts/lib/compute-sponsor.js
    mode: "100644"
    sha256: 556d13d5f7a34aae3260592e6d8be6a41114b1f88a04762eb315045fadf04947
  sources/scripts/lib/context-gate-state.js.txt:
    sourcePath: scripts/lib/context-gate-state.js
    mode: "100644"
    sha256: 4ee445670c825e46a838f98ca99bf62355778cadb910701abce36b886ca345bc
  sources/scripts/lib/context-neighbors.js.txt:
    sourcePath: scripts/lib/context-neighbors.js
    mode: "100644"
    sha256: 57ddd00ea649426bebba3dab63c5f1a1360fe570954ffc4e9281cedbde1fc2c8
  sources/scripts/lib/context-pack-registry.js.txt:
    sourcePath: scripts/lib/context-pack-registry.js
    mode: "100644"
    sha256: 06e90d104f6240ed94317f26d6d147ae09504596d2121eb54d21034877e8e976
  sources/scripts/lib/control-pane/action-output.js.txt:
    sourcePath: scripts/lib/control-pane/action-output.js
    mode: "100644"
    sha256: 56d95716230ac0008e798d24a70f50e7ab9ca50caa5b6c7083eb5e77b1f5c818
  sources/scripts/lib/control-pane/actions.js.txt:
    sourcePath: scripts/lib/control-pane/actions.js
    mode: "100644"
    sha256: 1ad71814702e9bcfeb87c49e61fd30173b628d61f1a852506c1ec295772f6509
  sources/scripts/lib/control-pane/control-plane-view-ui.js.txt:
    sourcePath: scripts/lib/control-pane/control-plane-view-ui.js
    mode: "100644"
    sha256: 2c2a07631930713a55b18c6e24f92eec22b020e12253f0e2464dea1d19340374
  sources/scripts/lib/control-pane/control-plane-view.js.txt:
    sourcePath: scripts/lib/control-pane/control-plane-view.js
    mode: "100644"
    sha256: d43b6b19924b0d8e51384a91fc99008d9e759ea237ebb2e7dec4f653e97f1ce5
  sources/scripts/lib/control-pane/message-sink.js.txt:
    sourcePath: scripts/lib/control-pane/message-sink.js
    mode: "100644"
    sha256: 54b5fae76d5456f81292013c0da1756b41cf8a9c09d248717b1a988e4b593bf2
  sources/scripts/lib/control-pane/proximity-viz.js.txt:
    sourcePath: scripts/lib/control-pane/proximity-viz.js
    mode: "100644"
    sha256: 457b763d15db626af5cbae795a5369b161dc992fe0b9e10fb39519b780de70ab
  sources/scripts/lib/control-pane/proximity.js.txt:
    sourcePath: scripts/lib/control-pane/proximity.js
    mode: "100644"
    sha256: 2fc1f388df401e6c666ded9cc8a70a399c8ef8e47fb6b7ae29dded0dfcbfe311
  sources/scripts/lib/control-pane/server.js.txt:
    sourcePath: scripts/lib/control-pane/server.js
    mode: "100644"
    sha256: 2c0af173cf53f75866da8118bab6983607c634b0143d404208fb083dbece455b
  sources/scripts/lib/control-pane/state.js.txt:
    sourcePath: scripts/lib/control-pane/state.js
    mode: "100644"
    sha256: 0ecf96121ebf4da473f9f24010c29d4daaecb926bd597605fdec68814a3bc61a
  sources/scripts/lib/control-pane/ui.js.txt:
    sourcePath: scripts/lib/control-pane/ui.js
    mode: "100644"
    sha256: 91a71f073e0358678d8e5357b28b22fca396ee996ae8152b5410c58f06c1e5ed
  sources/scripts/lib/control-pane/work-item-mutations.js.txt:
    sourcePath: scripts/lib/control-pane/work-item-mutations.js
    mode: "100644"
    sha256: 40e5e145e8f98426227558e0e22295a717605de8279a9269254abe2b702ffb28
  sources/scripts/lib/control-pane/work-item-runner.js.txt:
    sourcePath: scripts/lib/control-pane/work-item-runner.js
    mode: "100644"
    sha256: 4cb085c3365dd6059fc7a672102465b101772f03202caa2781dbb44bba3873e2
  sources/scripts/lib/control-pane/work-item-worker.js.txt:
    sourcePath: scripts/lib/control-pane/work-item-worker.js
    mode: "100644"
    sha256: 85966f300e27df4aefbe59091ba917fafbbb0c419a90f116e8806decb7743c32
  sources/scripts/lib/coordination-inventory.js.txt:
    sourcePath: scripts/lib/coordination-inventory.js
    mode: "100644"
    sha256: 8074091e0a239794929e44dfe824ccdcbb4ed4e88e64f7b2e855af8d3c527151
  sources/scripts/lib/cursor-agent-names.js.txt:
    sourcePath: scripts/lib/cursor-agent-names.js
    mode: "100644"
    sha256: c9d9eeb15ba9088fb7c38e37a75b882cb9f5f96fc34e871a15903b679bd951f6
  sources/scripts/lib/dev-command.js.txt:
    sourcePath: scripts/lib/dev-command.js
    mode: "100644"
    sha256: 48e1188c1fb2dd5152c52267bfb721570ccba81e2fcbdb306194a1b280156bf1
  sources/scripts/lib/ecc_dashboard_runtime.py.txt:
    sourcePath: scripts/lib/ecc_dashboard_runtime.py
    mode: "100644"
    sha256: ef7696bec0c434af2eb8b72aa9b511eb9000533ec35c9083bda83f742dd46dd0
  sources/scripts/lib/eval-harness/canonical.js.txt:
    sourcePath: scripts/lib/eval-harness/canonical.js
    mode: "100644"
    sha256: ddb92465fffb64eebb6425c596842de4fa29fd5210dc4b1845aa61d20fe69360
  sources/scripts/lib/eval-harness/capsule.js.txt:
    sourcePath: scripts/lib/eval-harness/capsule.js
    mode: "100644"
    sha256: fd0bbbde8f383226fbcb093210e0f16594acd9f6ea0ae209e47a37cc39834b0c
  sources/scripts/lib/eval-harness/effect-fence.js.txt:
    sourcePath: scripts/lib/eval-harness/effect-fence.js
    mode: "100644"
    sha256: cb8ae0385cbb11c2b8964189be9114a24b23747239f044d72cbe81198ba49ac6
  sources/scripts/lib/eval-harness/envelope.js.txt:
    sourcePath: scripts/lib/eval-harness/envelope.js
    mode: "100644"
    sha256: ea97d62ef02d199ed3deb79cfac97d59379d7c2e4da82c5c870fbf043609ebb9
  sources/scripts/lib/eval-harness/gate-child.js.txt:
    sourcePath: scripts/lib/eval-harness/gate-child.js
    mode: "100644"
    sha256: cb8ae0385cbb11c2b8964189be9114a24b23747239f044d72cbe81198ba49ac6
  sources/scripts/lib/eval-harness/gate.js.txt:
    sourcePath: scripts/lib/eval-harness/gate.js
    mode: "100644"
    sha256: 6d9129b1fa4f130783e3ca83902a68a9dae75e3a37721f2364288ecf2217847b
  sources/scripts/lib/eval-harness/index.js.txt:
    sourcePath: scripts/lib/eval-harness/index.js
    mode: "100644"
    sha256: 27d70a9b417930092089ba1fd0cafc5fb1e2eb2abcd648e95ffc04dfc6648b0d
  sources/scripts/lib/eval-harness/receipt.js.txt:
    sourcePath: scripts/lib/eval-harness/receipt.js
    mode: "100644"
    sha256: eacacccf8a6d06f38e83c8cee1bb3a6c608e9125115a989fd7f8a7f7e371d5e7
  sources/scripts/lib/eval-harness/replay.js.txt:
    sourcePath: scripts/lib/eval-harness/replay.js
    mode: "100644"
    sha256: c9d6b8a15a0ad0b9454ce08165a522faf3b68ee47a1dc7fe778820222109878a
  sources/scripts/lib/eval-harness/retrospective.js.txt:
    sourcePath: scripts/lib/eval-harness/retrospective.js
    mode: "100644"
    sha256: 2008817d2f3d48e6d02932aaf86a56411cfff2ce4ec875c093855de389caa9f4
  sources/scripts/lib/feedback-links.js.txt:
    sourcePath: scripts/lib/feedback-links.js
    mode: "100644"
    sha256: 342ee97ae3a9132005ca5d4446be98f8064486656b26550596dc4d34fc40754c
  sources/scripts/lib/file-tail.js.txt:
    sourcePath: scripts/lib/file-tail.js
    mode: "100644"
    sha256: 597534fcd788f8ce91edc45c76a01fcbdd3115997cc9d5e8c67c9f5ed41da0ce
  sources/scripts/lib/github-coordination.js.txt:
    sourcePath: scripts/lib/github-coordination.js
    mode: "100644"
    sha256: 94becfa9ae0ba6d6b50745bd953ad498aaf38d775592821e96d71a22a3648d92
  sources/scripts/lib/github-coordination/actions.js.txt:
    sourcePath: scripts/lib/github-coordination/actions.js
    mode: "100644"
    sha256: 2101b9c917e8a1b30e5f35000ae781461162e4f4fe856be329ff996dc779948d
  sources/scripts/lib/github-coordination/gh-api.js.txt:
    sourcePath: scripts/lib/github-coordination/gh-api.js
    mode: "100644"
    sha256: f5643ce66fd77a74a78b50f6573ea4c3782a20b6d7d58c3578607518ac8e13a6
  sources/scripts/lib/github-coordination/parsing.js.txt:
    sourcePath: scripts/lib/github-coordination/parsing.js
    mode: "100644"
    sha256: 97be3a2469d2b4b300e87924576b1d23bb02ca6b32a9f02ea99a5c107feabf18
  sources/scripts/lib/github-coordination/policy.js.txt:
    sourcePath: scripts/lib/github-coordination/policy.js
    mode: "100644"
    sha256: d4665d76163973a2abaed7c9842f53f55e1af71a2d8783770371d8be679f8e59
  sources/scripts/lib/github-coordination/state.js.txt:
    sourcePath: scripts/lib/github-coordination/state.js
    mode: "100644"
    sha256: 3f742052ffbd3d6c971dd26257378b09baf8cd48f6b133226a4c73e49f3e5b50
  sources/scripts/lib/github-coordination/store.js.txt:
    sourcePath: scripts/lib/github-coordination/store.js
    mode: "100644"
    sha256: 6bd7347635e2d72f68efcb9f6bbdb19d6497d3d2f03acfbeaff2d150caa2476d
  sources/scripts/lib/github-discussions.js.txt:
    sourcePath: scripts/lib/github-discussions.js
    mode: "100644"
    sha256: fc199932cb8d9ed9f40b96040f335f25219e2eb146a5100821df9ba7abebe513
  sources/scripts/lib/github-origin.js.txt:
    sourcePath: scripts/lib/github-origin.js
    mode: "100644"
    sha256: 1b5d8d2406fe2c009f057877684f28d00955861630d2f5b64771f354edb497df
  sources/scripts/lib/grok-harness-adapter.js.txt:
    sourcePath: scripts/lib/grok-harness-adapter.js
    mode: "100644"
    sha256: 16b856aac1c72bd3c3547d54bc7ef00e2a6a356b546689ff395bd41a6add6155
  sources/scripts/lib/grok-source-identity.js.txt:
    sourcePath: scripts/lib/grok-source-identity.js
    mode: "100644"
    sha256: ef5fb514275767f0d1266705ba500f60a8f2617b6ff34644d2bd9c9bd4779735
  sources/scripts/lib/harness-adapter-compliance.js.txt:
    sourcePath: scripts/lib/harness-adapter-compliance.js
    mode: "100644"
    sha256: 8ff13bc6969947fcd750a96bf73a53189522fbad155ff63085853e7b5d5c38f1
  sources/scripts/lib/harness-audit-consumer.js.txt:
    sourcePath: scripts/lib/harness-audit-consumer.js
    mode: "100644"
    sha256: d7a530de4bf55656042c1d62aa733f9025054441679070b6af7cbab2568cb7e8
  sources/scripts/lib/harness-capabilities.js.txt:
    sourcePath: scripts/lib/harness-capabilities.js
    mode: "100644"
    sha256: 7deaf33086132ff3677eeb631a6f6a4b63023d7929938cf5835469082cfb3705
  sources/scripts/lib/hook-flags.js.txt:
    sourcePath: scripts/lib/hook-flags.js
    mode: "100644"
    sha256: 8eb6e1692c211b076a99f5d7354a3ed066b820c924db37378458a8b054f28d30
  sources/scripts/lib/hook-session.js.txt:
    sourcePath: scripts/lib/hook-session.js
    mode: "100644"
    sha256: 618b970935fc37a31d01fde8b7c5b10bf5d4766b8d1c9b278a2e0b0eb2f246dd
  sources/scripts/lib/hooks-config.js.txt:
    sourcePath: scripts/lib/hooks-config.js
    mode: "100644"
    sha256: 1f956ee3f98c43213b247d347389fb202c40bbab9e908a3fdc78b760f2891808
  sources/scripts/lib/hooks/recovery-hints.js.txt:
    sourcePath: scripts/lib/hooks/recovery-hints.js
    mode: "100644"
    sha256: 30b7c874e104f1e20d7815052df82d292b0a6048d8128a3e786cbd1859f71034
  sources/scripts/lib/inspection.js.txt:
    sourcePath: scripts/lib/inspection.js
    mode: "100644"
    sha256: bc786a3f17ded5678322cf5ade9f8f8b2d0b02e38655a808d2b7a8ebce768c75
  sources/scripts/lib/install-executor.js.txt:
    sourcePath: scripts/lib/install-executor.js
    mode: "100644"
    sha256: 209ef15218d0051f910bb3c45cc53c3d1a44e5d412361ec3d9efda0f8a676896
  sources/scripts/lib/install-lifecycle.js.txt:
    sourcePath: scripts/lib/install-lifecycle.js
    mode: "100644"
    sha256: 937a82ae9aefa63e52e9937a8ae961e5c484626eeaafd481d63454c5c5cab05b
  sources/scripts/lib/install-manifests.js.txt:
    sourcePath: scripts/lib/install-manifests.js
    mode: "100644"
    sha256: c1e279b7cb45dfa84e8092c7402f68b97d5cd7581579af6d0c696b6964574c49
  sources/scripts/lib/install-state-store-sync.js.txt:
    sourcePath: scripts/lib/install-state-store-sync.js
    mode: "100644"
    sha256: f493537dff4deb2ea4a094d4f263436b6bb0771862b6582b850459378cce3ea6
  sources/scripts/lib/install-state.js.txt:
    sourcePath: scripts/lib/install-state.js
    mode: "100644"
    sha256: f7e4ccb8713469123164e4c73baa5251aa2c8895d6c67b80a38d58befac6fb0f
  sources/scripts/lib/install-targets/adal-project.js.txt:
    sourcePath: scripts/lib/install-targets/adal-project.js
    mode: "100644"
    sha256: d0e011c0e52e2162e7f8c9daaf711d55c9ba739bb4b1f84df6b47520d5e945c1
  sources/scripts/lib/install-targets/antigravity-home.js.txt:
    sourcePath: scripts/lib/install-targets/antigravity-home.js
    mode: "100644"
    sha256: a8fb16cf7f4be3bd700b2f6ab4f20a54c78b9adf1b26db742892138b9329637a
  sources/scripts/lib/install-targets/antigravity-project.js.txt:
    sourcePath: scripts/lib/install-targets/antigravity-project.js
    mode: "100644"
    sha256: e299a4e4980ca6370a91ee4215843b866a70379ad9dab761fd2f003e2ef92351
  sources/scripts/lib/install-targets/claude-home.js.txt:
    sourcePath: scripts/lib/install-targets/claude-home.js
    mode: "100644"
    sha256: 79c1fe4108f0af9ac169a8bc730cf63b407bf6c2a888bc21c86f5397ad7a7db4
  sources/scripts/lib/install-targets/claude-project.js.txt:
    sourcePath: scripts/lib/install-targets/claude-project.js
    mode: "100644"
    sha256: b18fb5b1e19ac48ec725a27c1c76f9720b38a1b6429e4f6c013aa984ee9c0cd4
  sources/scripts/lib/install-targets/codebuddy-project.js.txt:
    sourcePath: scripts/lib/install-targets/codebuddy-project.js
    mode: "100644"
    sha256: e3ba3ce6ddfda8f70529189ec01872165ad34c99a4cb0bdfb1c1f473efc7eb11
  sources/scripts/lib/install-targets/codex-home.js.txt:
    sourcePath: scripts/lib/install-targets/codex-home.js
    mode: "100644"
    sha256: 84f5b20ada086c17ac1125296a033311f2cf6fc7bbef1b98a267cd512511c9fa
  sources/scripts/lib/install-targets/copilot-project.js.txt:
    sourcePath: scripts/lib/install-targets/copilot-project.js
    mode: "100644"
    sha256: 53a0a25bb2dc4eac5504c94f48a50d00c1ff21d6a65221a2b95608c8c78e2f6a
  sources/scripts/lib/install-targets/cursor-project.js.txt:
    sourcePath: scripts/lib/install-targets/cursor-project.js
    mode: "100644"
    sha256: 5676401ca1947770e73843cca102fbd196d06560922655d95509a9bdb2717182
  sources/scripts/lib/install-targets/gemini-project.js.txt:
    sourcePath: scripts/lib/install-targets/gemini-project.js
    mode: "100644"
    sha256: 034c9fe5566fac06b66de1445078b6790b5371ec88dde219d04c9fa91e6170c0
  sources/scripts/lib/install-targets/grok-home.js.txt:
    sourcePath: scripts/lib/install-targets/grok-home.js
    mode: "100644"
    sha256: 7da014f2c41f230b2ca1714b957f5da626cc0fc615b96584829c4ef07f0b8a1d
  sources/scripts/lib/install-targets/helpers.js.txt:
    sourcePath: scripts/lib/install-targets/helpers.js
    mode: "100644"
    sha256: fde72c14a26c0610d2fbb8731f656c569200d8953c035de913c24da620bffafc
  sources/scripts/lib/install-targets/hermes-home.js.txt:
    sourcePath: scripts/lib/install-targets/hermes-home.js
    mode: "100644"
    sha256: 0ec5ab71e063fa58a5eadf7f0446ef97da9d31e8f8f9ff4066a5e5738de81555
  sources/scripts/lib/install-targets/joycode-project.js.txt:
    sourcePath: scripts/lib/install-targets/joycode-project.js
    mode: "100644"
    sha256: 6ead1448e2ea6b44ffa0a49d447fbe09db890f5b28f0552b287b6c63d3d39565
  sources/scripts/lib/install-targets/kimi-project.js.txt:
    sourcePath: scripts/lib/install-targets/kimi-project.js
    mode: "100644"
    sha256: 91a505c80bc8ab0dacf350b2ae31118a63e7f64a645024c97a32ffc921b1028b
  sources/scripts/lib/install-targets/mistral-vibe-project.js.txt:
    sourcePath: scripts/lib/install-targets/mistral-vibe-project.js
    mode: "100644"
    sha256: 7a4053d0fced312c7c2f87e799e398a272ee2fbf5eff6378b4e257848ca0a516
  sources/scripts/lib/install-targets/openclaw-home.js.txt:
    sourcePath: scripts/lib/install-targets/openclaw-home.js
    mode: "100644"
    sha256: 9bff2b34943d7b650be7ce7ea39a8766995f197ff5b0214a57d162ff06a092f9
  sources/scripts/lib/install-targets/opencode-home.js.txt:
    sourcePath: scripts/lib/install-targets/opencode-home.js
    mode: "100644"
    sha256: 86f340e94e47084852702f39a262fb3b1a2de4b188612ea55e4a77a55c30c0a3
  sources/scripts/lib/install-targets/qwen-home.js.txt:
    sourcePath: scripts/lib/install-targets/qwen-home.js
    mode: "100644"
    sha256: a505481cca56067fa332446b03ddcda5113c6367442f785fe07afe7ce3f00495
  sources/scripts/lib/install-targets/registry.js.txt:
    sourcePath: scripts/lib/install-targets/registry.js
    mode: "100644"
    sha256: 2574d5f9dc57228ba42fba1d1b16d2f22fce8b1b9cac3c299e5dddb099c04f54
  sources/scripts/lib/install-targets/zed-project.js.txt:
    sourcePath: scripts/lib/install-targets/zed-project.js
    mode: "100644"
    sha256: 46367a5ae6fded350bcce30bb5a59ae7d86a65bd64aef0e502fa2aa225d73b80
  sources/scripts/lib/install/antigravity-agent.js.txt:
    sourcePath: scripts/lib/install/antigravity-agent.js
    mode: "100644"
    sha256: f69218bfe67230dd0826ec35d06424f320d0adca7c190e8484f8d3aa7df13fa3
  sources/scripts/lib/install/antigravity-legacy-migration.js.txt:
    sourcePath: scripts/lib/install/antigravity-legacy-migration.js
    mode: "100644"
    sha256: dbc44bcbb3e2faa141bc64fe108f0d59e18a8a8299507be6552f5034e4ea7202
  sources/scripts/lib/install/antigravity-rule.js.txt:
    sourcePath: scripts/lib/install/antigravity-rule.js
    mode: "100644"
    sha256: 4e80e6a9396a7afdd98afbcc16454f95a2f93a547cf833589d192c38c6b1d415
  sources/scripts/lib/install/apply.js.txt:
    sourcePath: scripts/lib/install/apply.js
    mode: "100644"
    sha256: 61217af10bbe1e4bcb5e4216a3618b93e3e042a35911266b3cc98e91a37f5870
  sources/scripts/lib/install/claude-settings-lock.js.txt:
    sourcePath: scripts/lib/install/claude-settings-lock.js
    mode: "100644"
    sha256: 5ba37d8f2aa122b61b41083553884a9c06af2872c850527006920e57b7444f3a
  sources/scripts/lib/install/claude-settings.js.txt:
    sourcePath: scripts/lib/install/claude-settings.js
    mode: "100644"
    sha256: cfa6e372a507a3b95f1dd58a0b5cc6c7d4e6b99b16baf8284918511807e89fad
  sources/scripts/lib/install/claude-skill-migration.js.txt:
    sourcePath: scripts/lib/install/claude-skill-migration.js
    mode: "100644"
    sha256: 01f44788201a0eac10e47148982cab0ad88e4ce00dade10da44d8a6c327c6f85
  sources/scripts/lib/install/codex-user-config.js.txt:
    sourcePath: scripts/lib/install/codex-user-config.js
    mode: "100644"
    sha256: 3ea7078eaea500e1b492675684fa590061d29429cf96069539890767b38bd871
  sources/scripts/lib/install/config.js.txt:
    sourcePath: scripts/lib/install/config.js
    mode: "100644"
    sha256: c248281414336ff3628ad11c1d7996cab0a95e348ef0f8e2c3369289ffb1d791
  sources/scripts/lib/install/contained-fs.js.txt:
    sourcePath: scripts/lib/install/contained-fs.js
    mode: "100644"
    sha256: 5b7f37bac620f045e188ce2f25669cb4eaa1da9131a3780bc1ed00108b16bdee
  sources/scripts/lib/install/content-transform.js.txt:
    sourcePath: scripts/lib/install/content-transform.js
    mode: "100644"
    sha256: 6d6522ed6679f43f154a9bdac31c52c0687cbe6100e5f11378c86982a1850691
  sources/scripts/lib/install/copilot-agent.js.txt:
    sourcePath: scripts/lib/install/copilot-agent.js
    mode: "100644"
    sha256: 9a7b119b733221dccb2c7a42fdf38a5f46787e0abb519353956997dd8fb3c428
  sources/scripts/lib/install/copilot-rule.js.txt:
    sourcePath: scripts/lib/install/copilot-rule.js
    mode: "100644"
    sha256: 6a11fb441d038081774e7fb389528b3eedb4deaf3a38839d16332d3135b143e2
  sources/scripts/lib/install/excluded-paths-reconciliation.js.txt:
    sourcePath: scripts/lib/install/excluded-paths-reconciliation.js
    mode: "100644"
    sha256: ac477126e7948af231612fbdd6e379cf2091d1bac62862f376bca5e2ec3db127
  sources/scripts/lib/install/guarded-write.js.txt:
    sourcePath: scripts/lib/install/guarded-write.js
    mode: "100644"
    sha256: fcf00a50d3c9181a45afdfa10dd28399fe23510b16d4de414168c85550dbc7b0
  sources/scripts/lib/install/hook-consent.js.txt:
    sourcePath: scripts/lib/install/hook-consent.js
    mode: "100644"
    sha256: 2fd3b06fd24d9ef9fd828532aa4d4fb0b8a5d88d6b3550f3ab3c25a1615d1034
  sources/scripts/lib/install/inventory.js.txt:
    sourcePath: scripts/lib/install/inventory.js
    mode: "100644"
    sha256: 4f210f48e7efbe3de380978f5a07b95f6f122cac598648d5393f678bb648f9f1
  sources/scripts/lib/install/json-ops.js.txt:
    sourcePath: scripts/lib/install/json-ops.js
    mode: "100644"
    sha256: 00e0422de4fccdcd987685b46bd93ad90e63d3ca8a65d79ef554d16e62a6f179
  sources/scripts/lib/install/link-rewrite.js.txt:
    sourcePath: scripts/lib/install/link-rewrite.js
    mode: "100644"
    sha256: 4da79826d0c8a714a0ec6ffe02c97fce0acc2b2dcd4718c07c5219adaccbb41d
  sources/scripts/lib/install/opencode-install-lock.js.txt:
    sourcePath: scripts/lib/install/opencode-install-lock.js
    mode: "100644"
    sha256: 449587461ff5dd17ef2fdbb4d2e3435fa10c10b85ede04e176a23776770ea46d
  sources/scripts/lib/install/opencode-legacy-migration.js.txt:
    sourcePath: scripts/lib/install/opencode-legacy-migration.js
    mode: "100644"
    sha256: 9baa3ec7fa46511e970dc3863b085a695986a4152c9e90af59cb47a637d1d589
  sources/scripts/lib/install/opencode-script-boundary.js.txt:
    sourcePath: scripts/lib/install/opencode-script-boundary.js
    mode: "100644"
    sha256: 116567701666f882ab8996e023572f2f33280bdc23122c0cf501be6a98271bd5
  sources/scripts/lib/install/ownership-guard.js.txt:
    sourcePath: scripts/lib/install/ownership-guard.js
    mode: "100644"
    sha256: 7af40c7769a906583cd87b91cc49124f2c2dcc8d8e4257e3bbe3dc797d404e39
  sources/scripts/lib/install/package-source.js.txt:
    sourcePath: scripts/lib/install/package-source.js
    mode: "100644"
    sha256: 75254d43520c7d249e859370229ae687fb6f766c4b8ced9afba7fa7bc2a277f5
  sources/scripts/lib/install/plan.js.txt:
    sourcePath: scripts/lib/install/plan.js
    mode: "100644"
    sha256: fbe124c0264e94616039787cf7d7c6e2517e2acc96f87b8af65a8e4afc844c79
  sources/scripts/lib/install/plugin-namespace.js.txt:
    sourcePath: scripts/lib/install/plugin-namespace.js
    mode: "100644"
    sha256: 2ccd0e787963800864a7e92dbebc6ef855a8bdea524ab8a29c63de540ad5330d
  sources/scripts/lib/install/request.js.txt:
    sourcePath: scripts/lib/install/request.js
    mode: "100644"
    sha256: ac8c35cf3ede30f2014f45dde91c46f57275aa5e1df2ae571b92e99c8fd9d3c8
  sources/scripts/lib/install/runtime.js.txt:
    sourcePath: scripts/lib/install/runtime.js
    mode: "100644"
    sha256: ba2186103f212853a8ea4cb972ca3a07461016a5ceb760b85f2e678a592f2573
  sources/scripts/lib/install/stale-operations-reconciliation.js.txt:
    sourcePath: scripts/lib/install/stale-operations-reconciliation.js
    mode: "100644"
    sha256: db072614478adef5d044201d3021789ab7a28ca95e5a5d6d684580f0869cf052
  sources/scripts/lib/invocation-environment.js.txt:
    sourcePath: scripts/lib/invocation-environment.js
    mode: "100644"
    sha256: e9c06440387850efb9f6de652f3b5f3070ba929d6d091b66b670652b406683c8
  sources/scripts/lib/ito-environment.js.txt:
    sourcePath: scripts/lib/ito-environment.js
    mode: "100644"
    sha256: fe1ba67f2ee2063a31d5b725263248adfd43a913000cb3128138166483698e8a
  sources/scripts/lib/llm-summary.js.txt:
    sourcePath: scripts/lib/llm-summary.js
    mode: "100644"
    sha256: f275255f601cbbef4812adbaba895ba0bfeb38b5a4204baa42d13f36a6ca5222
  sources/scripts/lib/loopback-guard.js.txt:
    sourcePath: scripts/lib/loopback-guard.js
    mode: "100644"
    sha256: 3efcc93c9c631876f824e61f97945a8260fba9ad7ea14baffee3de0781b74bcb
  sources/scripts/lib/mcp-config.js.txt:
    sourcePath: scripts/lib/mcp-config.js
    mode: "100644"
    sha256: a6b1caaf4d7229ee1a02cad99e984a856c16b648fa292cc6044614503b05235d
  sources/scripts/lib/mcp-inventory/canonical-mcp.js.txt:
    sourcePath: scripts/lib/mcp-inventory/canonical-mcp.js
    mode: "100644"
    sha256: 1dc36570cc53741bb057dc7557078cf0bfb580c111a65a683bd25c1a56ca0c64
  sources/scripts/lib/mcp-inventory/collect.js.txt:
    sourcePath: scripts/lib/mcp-inventory/collect.js
    mode: "100644"
    sha256: b3f5e14c927229a9ce3b00bb1d47bec108d41da59b7d0bc7f09753ac6c09c3dc
  sources/scripts/lib/mcp-inventory/readers/claude-code.js.txt:
    sourcePath: scripts/lib/mcp-inventory/readers/claude-code.js
    mode: "100644"
    sha256: 5674d6ad9822a4e2cc6e37c4b6a9d25a77487f8f4e8addde9b7a27d17731d7f9
  sources/scripts/lib/mcp-inventory/readers/codex.js.txt:
    sourcePath: scripts/lib/mcp-inventory/readers/codex.js
    mode: "100644"
    sha256: 5cc9036dd43cffd81269f4eb67aceb8974003a757b95466fd55642ab6675d165
  sources/scripts/lib/mcp-inventory/readers/opencode.js.txt:
    sourcePath: scripts/lib/mcp-inventory/readers/opencode.js
    mode: "100644"
    sha256: e2e54561925e8c8271ff5a94de4875a6807294f9e1788982768a11d192c693dd
  sources/scripts/lib/missing-dependency.js.txt:
    sourcePath: scripts/lib/missing-dependency.js
    mode: "100644"
    sha256: 63e18316c1e0ffbac1315fccd8e085df067970fda9d2372a69d09af4666a9ee7
  sources/scripts/lib/multi-harness-setup.js.txt:
    sourcePath: scripts/lib/multi-harness-setup.js
    mode: "100644"
    sha256: f515959b6b2a2756815e92ae634ac73b489c71950e3d9202e122eaf087960788
  sources/scripts/lib/nasiko-release.js.txt:
    sourcePath: scripts/lib/nasiko-release.js
    mode: "100644"
    sha256: 744f8c5b3cf310b1c26af8b51954eda031a1bb081c1ac2493fdb29c5bce65341
  sources/scripts/lib/opencode-paths.js.txt:
    sourcePath: scripts/lib/opencode-paths.js
    mode: "100644"
    sha256: 8570d9b5a29a51afcfffc1af41da0b46980c03e28626e293e1be662eca392a71
  sources/scripts/lib/orchestration-session.js.txt:
    sourcePath: scripts/lib/orchestration-session.js
    mode: "100644"
    sha256: 20331231b9e0b0779c94698366f46973e0d5e424f19417395f34591b63d81904
  sources/scripts/lib/package-manager.d.ts.txt:
    sourcePath: scripts/lib/package-manager.d.ts
    mode: "100644"
    sha256: e8006120e6624f2174c4b014287122b1b0fd9c70543e2658d4e4aea97bc71f33
  sources/scripts/lib/package-manager.js.txt:
    sourcePath: scripts/lib/package-manager.js
    mode: "100644"
    sha256: 2907f840079dfe02a5029cead008b477b81d889a9b3f6278948eed7fba5271d3
  sources/scripts/lib/path-safety.js.txt:
    sourcePath: scripts/lib/path-safety.js
    mode: "100644"
    sha256: 542126cf47247161dd26713a1f33d34af2881db46435ac8ecef76a8be31c062c
  sources/scripts/lib/plan-canvas/agent-identity.js.txt:
    sourcePath: scripts/lib/plan-canvas/agent-identity.js
    mode: "100644"
    sha256: 22f0634d8365c6bc69fc1eaa84d36641dcb724f6c0af13edae4e6ef11c492480
  sources/scripts/lib/plan-canvas/markdown.js.txt:
    sourcePath: scripts/lib/plan-canvas/markdown.js
    mode: "100644"
    sha256: bb68dda565690e3830c93c64fb502dc4dc1ecf036c0cfdbd6d38d78022b58d72
  sources/scripts/lib/plan-canvas/sdk.js.txt:
    sourcePath: scripts/lib/plan-canvas/sdk.js
    mode: "100644"
    sha256: 26c0618591cbf6aac5cebf1b9555dc364ba87ad8213876a886318712b0324359
  sources/scripts/lib/plan-canvas/server.js.txt:
    sourcePath: scripts/lib/plan-canvas/server.js
    mode: "100644"
    sha256: c84bdf9bce9e838994a5d1c0c450169efbe9aa0fc0c19a29f099551b59a90537
  sources/scripts/lib/plan-canvas/sessions.js.txt:
    sourcePath: scripts/lib/plan-canvas/sessions.js
    mode: "100644"
    sha256: 3b75aec16283ab57970e1035966ddf5af97257a3abab287bb724180b6f35a0ab
  sources/scripts/lib/plan-canvas/ui.js.txt:
    sourcePath: scripts/lib/plan-canvas/ui.js
    mode: "100644"
    sha256: a2e08f4419a7476fbcda8d832ea22ad69420a9b65c226dbadd4630d3ba82cdc0
  sources/scripts/lib/platform-launch.js.txt:
    sourcePath: scripts/lib/platform-launch.js
    mode: "100644"
    sha256: 953683e8c2a7057ac93ae1bc00979665360529431a08d004ba87876dcfee983e
  sources/scripts/lib/powershell-destructive-command.js.txt:
    sourcePath: scripts/lib/powershell-destructive-command.js
    mode: "100644"
    sha256: 2eb97e1bae2933b4c0cc3346578f87360a176c56a39ba0b5b3dbff0172b25b2c
  sources/scripts/lib/project-detect.js.txt:
    sourcePath: scripts/lib/project-detect.js
    mode: "100644"
    sha256: ca289dee333d6a996bcb2a537bb5928b103652953d27ee58752dd187003ae8c6
  sources/scripts/lib/resolve-ecc-root.js.txt:
    sourcePath: scripts/lib/resolve-ecc-root.js
    mode: "100644"
    sha256: 5f769a024f6dc2d512222976dcdddec99634ebd535a0c2052bd3ebc43e587e1d
  sources/scripts/lib/resolve-formatter.js.txt:
    sourcePath: scripts/lib/resolve-formatter.js
    mode: "100644"
    sha256: b32870d94d663b1b27ae3a0a5c96900ea8f5d81c7105f3f2e981c6d90bebd0cd
  sources/scripts/lib/session-adapters/canonical-session.js.txt:
    sourcePath: scripts/lib/session-adapters/canonical-session.js
    mode: "100644"
    sha256: e616588a77ce6b3f91ad29cbea2b3681c4a21d6d10e6e631efd7d00944bc01f9
  sources/scripts/lib/session-adapters/claude-history.js.txt:
    sourcePath: scripts/lib/session-adapters/claude-history.js
    mode: "100644"
    sha256: a7ba74dfcf7a3724cf0dab008160c4797dd3f2964eb93e3ef6cf8ad2e553f22f
  sources/scripts/lib/session-adapters/codex-worktree.js.txt:
    sourcePath: scripts/lib/session-adapters/codex-worktree.js
    mode: "100644"
    sha256: a27ada650edfbd00de0f01fa731a74b06671d5bc2d1ef6e30dc5859c63d18108
  sources/scripts/lib/session-adapters/dmux-tmux.js.txt:
    sourcePath: scripts/lib/session-adapters/dmux-tmux.js
    mode: "100644"
    sha256: b907b946fddc4e1266cfb058c52a20dd8accf8b6bc0b50ae20289a6792908b06
  sources/scripts/lib/session-adapters/opencode.js.txt:
    sourcePath: scripts/lib/session-adapters/opencode.js
    mode: "100644"
    sha256: c11dc570443765568bc6520b69ba16ae2c6e69f0390ccb3e3530d3e177e71eb7
  sources/scripts/lib/session-adapters/registry.js.txt:
    sourcePath: scripts/lib/session-adapters/registry.js
    mode: "100644"
    sha256: 4058e4eaea56a4eae53e4bbf70834d4b9a4d609e3f0af23d4aded61fee3eac48
  sources/scripts/lib/session-aliases.d.ts.txt:
    sourcePath: scripts/lib/session-aliases.d.ts
    mode: "100644"
    sha256: da6ab8262c2757e6f8007537424c8e49a8ff24d9e8d2deeefb6dd7635c97b305
  sources/scripts/lib/session-aliases.js.txt:
    sourcePath: scripts/lib/session-aliases.js
    mode: "100644"
    sha256: 26574018faf7cee5ae0ed292ea2e46c420a808e5704d2989af2659dd92868c21
  sources/scripts/lib/session-bridge.js.txt:
    sourcePath: scripts/lib/session-bridge.js
    mode: "100644"
    sha256: 975666acc67e5348f814eba08a754744baa75637280c3878d85a136f402ac923
  sources/scripts/lib/session-cost-snapshot.js.txt:
    sourcePath: scripts/lib/session-cost-snapshot.js
    mode: "100644"
    sha256: a9573841c8862bb274e46bc73708d9077865750820c36df569def539a90630c4
  sources/scripts/lib/session-manager.d.ts.txt:
    sourcePath: scripts/lib/session-manager.d.ts
    mode: "100644"
    sha256: 73f47fd6b69cf2f6da04c1a23184ec34c88f08f6f3124f1930b8bc6f4e404fcb
  sources/scripts/lib/session-manager.js.txt:
    sourcePath: scripts/lib/session-manager.js
    mode: "100644"
    sha256: aeab9234495eddbd509db88cc75987534d53db7b2d7c801a1fb8f1085fbb0441
  sources/scripts/lib/shell-split.js.txt:
    sourcePath: scripts/lib/shell-split.js
    mode: "100644"
    sha256: 69c79fe9ab4f795f617448ef2407d97036fe36a01d7bcb62911f9a4458e01754
  sources/scripts/lib/shell-substitution.js.txt:
    sourcePath: scripts/lib/shell-substitution.js
    mode: "100644"
    sha256: ee657802275623cd17f6c0c4e11f699c79153a8daeba93e5b21e0b88bc23ae7a
  sources/scripts/lib/skill-evolution/dashboard.js.txt:
    sourcePath: scripts/lib/skill-evolution/dashboard.js
    mode: "100644"
    sha256: a1fee37fb14bfa031ce711e4996545010c2ca1aee8e7b28ecc8b735673c7a5f6
  sources/scripts/lib/skill-evolution/health.js.txt:
    sourcePath: scripts/lib/skill-evolution/health.js
    mode: "100644"
    sha256: 66247f8fe0b4fbe4521704baab700fe03b526455f613ee291586723565e32c01
  sources/scripts/lib/skill-evolution/index.js.txt:
    sourcePath: scripts/lib/skill-evolution/index.js
    mode: "100644"
    sha256: 9947c13837f81f548eb36367c7228efecbeacc112cb2b933831bd8fc0e50c6ee
  sources/scripts/lib/skill-evolution/provenance.js.txt:
    sourcePath: scripts/lib/skill-evolution/provenance.js
    mode: "100644"
    sha256: 6480ff6d2a9cf8974e046fb049e26ceca81568ccba761cdc661feece7e515905
  sources/scripts/lib/skill-evolution/tracker.js.txt:
    sourcePath: scripts/lib/skill-evolution/tracker.js
    mode: "100644"
    sha256: c1dbb0289fbd0c7b89945ac84b02940e2b83d9bacba2047bf886ed345bead92c
  sources/scripts/lib/skill-evolution/versioning.js.txt:
    sourcePath: scripts/lib/skill-evolution/versioning.js
    mode: "100644"
    sha256: 442faf26f2f7e8873e17fb1c0ed95148e9fd2845ac5b8fe6423345c4942f84e8
  sources/scripts/lib/skill-improvement/amendify.js.txt:
    sourcePath: scripts/lib/skill-improvement/amendify.js
    mode: "100644"
    sha256: 6b8411706a51211e3978beb2c1726fbc8aff88c3633cbead5da8e3909ed08db7
  sources/scripts/lib/skill-improvement/evaluate.js.txt:
    sourcePath: scripts/lib/skill-improvement/evaluate.js
    mode: "100644"
    sha256: 50334f4db1f0e8674bb459d4934744e305a45e3da203a09e98a5835ed45ba089
  sources/scripts/lib/skill-improvement/health.js.txt:
    sourcePath: scripts/lib/skill-improvement/health.js
    mode: "100644"
    sha256: 171a92c0cc0059e9d60a4814d5abaa14aaafa017190e52dfc4aed40ff569eb2f
  sources/scripts/lib/skill-improvement/observations.js.txt:
    sourcePath: scripts/lib/skill-improvement/observations.js
    mode: "100644"
    sha256: 974219d2f10403cd82ec15554a30c2298b980c1bf4febf0afa8054cd72b3bb53
  sources/scripts/lib/state-store/file-lock.js.txt:
    sourcePath: scripts/lib/state-store/file-lock.js
    mode: "100644"
    sha256: 792c3d305128aafada88a100f96ea4e1d078796749ed0ffc00556f0161ce3df8
  sources/scripts/lib/state-store/index.js.txt:
    sourcePath: scripts/lib/state-store/index.js
    mode: "100644"
    sha256: ec44bf014d4befc1c17daafb337f2814212a72a13b7840b96c39f01d190a4f40
  sources/scripts/lib/state-store/install-state-projection.js.txt:
    sourcePath: scripts/lib/state-store/install-state-projection.js
    mode: "100644"
    sha256: a57ca4573db5f77a738d35eb8e5fac40ecfe7ca8068b30bcfe32829252356eac
  sources/scripts/lib/state-store/migrations.js.txt:
    sourcePath: scripts/lib/state-store/migrations.js
    mode: "100644"
    sha256: ab3244092037a1c68653d493f3d3b5149829f9b917947aefcb382cb73a4b9ce6
  sources/scripts/lib/state-store/queries.js.txt:
    sourcePath: scripts/lib/state-store/queries.js
    mode: "100644"
    sha256: 5ca7743f527b726720d19483be7c997fecd0fb68cddcca995d2e67b2e0f8fe2d
  sources/scripts/lib/state-store/schema.js.txt:
    sourcePath: scripts/lib/state-store/schema.js
    mode: "100644"
    sha256: 716d12244a0921c3230a58ea0b061532a858c5d2a2e9e915314d50ab4e1cf81b
  sources/scripts/lib/statusline-render.js.txt:
    sourcePath: scripts/lib/statusline-render.js
    mode: "100644"
    sha256: 26b794ed7d0a665b0678e5746f1e90e2cd114429352a252fe14499c79a7d907f
  sources/scripts/lib/terminal-spinner.js.txt:
    sourcePath: scripts/lib/terminal-spinner.js
    mode: "100644"
    sha256: af7a4552403df488be6c71c612d7015a7b18b29df09fd5a6d28fe9615214a828
  sources/scripts/lib/terminal-welcome.js.txt:
    sourcePath: scripts/lib/terminal-welcome.js
    mode: "100644"
    sha256: 0235c151d8222666f70d022cdd9510f628944a97b70c4e35a676dd83a033244a
  sources/scripts/lib/tmux-worktree-orchestrator.js.txt:
    sourcePath: scripts/lib/tmux-worktree-orchestrator.js
    mode: "100644"
    sha256: 82f96abe2c69d2e8aefed72b7d58214bf2c0adfded1ffa4895999eed96fc95ee
  sources/scripts/lib/ui-canvas/delivery.js.txt:
    sourcePath: scripts/lib/ui-canvas/delivery.js
    mode: "100644"
    sha256: b4c11fa717e1a98bf38b60dfdb1ef57cc8cc901270dcd9b15eb521177eb1f6dd
  sources/scripts/lib/ui-canvas/editor-gestures.js.txt:
    sourcePath: scripts/lib/ui-canvas/editor-gestures.js
    mode: "100644"
    sha256: 4ebec863246050bfa29911de940dcce648aa07a994b170934dfcc79fa2778194
  sources/scripts/lib/ui-canvas/editor.js.txt:
    sourcePath: scripts/lib/ui-canvas/editor.js
    mode: "100644"
    sha256: dfa22271fc3e07110dfce3cbcf74b9d1f35a4057448504fdedfbd221d62d95ab
  sources/scripts/lib/ui-canvas/feedback.js.txt:
    sourcePath: scripts/lib/ui-canvas/feedback.js
    mode: "100644"
    sha256: 668896adb3ac7ff821587bb3ef84f1dad8be76a2e10317f5c87b303c663d320c
  sources/scripts/lib/ui-canvas/fields.js.txt:
    sourcePath: scripts/lib/ui-canvas/fields.js
    mode: "100644"
    sha256: 8c57b0cd8d5c52f5ff1a60cfc90a54b13670404944a1fae612be480fdfff9353
  sources/scripts/lib/ui-canvas/inspector.js.txt:
    sourcePath: scripts/lib/ui-canvas/inspector.js
    mode: "100644"
    sha256: f2bc36435e9aab00accca48389403c62eb06fed782f4d611f18c373f9b5f1909
  sources/scripts/lib/ui-canvas/server-routes.js.txt:
    sourcePath: scripts/lib/ui-canvas/server-routes.js
    mode: "100644"
    sha256: 2acf5e6deaddb16e934f8d350403851c8a5b06001346e8b439db9000136d78d2
  sources/scripts/lib/ui-canvas/ui-css.js.txt:
    sourcePath: scripts/lib/ui-canvas/ui-css.js
    mode: "100644"
    sha256: 63a06b137bf1344bd6c16dc44c3f2d32a96d49dbd75afe995661745d02f8a25e
  sources/scripts/lib/ui-canvas/ui.js.txt:
    sourcePath: scripts/lib/ui-canvas/ui.js
    mode: "100644"
    sha256: 88addae4affad12df021e8165f23e6dba234874e1fdbfff2afeea26a62a02ccc
  sources/scripts/lib/utils.d.ts.txt:
    sourcePath: scripts/lib/utils.d.ts
    mode: "100644"
    sha256: 45e4b75ad5759b4901b3530d08de5e2b0781ac70ac79fa2b0e049f2e5134ab34
  sources/scripts/lib/utils.js.txt:
    sourcePath: scripts/lib/utils.js
    mode: "100644"
    sha256: 9cd46ca7d5695a9f8be5afc8da618c29b58e65f4be1411531a64485684592710
  sources/scripts/lib/windows-bash.js.txt:
    sourcePath: scripts/lib/windows-bash.js
    mode: "100644"
    sha256: 669238ae3f7265411622b83b0b9034489f862de5358ebe35d118c8fd60d0b39a
  sources/scripts/lib/work-item-verification.js.txt:
    sourcePath: scripts/lib/work-item-verification.js
    mode: "100644"
    sha256: fbaabed2f9d5dd5b017e6c5cf4a4268cc6f95a4e5ab28640f659cb4157377b3d
  sources/scripts/lib/worktree-lifecycle/git.js.txt:
    sourcePath: scripts/lib/worktree-lifecycle/git.js
    mode: "100644"
    sha256: bb606e61a2dae61778ceda1d361034aa97d09b18778ca617941c83826884797a
  sources/scripts/lib/worktree-lifecycle/lifecycle.js.txt:
    sourcePath: scripts/lib/worktree-lifecycle/lifecycle.js
    mode: "100644"
    sha256: 2cc84526644db7b61038f30f7a53ce8f43e33b8dbb9a64c1e6fa85d434173c21
  sources/scripts/list-installed.js.txt:
    sourcePath: scripts/list-installed.js
    mode: "100644"
    sha256: 1d317d827eb3fd4b064a258fc338085324f74d221b00668696ac76b93831b242
  sources/scripts/loop-status.js.txt:
    sourcePath: scripts/loop-status.js
    mode: "100644"
    sha256: b163d6c0ac90606de90b0e24c0771d4abe40d7231550600406d04e75c05c0651
  sources/scripts/mcp-inventory.js.txt:
    sourcePath: scripts/mcp-inventory.js
    mode: "100755"
    sha256: 42ea60da6ff366fdfbf35a71ccf28f490946e3419bedae3fa4f6df68aab65e0b
  sources/scripts/nasiko.js.txt:
    sourcePath: scripts/nasiko.js
    mode: "100644"
    sha256: 020a622c747f0d1d38e43f94b5416a783910f4d1bdf8c1d02a283962ba7994bb
  sources/scripts/observability-readiness.js.txt:
    sourcePath: scripts/observability-readiness.js
    mode: "100644"
    sha256: fc9a323bbcfcaf740e0c82ac3d2a61315681b16da3a76b00bbc372f9e1b3f644
  sources/scripts/operator-readiness-dashboard.js.txt:
    sourcePath: scripts/operator-readiness-dashboard.js
    mode: "100644"
    sha256: 5abe455f011a4d3c1f17574e2baaa5178a06cd7c19aad69fdbcc1f465f95e2c1
  sources/scripts/orchestrate-codex-worker.sh.txt:
    sourcePath: scripts/orchestrate-codex-worker.sh
    mode: "100755"
    sha256: 556ccd09897963a9255280c527d0e1edf27ef722aef02826556758b809cf58c3
  sources/scripts/orchestrate-worktrees.js.txt:
    sourcePath: scripts/orchestrate-worktrees.js
    mode: "100644"
    sha256: a510d697ffd52c9588ad5a6739d697df3424f00571c39fd0249a3916d867fc97
  sources/scripts/orchestration-status.js.txt:
    sourcePath: scripts/orchestration-status.js
    mode: "100644"
    sha256: 6e381c7d078c70e8b2c68b3e4734d6e90b32dfadbe68e2a2a6a05272f2677bb4
  sources/scripts/plan-canvas.js.txt:
    sourcePath: scripts/plan-canvas.js
    mode: "100755"
    sha256: 290be601527011f54dd994ff3bfa0744e0d55602e86c39c39de4ad23396a1d2e
  sources/scripts/platform-audit.js.txt:
    sourcePath: scripts/platform-audit.js
    mode: "100644"
    sha256: 64436d466c21df587ecf078de633095c8cb12426d9f28e7790c9a1a10cfcced1
  sources/scripts/preview-pack-smoke.js.txt:
    sourcePath: scripts/preview-pack-smoke.js
    mode: "100644"
    sha256: 7a725dff4d40e28ae90833da8026fd49fe5366fa1c881eb4a1d75e803cd56a70
  sources/scripts/profile.js.txt:
    sourcePath: scripts/profile.js
    mode: "100644"
    sha256: f6b9724f3840ffac1339a4f385b24e831aad1e54a8b7e1bd1fee477e57422d41
  sources/scripts/proximity-tick.js.txt:
    sourcePath: scripts/proximity-tick.js
    mode: "100644"
    sha256: 51047bf5f7a60e3769d00e26f81cf1742e5bd105b85217c1977e2f10edd72e49
  sources/scripts/qwen-adapt-agents.js.txt:
    sourcePath: scripts/qwen-adapt-agents.js
    mode: "100644"
    sha256: 4f1b299c33a5bb8826fae9f6a3e8c535fd230bc69bbf64260aa1db1ee16c70d5
  sources/scripts/release-approval-gate.js.txt:
    sourcePath: scripts/release-approval-gate.js
    mode: "100644"
    sha256: adb4d23d761ed9056d20c2a177bdadac2dc404e2a80f0ef3afbace7d5fb31049
  sources/scripts/release-video-suite.js.txt:
    sourcePath: scripts/release-video-suite.js
    mode: "100644"
    sha256: 3fe6e25e27781d6eaf7e4b8c1854fcc2a10cb6f35a668d08b685c9cacea34f74
  sources/scripts/release.sh.txt:
    sourcePath: scripts/release.sh
    mode: "100755"
    sha256: 4af1c38457cff8be3592a7baec5fd1ef5ab421c6fa7735e373e9c22d2adc7000
  sources/scripts/repair.js.txt:
    sourcePath: scripts/repair.js
    mode: "100644"
    sha256: fd4f370af67879d8c5189d3827655d6c54c895d6a04e0eac95d0cd5abd0bb696
  sources/scripts/session-inspect.js.txt:
    sourcePath: scripts/session-inspect.js
    mode: "100644"
    sha256: 95b353fdc2c16075aa793ebddca855d57009bd42c5fda3c7b889f71db8ee7681
  sources/scripts/sessions-cli.js.txt:
    sourcePath: scripts/sessions-cli.js
    mode: "100644"
    sha256: 59284968a588b98644e475cf5da55b2c943aee3e314a3d5d8784cc2ea0d4877d
  sources/scripts/setup-package-manager.js.txt:
    sourcePath: scripts/setup-package-manager.js
    mode: "100644"
    sha256: 4b245f6828b8c18daad27df66282b43ef5b36d4098dc4e52ecf6ca8b949bb6d9
  sources/scripts/setup.js.txt:
    sourcePath: scripts/setup.js
    mode: "100644"
    sha256: f14444dce5e3b5fa0d02a2b2165260dcf878241cd416829021ddb3dbcb139e96
  sources/scripts/skill-create-output.js.txt:
    sourcePath: scripts/skill-create-output.js
    mode: "100644"
    sha256: 11b6c32ee5f665addee3bcf45c7ae7d46ec927c7057e4a6629bc02e21d91d2d7
  sources/scripts/skills-health.js.txt:
    sourcePath: scripts/skills-health.js
    mode: "100644"
    sha256: 0c9b776f3e7a61380d85cdd707430ea61342065c466664c3c948e7064f713fb7
  sources/scripts/status.js.txt:
    sourcePath: scripts/status.js
    mode: "100644"
    sha256: bc54c921e9907ba361975d990e86257f06c4e92160d1c361425fbb6e5c660e62
  sources/scripts/sync-ecc-to-codex.sh.txt:
    sourcePath: scripts/sync-ecc-to-codex.sh
    mode: "100755"
    sha256: 1856de0e67b517c23f8bbcba0f2afc7d47d6bfa1f09c6ebe8f55ff269e70711f
  sources/scripts/ui-canvas.js.txt:
    sourcePath: scripts/ui-canvas.js
    mode: "100755"
    sha256: 77424b57125ad37f70284782919a108e948ea7d4cb4e21bd7d1a7fcbffd46b97
  sources/scripts/uninstall.js.txt:
    sourcePath: scripts/uninstall.js
    mode: "100644"
    sha256: 2496764c5593bad4bbacbe60aa031cb902ac72145fac7d8c3b0863a06fdece90
  sources/scripts/welcome.js.txt:
    sourcePath: scripts/welcome.js
    mode: "100644"
    sha256: b15e7e598ff2841046fd7a53e3f4bdc00f07eef2503eb79c9502b20339088951
  sources/scripts/work-items.js.txt:
    sourcePath: scripts/work-items.js
    mode: "100644"
    sha256: cd52c2603c9d34eb82faca624eaaa157c817f33ef76484dda1ddb083605f823c
  sources/scripts/worktree-lifecycle.js.txt:
    sourcePath: scripts/worktree-lifecycle.js
    mode: "100755"
    sha256: b8c3bb9c5e26f33eb53fd1bd22e5c80a95e500e0f94364f6c3fe62d0f6c23eb6
  sources/src/llm/__init__.py.txt:
    sourcePath: src/llm/__init__.py
    mode: "100644"
    sha256: 7ef57021d01f83bf4e8e7ed141f0eef95b8a669a14416b2ef2c83178cd4b77f8
  sources/src/llm/__main__.py.txt:
    sourcePath: src/llm/__main__.py
    mode: "100644"
    sha256: a5833c0ca6b39c39a981daae85858c162856e24acec453d90df7fae5f1ff57ad
  sources/src/llm/cli/__init__.py.txt:
    sourcePath: src/llm/cli/__init__.py
    mode: "100644"
    sha256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
  sources/src/llm/cli/selector.py.txt:
    sourcePath: src/llm/cli/selector.py
    mode: "100644"
    sha256: d5776cbcbf2d8e03c9d979e6fb4ebda903eae22d4061e596e968ebdac1364f53
  sources/src/llm/core/__init__.py.txt:
    sourcePath: src/llm/core/__init__.py
    mode: "100644"
    sha256: a9e19726432c26586ad9672835b7b63d3e33a6beddf361f9ce28e850597db211
  sources/src/llm/core/interface.py.txt:
    sourcePath: src/llm/core/interface.py
    mode: "100644"
    sha256: 81638d6261f84781405017b569b6c899d46f1b0d7b62aef939fefde074250b80
  sources/src/llm/core/types.py.txt:
    sourcePath: src/llm/core/types.py
    mode: "100644"
    sha256: 1ebd7aa95ef22554c16dee3c7c5bc0ab52bcf628062b05e5b2692a8315b200e5
  sources/src/llm/prompt/__init__.py.txt:
    sourcePath: src/llm/prompt/__init__.py
    mode: "100644"
    sha256: 86b2dda9f522265f76809e663f819a9a7cd21ea8ca1d0373339d667359c537b8
  sources/src/llm/prompt/builder.py.txt:
    sourcePath: src/llm/prompt/builder.py
    mode: "100644"
    sha256: 4fca77fe7b6da8b8f1ca72ef7c7686e8d5b01ab6faad69f5aec110473a4b68f1
  sources/src/llm/prompt/templates/__init__.py.txt:
    sourcePath: src/llm/prompt/templates/__init__.py
    mode: "100644"
    sha256: 32ac1ff04379228e1bec7f8f66cc667d4f7329e6aa6c956b7f20415e58f6b0c5
  sources/src/llm/providers/__init__.py.txt:
    sourcePath: src/llm/providers/__init__.py
    mode: "100644"
    sha256: e58935044e39aab0c8fb252d5f31ed29c0fa73db6bfe19bdc2efd67a1d4bdeb6
  sources/src/llm/providers/astraflow.py.txt:
    sourcePath: src/llm/providers/astraflow.py
    mode: "100644"
    sha256: f27c356187c6a5fe0db8f609c601caab01cedb3249a9befb015c9fe35e383ce7
  sources/src/llm/providers/atlas.py.txt:
    sourcePath: src/llm/providers/atlas.py
    mode: "100644"
    sha256: ffdc86547ca86ee314c0917575d7ae0d24e15871959f20365407a1e79ca0c314
  sources/src/llm/providers/claude.py.txt:
    sourcePath: src/llm/providers/claude.py
    mode: "100644"
    sha256: 3dac5a3b771b088afbc458087f84fc7ba6e96ca35ba66b80115778b1dcc66d0e
  sources/src/llm/providers/constants.py.txt:
    sourcePath: src/llm/providers/constants.py
    mode: "100644"
    sha256: d9fe712962a8de0f0948940e1c7d09a9b7a9f22326d8e37c6f76ae0d5ae59a4d
  sources/src/llm/providers/minimax.py.txt:
    sourcePath: src/llm/providers/minimax.py
    mode: "100644"
    sha256: 9f84d93a721d7e09a881f8ceca92bc7c228e80bbad709452e61ad4d1921486f4
  sources/src/llm/providers/model_config.py.txt:
    sourcePath: src/llm/providers/model_config.py
    mode: "100644"
    sha256: a13616f0ce62bbc4a351372976a84524efffda085f5afa592942698b6d077abd
  sources/src/llm/providers/ollama.py.txt:
    sourcePath: src/llm/providers/ollama.py
    mode: "100644"
    sha256: 5ebe29908da3ac80d104fe67afffb8c2137adb9b25cfc9acc5014b7fe5f8982b
  sources/src/llm/providers/openai.py.txt:
    sourcePath: src/llm/providers/openai.py
    mode: "100644"
    sha256: 5608aee21e9e34204ebcd96f1552faaf3be183013531676f8e245c26c69929a6
  sources/src/llm/providers/openai_compat.py.txt:
    sourcePath: src/llm/providers/openai_compat.py
    mode: "100644"
    sha256: 610704f9f2f2c763a823e14a25e390cafca844e876ae830c6b1676f1bcf2919b
  sources/src/llm/providers/reasoning.py.txt:
    sourcePath: src/llm/providers/reasoning.py
    mode: "100644"
    sha256: c2db157d6219513af3518636a91a00853a40d451fce1f78c1ca41a68ee97937b
  sources/src/llm/providers/resolver.py.txt:
    sourcePath: src/llm/providers/resolver.py
    mode: "100644"
    sha256: 4cf3666678ddc0bc35e70d5379df36facfd8d51d2d497a4a007c8d35bf2b1007
  sources/src/llm/tools/__init__.py.txt:
    sourcePath: src/llm/tools/__init__.py
    mode: "100644"
    sha256: ce52ed0abbd21ca62868a00024fe5b1f1fcd3f6f980bdc701674a9f8279617c4
  sources/src/llm/tools/executor.py.txt:
    sourcePath: src/llm/tools/executor.py
    mode: "100644"
    sha256: 6c76c368bea380e8a03c9bc0b9bf80a0fa173a54d6164f23f2fc47da5192e956
  sources/tests/__init__.py.txt:
    sourcePath: tests/__init__.py
    mode: "100644"
    sha256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
  sources/tests/ci/agent-instruction-safety.test.js.txt:
    sourcePath: tests/ci/agent-instruction-safety.test.js
    mode: "100644"
    sha256: a3c2aee19367c0ccc3a3e4288ef6c49b34ac5f581f038ebdea00064297e5ee2c
  sources/tests/ci/agent-payment-x402-doc.test.js.txt:
    sourcePath: tests/ci/agent-payment-x402-doc.test.js
    mode: "100644"
    sha256: 08b0a1c39e9d89baf4280bb90968effe6709a1f2501dd7d3a1494c0af423edb2
  sources/tests/ci/agent-payment-x402-seller-guard.test.js.txt:
    sourcePath: tests/ci/agent-payment-x402-seller-guard.test.js
    mode: "100644"
    sha256: 48158d0ea7db8f3ca796fd2510f24b728568e224b9977613860e9679a4ddf626
  sources/tests/ci/agent-security-hardening-skill.test.js.txt:
    sourcePath: tests/ci/agent-security-hardening-skill.test.js
    mode: "100644"
    sha256: 34c5a454b17cf383119e6b98d8bc699cc53daf088103f4c524329b51e4e0502c
  sources/tests/ci/agent-yaml-surface.test.js.txt:
    sourcePath: tests/ci/agent-yaml-surface.test.js
    mode: "100644"
    sha256: 7f28eea825f8697eb3da5812903e7644d5a3f6da48223e63493181a133740232
  sources/tests/ci/audit-closed-references.test.js.txt:
    sourcePath: tests/ci/audit-closed-references.test.js
    mode: "100644"
    sha256: 5fbbbcada0e460e25442db83beb2e0bd0e2e06c661be8dd97dec439944972486
  sources/tests/ci/bengali-language-surface.test.js.txt:
    sourcePath: tests/ci/bengali-language-surface.test.js
    mode: "100644"
    sha256: b9f60c26ef959d0a9943ab9ff1ef72d643be15d4dae4964c57f74069f6ef2a4e
  sources/tests/ci/catalog.test.js.txt:
    sourcePath: tests/ci/catalog.test.js
    mode: "100644"
    sha256: 618ef63e5b38c4f741c440224b3cef0a1e197b9b804235bf8b8ddc19d7bf9626
  sources/tests/ci/check-spec-freshness.test.js.txt:
    sourcePath: tests/ci/check-spec-freshness.test.js
    mode: "100644"
    sha256: 48ed67e71c4c5d44da7ceb741184b679967e488c8061135c1cd852861b13f9af
  sources/tests/ci/code-reviewer-false-positive-guard.test.js.txt:
    sourcePath: tests/ci/code-reviewer-false-positive-guard.test.js
    mode: "100644"
    sha256: c8bd20443b697aa0f64b6d25fa2232cd1c289232ee2c842922d577cecbdabb96
  sources/tests/ci/codex-skill-surface.test.js.txt:
    sourcePath: tests/ci/codex-skill-surface.test.js
    mode: "100644"
    sha256: 9b0f8f59381e56c38d2d6f673c48c13722db862877bf472618bb8ecebd3a318c
  sources/tests/ci/command-registry.test.js.txt:
    sourcePath: tests/ci/command-registry.test.js
    mode: "100644"
    sha256: 42ce8a36792e7b383fa7269ab34bf1feca0f5690e5a972348a5fe019dddf34bb
  sources/tests/ci/copilot-packed-install.js.txt:
    sourcePath: tests/ci/copilot-packed-install.js
    mode: "100644"
    sha256: 5bc6ffaea7acc815008f145dc21bb5c785828fa3489b6388af26034d54442f4e
  sources/tests/ci/dependabot-config.test.js.txt:
    sourcePath: tests/ci/dependabot-config.test.js
    mode: "100644"
    sha256: 65b71038eb5283568c092e070dbccb4ff45ada9147e1aa920e1e32097a0fd762
  sources/tests/ci/dynamic-workflow-team-surface.test.js.txt:
    sourcePath: tests/ci/dynamic-workflow-team-surface.test.js
    mode: "100644"
    sha256: db85f4b51ef6ba04f636a7ccb434ebce008ba422c3fdbbcefb0581f1b5e57dbc
  sources/tests/ci/fusion-bundle.test.js.txt:
    sourcePath: tests/ci/fusion-bundle.test.js
    mode: "100644"
    sha256: c9886c722b6d42304ca4479cab7901aa6511ea040df5d7fa90489e42a08c7130
  sources/tests/ci/gan-evaluator-tools.test.js.txt:
    sourcePath: tests/ci/gan-evaluator-tools.test.js
    mode: "100644"
    sha256: c5c6168906428f63e4ced9df702b871fd191083c49df31da5f6a017c94af1c1c
  sources/tests/ci/glob-coverage-discovery.test.js.txt:
    sourcePath: tests/ci/glob-coverage-discovery.test.js
    mode: "100644"
    sha256: df7bd3b41562ac5e929e4e4e28ff197650e38a0fc6a4a73ed9d0dd7d38862ea2
  sources/tests/ci/grok-native-lifecycle.js.txt:
    sourcePath: tests/ci/grok-native-lifecycle.js
    mode: "100644"
    sha256: bec959dd528bef3cb70fd35d613e6f84b38600759e35ee68ce52b91912ba218c
  sources/tests/ci/grok-pin.test.js.txt:
    sourcePath: tests/ci/grok-pin.test.js
    mode: "100644"
    sha256: 0726eb40d703ae520a8432bf50ce8bca769a0eca89304cd5cfe7db870611ee46
  sources/tests/ci/helpers/grok-native-git-fixture.js.txt:
    sourcePath: tests/ci/helpers/grok-native-git-fixture.js
    mode: "100644"
    sha256: 4cc62a8555c46de8641a9068216388b132f88229ad9bdc53ccebefe7deeab46e
  sources/tests/ci/issue-submission-guard-workflow.test.js.txt:
    sourcePath: tests/ci/issue-submission-guard-workflow.test.js
    mode: "100644"
    sha256: 68ff0aeb6e6a95c79ca4209516fd00ddef39798a6dc0372f7a48bbd8a8fd04c8
  sources/tests/ci/issue-submission-guard.test.js.txt:
    sourcePath: tests/ci/issue-submission-guard.test.js
    mode: "100644"
    sha256: 27a8f85f02fc4f99351a348465c7a3840b2f9484a4399a74b54d0f9d2ed0e3b9
  sources/tests/ci/ito-baskets-skill.test.js.txt:
    sourcePath: tests/ci/ito-baskets-skill.test.js
    mode: "100644"
    sha256: 42e07552521fb34bc2c09c53e5df7a9cb069ef04b1e1c4ddfd54ed99479abbd3
  sources/tests/ci/ito-compute-skill.test.js.txt:
    sourcePath: tests/ci/ito-compute-skill.test.js
    mode: "100644"
    sha256: 7f8d4930070c3e405f53dc7388dd047603798234fa9d84d62404cb6cf632afce
  sources/tests/ci/ito-inference-skill.test.js.txt:
    sourcePath: tests/ci/ito-inference-skill.test.js
    mode: "100644"
    sha256: defa2ea87274296dc45d28e2d49a6e27d7661320c33e9ae88b90177868361d92
  sources/tests/ci/ito-training-skill.test.js.txt:
    sourcePath: tests/ci/ito-training-skill.test.js
    mode: "100644"
    sha256: b0f9582932d4c584993276b405cc8bb113287cdf3edf9dc781d10c7d326d6272
  sources/tests/ci/locale-agent-frontmatter.test.js.txt:
    sourcePath: tests/ci/locale-agent-frontmatter.test.js
    mode: "100644"
    sha256: a95cdcfda82da7ffd537e605fd5df0d4d4b887afd900c0e20ffbdd54512ddcb9
  sources/tests/ci/mle-workflow-coverage.test.js.txt:
    sourcePath: tests/ci/mle-workflow-coverage.test.js
    mode: "100644"
    sha256: 11abdf68b435c538e12f7d8df1811d6fbbdb06ccea3b64fdef4d355dad3f1abd
  sources/tests/ci/nasiko-control-plane.test.js.txt:
    sourcePath: tests/ci/nasiko-control-plane.test.js
    mode: "100644"
    sha256: cd297e3b2605e9824e1535b572d30516b7ba062b45d1dccec71789a918d2b0a7
  sources/tests/ci/no-personal-paths.test.js.txt:
    sourcePath: tests/ci/no-personal-paths.test.js
    mode: "100644"
    sha256: b27464a26372cdf1811f8f6f52db018455990334d833206ee0934f2946671d5c
  sources/tests/ci/npmscan-workflow.test.js.txt:
    sourcePath: tests/ci/npmscan-workflow.test.js
    mode: "100644"
    sha256: 1036d864161c5fd86fe75e42fe494a1d21192b1dda3195abfb03a6e7a0c0a1d5
  sources/tests/ci/packed-artifact-lifecycle.js.txt:
    sourcePath: tests/ci/packed-artifact-lifecycle.js
    mode: "100644"
    sha256: e92d1147786ec0825bf80bd131707808ab9f0fbf23313cbebff279a56d82f5d6
  sources/tests/ci/packed-artifact-lifecycle.test.js.txt:
    sourcePath: tests/ci/packed-artifact-lifecycle.test.js
    mode: "100644"
    sha256: 5fefa8058a7e37484b9de9c16859c8010fd95b303d2889f9135ba6322a7e8526
  sources/tests/ci/pr-burst-guard-workflow.test.js.txt:
    sourcePath: tests/ci/pr-burst-guard-workflow.test.js
    mode: "100644"
    sha256: 53074fbd00613e29885c149e27567edde22682d81c32327ccdbbcb2b79d0b5cf
  sources/tests/ci/pr-burst-guard.test.js.txt:
    sourcePath: tests/ci/pr-burst-guard.test.js
    mode: "100644"
    sha256: 51452e91c77dc0b86973c1db5c304d6a7a2064231c940f31d5ea7067f4d23f44
  sources/tests/ci/release-announce-workflow.test.js.txt:
    sourcePath: tests/ci/release-announce-workflow.test.js
    mode: "100644"
    sha256: 7058be56d0619979520dbe0dcca180b391504a9263fe4b3202d34fe0d377e023
  sources/tests/ci/release-packed-artifact-workflow.test.js.txt:
    sourcePath: tests/ci/release-packed-artifact-workflow.test.js
    mode: "100644"
    sha256: 231d9367f4b6c75503a080bc2cfedb2d44b69aea7f9530140d1d7f18c27ebeff
  sources/tests/ci/run-all.test.js.txt:
    sourcePath: tests/ci/run-all.test.js
    mode: "100644"
    sha256: 004f4b65cb61ba17eba5888501b9061fdba5606df33fc3fc6b8ed92d0cc0c1c0
  sources/tests/ci/scan-supply-chain-iocs.test.js.txt:
    sourcePath: tests/ci/scan-supply-chain-iocs.test.js
    mode: "100755"
    sha256: fa6dc86db4f4dc5e49c87e6d7cfe28ff2a0b496edc068a69eb7d22c76a91e0b0
  sources/tests/ci/secret-curl-flags.test.js.txt:
    sourcePath: tests/ci/secret-curl-flags.test.js
    mode: "100644"
    sha256: 10d25fb1c90786ca206060da2db12f300042d0981ad84d62cc82bde7078a1981
  sources/tests/ci/skill-references.test.js.txt:
    sourcePath: tests/ci/skill-references.test.js
    mode: "100644"
    sha256: 1aa313e613c7a1c3660ed80eb6585d24f11be137cf06b232550d5464767b6934
  sources/tests/ci/supply-chain-advisory-sources.test.js.txt:
    sourcePath: tests/ci/supply-chain-advisory-sources.test.js
    mode: "100644"
    sha256: f86b847fe8e8a4e44c62f5958401ab8f0c4d807b636933737a3dcef6630559bc
  sources/tests/ci/supply-chain-watch-workflow.test.js.txt:
    sourcePath: tests/ci/supply-chain-watch-workflow.test.js
    mode: "100644"
    sha256: b1c8b0ef452cfbfca533e40c5033a4f1ff6da9286541ed46ca2a7e8092bd9606
  sources/tests/ci/tasteforge-video-skill.test.js.txt:
    sourcePath: tests/ci/tasteforge-video-skill.test.js
    mode: "100644"
    sha256: 1636aec95afa6acb79192e7838c90e4e8516802de6779d9466d83f4533a63b41
  sources/tests/ci/validate-agents-tools.test.js.txt:
    sourcePath: tests/ci/validate-agents-tools.test.js
    mode: "100644"
    sha256: 9a314498a2a026c6456c0bd84787d50c229c06991dcbe7e7ea4b3383b1f90bcd
  sources/tests/ci/validate-openspec-syntax.test.js.txt:
    sourcePath: tests/ci/validate-openspec-syntax.test.js
    mode: "100644"
    sha256: 08d9a6425fc46f2aadecb85ecfae489bd0d77dd40a304837b1daa8d0626e2d68
  sources/tests/ci/validate-skill-host-compat.test.js.txt:
    sourcePath: tests/ci/validate-skill-host-compat.test.js
    mode: "100644"
    sha256: df3e1720927a4d8c0231078c7056bcd1f5a1bc4532d5b7feb8ee1abdcf711a4a
  sources/tests/ci/validate-workflow-security.test.js.txt:
    sourcePath: tests/ci/validate-workflow-security.test.js
    mode: "100644"
    sha256: 3a131cfa63ceb2548ef461ea429c4afdaec46a7fc7c1b5e36e8f90b53eba795c
  sources/tests/ci/validators.test.js.txt:
    sourcePath: tests/ci/validators.test.js
    mode: "100644"
    sha256: 299600a1208a99cc89b520d105a90116d728e67236ce12f6e5f88bddfc1e2293
  sources/tests/codex-config.test.js.txt:
    sourcePath: tests/codex-config.test.js
    mode: "100644"
    sha256: b6a7698f691761fe52f98bd9d52ac526a49d44d91b3778e93bd05174a10095c8
  sources/tests/codex-native-hooks.test.js.txt:
    sourcePath: tests/codex-native-hooks.test.js
    mode: "100644"
    sha256: 999d7f1175d8292953ef114a486aa997cd7014c365b2edaf7ddb8fef62300500
  sources/tests/commands/command-frontmatter.test.js.txt:
    sourcePath: tests/commands/command-frontmatter.test.js
    mode: "100644"
    sha256: 587a76e79e6fce0d4d13f8df3f06331854fec7d87a87e9e64fb2f6096a2d6fc0
  sources/tests/commands/issue-review.test.js.txt:
    sourcePath: tests/commands/issue-review.test.js
    mode: "100644"
    sha256: 8ce3def98e48f416792f5706625d27fb2c644732ff470dfb5d0483a888d77479
  sources/tests/commands/learn-skill-discovery.test.js.txt:
    sourcePath: tests/commands/learn-skill-discovery.test.js
    mode: "100644"
    sha256: 6454cdd21ec3759088d5ff69b646d483e6962ddf7e12061d0d3edc66dd28429c
  sources/tests/commands/multi-model-wrapper-tokens.test.js.txt:
    sourcePath: tests/commands/multi-model-wrapper-tokens.test.js
    mode: "100644"
    sha256: 2e779079a3edde277c1b4f37cce1630424e63c7e1638eb786ff30689eebe1a5f
  sources/tests/commands/plan-command.test.js.txt:
    sourcePath: tests/commands/plan-command.test.js
    mode: "100644"
    sha256: 6e9e4210cc66302f97648e13f96b5f0048a21dc11d24be5e2631fb5a760ecb7f
  sources/tests/commands/santa-loop.test.js.txt:
    sourcePath: tests/commands/santa-loop.test.js
    mode: "100644"
    sha256: dcd143a62642b4be807abac976e901319b7f2b0900d899f6167ae8a5596023fb
  sources/tests/conftest.py.txt:
    sourcePath: tests/conftest.py
    mode: "100644"
    sha256: ec60fe3cead241e18ca6df7648fb334647cead0818b8a77c3c8a53ca6911940b
  sources/tests/docker/codex-auth-relay.test.js.txt:
    sourcePath: tests/docker/codex-auth-relay.test.js
    mode: "100644"
    sha256: cec665b489e0feffda6e37f3c5edd19c1249e99b6f5a59b5eee4a4fe91fde2f5
  sources/tests/docker/plugin-setup-harness.test.js.txt:
    sourcePath: tests/docker/plugin-setup-harness.test.js
    mode: "100644"
    sha256: 776bcd8255927d2edd3c28bae4393ef61132404408cd0e77cc4f5e24b3ae4f01
  sources/tests/docs/antigravity-guide.test.js.txt:
    sourcePath: tests/docs/antigravity-guide.test.js
    mode: "100644"
    sha256: 3b5f899fb51c3aff45d33c7b7b3beb2d26fe5ec837bf3fd5fd2f9b6c7eda3b86
  sources/tests/docs/autonomous-harness-setup.test.js.txt:
    sourcePath: tests/docs/autonomous-harness-setup.test.js
    mode: "100644"
    sha256: 5feaf0ae778f581f00b7b9b15162e7bf1d11a9161c710b2941e2907b71495782
  sources/tests/docs/canary-watch.test.js.txt:
    sourcePath: tests/docs/canary-watch.test.js
    mode: "100644"
    sha256: 06fda63dfa4575bb948b036640e23a99682ba3fcb6257b6887cdbf637fa47db2
  sources/tests/docs/codex-navigation-map.test.js.txt:
    sourcePath: tests/docs/codex-navigation-map.test.js
    mode: "100644"
    sha256: 4c51478f410caa7d97553821fb50d9c6b34091ff31c8eb7ab13afa965bd88c75
  sources/tests/docs/configure-ecc-install-paths.test.js.txt:
    sourcePath: tests/docs/configure-ecc-install-paths.test.js
    mode: "100644"
    sha256: fd372cca6b99e6ebb99a88f04a4fb7bf1433af5831f3fc35ac853add3524b892
  sources/tests/docs/copilot-support.test.js.txt:
    sourcePath: tests/docs/copilot-support.test.js
    mode: "100644"
    sha256: 24bd93ce76fdd1387baa66d4dec9b876b145c184ce4c17329749ee57cfc76992
  sources/tests/docs/dev-team-skill.test.js.txt:
    sourcePath: tests/docs/dev-team-skill.test.js
    mode: "100644"
    sha256: e70eb00b97a6cf8a169928a242f60fcf50f73f9177b60fd62a51e0544b360fdb
  sources/tests/docs/ecc2-release-surface.test.js.txt:
    sourcePath: tests/docs/ecc2-release-surface.test.js
    mode: "100644"
    sha256: c7d8334e81f32075bf42100775a1f0ac9267967fea7b55142a897e8899ffe194
  sources/tests/docs/evaluator-rag-prototype.test.js.txt:
    sourcePath: tests/docs/evaluator-rag-prototype.test.js
    mode: "100644"
    sha256: 9ff3a32418034dbf1ee522a6e6e22c05a1fde6293128e4b7c17863c05791de97
  sources/tests/docs/github-ops-merge-authority.test.js.txt:
    sourcePath: tests/docs/github-ops-merge-authority.test.js
    mode: "100644"
    sha256: 9c3aa4aa0069056d1b82125f8418ecaaedd9f4f2b620f425d38b41e3d68e4a9a
  sources/tests/docs/harness-adapter-compliance.test.js.txt:
    sourcePath: tests/docs/harness-adapter-compliance.test.js
    mode: "100644"
    sha256: 54a9ae6ae99034424b5ae1d4284f47eda65233999518f1c7965e3436e08dc9c6
  sources/tests/docs/install-identifiers.test.js.txt:
    sourcePath: tests/docs/install-identifiers.test.js
    mode: "100644"
    sha256: 4036af7c9323930c31180b2daedb08b48506de1ffe7f58c6b5719c9e5496715c
  sources/tests/docs/kiro-steering-inclusion.test.js.txt:
    sourcePath: tests/docs/kiro-steering-inclusion.test.js
    mode: "100644"
    sha256: 62086e98bde35a6cea1f32e049da3e99c2f35f6ac4863a516cc673b57764cd7b
  sources/tests/docs/legacy-artifact-inventory.test.js.txt:
    sourcePath: tests/docs/legacy-artifact-inventory.test.js
    mode: "100644"
    sha256: 80d9366cf08ad67e1e22c4466e4029cb3d0c8a8b539fa24618476662d9a727a0
  sources/tests/docs/mcp-management-docs.test.js.txt:
    sourcePath: tests/docs/mcp-management-docs.test.js
    mode: "100644"
    sha256: c47296283a6977610ddcc000f74eba0355ee50c2be3f83e99fc3ea70e3d1d0c6
  sources/tests/docs/mistral-vibe-guide.test.js.txt:
    sourcePath: tests/docs/mistral-vibe-guide.test.js
    mode: "100644"
    sha256: eb2b61b2787a705b12d0fe80059ba74dc8f075429298dfe1cd0fd399c5f82c53
  sources/tests/docs/platform-value-loop.test.js.txt:
    sourcePath: tests/docs/platform-value-loop.test.js
    mode: "100644"
    sha256: e77151d773587c5929e2b4b6ae0341c15f0fbb774da77a4fceeaf78677ab9334
  sources/tests/docs/rag-pipeline-reviewer.test.js.txt:
    sourcePath: tests/docs/rag-pipeline-reviewer.test.js
    mode: "100644"
    sha256: 0e7275cb413ef6c2c5f3057ab719e51a4145a2b42e810fd630f315a34e131875
  sources/tests/docs/rag-production-evaluation.test.js.txt:
    sourcePath: tests/docs/rag-production-evaluation.test.js
    mode: "100644"
    sha256: eee19718d3a7c057193599b622b862755d7e226777ab54d770419d8005fe166c
  sources/tests/docs/release-2.2-copy.test.js.txt:
    sourcePath: tests/docs/release-2.2-copy.test.js
    mode: "100644"
    sha256: 225581953471269319c3dfde24530390b3070c9bc99c9555a20b1d29557110fd
  sources/tests/docs/release-2.2-launch-runbook.test.js.txt:
    sourcePath: tests/docs/release-2.2-launch-runbook.test.js
    mode: "100644"
    sha256: e7ae46cfb223daf0b46fcdfa6430724516c3cd0a7857849bda3d5b780794c143
  sources/tests/docs/stale-pr-salvage-ledger.test.js.txt:
    sourcePath: tests/docs/stale-pr-salvage-ledger.test.js
    mode: "100644"
    sha256: 62261ea04ce3a4cbd6d28b530d470cfa5c126df9d466fdf9262af9384f6d4ffa
  sources/tests/docs/story-lifecycle-errors.test.js.txt:
    sourcePath: tests/docs/story-lifecycle-errors.test.js
    mode: "100644"
    sha256: d4459876b118e523438e407cf93bde1fd0a3cd17fb1842402a8ff76117e305a6
  sources/tests/docs/story-lifecycle-ledger.test.js.txt:
    sourcePath: tests/docs/story-lifecycle-ledger.test.js
    mode: "100644"
    sha256: e3c1bf1ca47d96c6f5a95b472a759be08af0315b3961f2cef59d266bafcc9730
  sources/tests/docs/story-lifecycle-skill.test.js.txt:
    sourcePath: tests/docs/story-lifecycle-skill.test.js
    mode: "100644"
    sha256: c8a1b43d3b7eb15844141e13c299fc8d3967eaf150415257be040e2f334bc044
  sources/tests/docs/story-lifecycle-table-projection.test.js.txt:
    sourcePath: tests/docs/story-lifecycle-table-projection.test.js
    mode: "100644"
    sha256: 9475517ee10d940ab2eca43c907be474abe96de260d798d0c0128c464c061540
  sources/tests/fixtures/context-eval-references.json.txt:
    sourcePath: tests/fixtures/context-eval-references.json
    mode: "100644"
    sha256: 106eb226213d2617e4fb9d3c0bb0b8aaef8b609cbda85b3622090877de1f0eff
  sources/tests/fixtures/docker-plugin-project/package.json.txt:
    sourcePath: tests/fixtures/docker-plugin-project/package.json
    mode: "100644"
    sha256: c91d0aa96fccf91d11c364e80aeb95ad4a3f3a667a22fa3e4d39e595affd6445
  sources/tests/fixtures/fake-claude-plugin.js.txt:
    sourcePath: tests/fixtures/fake-claude-plugin.js
    mode: "100644"
    sha256: 294693619b2c95a3677074809adf533fdd87147b8ac0f3e8cd8bfbb0c171abce
  sources/tests/fixtures/minimax_contract.json.txt:
    sourcePath: tests/fixtures/minimax_contract.json
    mode: "100644"
    sha256: 17b281dbada84c833ed029f1d1c38d8533bd6b146f259c15274490a6a0dd316f
  sources/tests/fixtures/opencode-ts-loader.mjs.txt:
    sourcePath: tests/fixtures/opencode-ts-loader.mjs
    mode: "100644"
    sha256: be6a32b7f0c590829381e8da3a657c4e9caab11bb0406f7a98c698330159b521
  sources/tests/fixtures/rag-production-evaluation/README.md.txt:
    sourcePath: tests/fixtures/rag-production-evaluation/README.md
    mode: "100644"
    sha256: e5b738853ce01ae1e41433a6dd04491a26d192efa9db5909736021a10be02080
  sources/tests/fixtures/rag-production-evaluation/corpus.json.txt:
    sourcePath: tests/fixtures/rag-production-evaluation/corpus.json
    mode: "100644"
    sha256: 66690a60a8283054520758bc2e456fafe5ef5b7df23c89923fa6cb855cee3b25
  sources/tests/fixtures/rag-production-evaluation/harness.js.txt:
    sourcePath: tests/fixtures/rag-production-evaluation/harness.js
    mode: "100644"
    sha256: b95ef4df99d02252b6491c06826455f88aa93624796349106f1396bee0f29527
  sources/tests/fixtures/rails-security/Gemfile.txt:
    sourcePath: tests/fixtures/rails-security/Gemfile
    mode: "100644"
    sha256: d823dcf4dbed73608a5786204c57cfffd93ec25dff9de1e5dae03b952945f0aa
  sources/tests/fixtures/rails-security/Gemfile.lock.txt:
    sourcePath: tests/fixtures/rails-security/Gemfile.lock
    mode: "100644"
    sha256: fa4e2f96e46035a234acae27932a2c25946028e6efaa1f6a59702db7133f291a
  sources/tests/fixtures/rails-security/uploads.rb.txt:
    sourcePath: tests/fixtures/rails-security/uploads.rb
    mode: "100644"
    sha256: b3e40d43580bfac84f93009a738a7fa6b659acdfd182120c23592e3bd8526685
  sources/tests/fixtures/run-guided-install-pty.js.txt:
    sourcePath: tests/fixtures/run-guided-install-pty.js
    mode: "100644"
    sha256: 57350d1b581c10f354c3ed28e2adc6b0f515ac8b43419c6b791e59bfed624cc1
  sources/tests/fixtures/session-start-alias-read-preload.cjs.txt:
    sourcePath: tests/fixtures/session-start-alias-read-preload.cjs
    mode: "100644"
    sha256: 3a89d3f88f89cbddd07b0502e4c937e9cc65dd8ea580084e86d40f258de5aba0
  sources/tests/fixtures/tasteforge-video/final-contract.json.txt:
    sourcePath: tests/fixtures/tasteforge-video/final-contract.json
    mode: "100644"
    sha256: b03e290362c203586db4203bb7fc0e608a1dea45cbaec6852c3ee23a04f181e2
  sources/tests/fixtures/tasteforge-video/reject-continue-without-anchor.json.txt:
    sourcePath: tests/fixtures/tasteforge-video/reject-continue-without-anchor.json
    mode: "100644"
    sha256: 96196e6e2a0ef61359ba35f030419a8138476cbfdf30f194ae0cb04a54f6e545
  sources/tests/fixtures/tasteforge-video/reject-dry-run-false.json.txt:
    sourcePath: tests/fixtures/tasteforge-video/reject-dry-run-false.json
    mode: "100644"
    sha256: 2a48ef87b77d88d9ab842cb33c5713faa0f9414e8bf3458b20e236f7ec83b694
  sources/tests/fixtures/typescript-patterns/examples.ts.txt:
    sourcePath: tests/fixtures/typescript-patterns/examples.ts
    mode: "100644"
    sha256: 77f94a91661e1c4e81a4d26c63333e9b02abcbdba351a2df103a9964a370e95e
  sources/tests/fixtures/typescript-patterns/tsconfig.json.txt:
    sourcePath: tests/fixtures/typescript-patterns/tsconfig.json
    mode: "100644"
    sha256: 8774a39601f6572913404ab55da8182459194d62c7b875d7eb6ff03904cc55f1
  sources/tests/fixtures/ui-canvas/pricing-card.html.txt:
    sourcePath: tests/fixtures/ui-canvas/pricing-card.html
    mode: "100644"
    sha256: f67bb762196eb31797c04e298b26042ed63421d8f878f98ceabab5d89a015d70
  sources/tests/gan-harness.test.js.txt:
    sourcePath: tests/gan-harness.test.js
    mode: "100644"
    sha256: 4c05fe0b7b5bc41861b9eb02211e509d4a0e89e7cab8d7b601c56d0c8965c88f
  sources/tests/hermes-hooks.test.js.txt:
    sourcePath: tests/hermes-hooks.test.js
    mode: "100644"
    sha256: cc42316a974ad2ea6fdbf5bf00310be0f2af5c3d6dba97b26281871274c80961
  sources/tests/hooks/auto-tmux-dev.test.js.txt:
    sourcePath: tests/hooks/auto-tmux-dev.test.js
    mode: "100644"
    sha256: 858fc970565c8124593d4a3bb9346751a36a65c63232bceddb77ebcec6775c53
  sources/tests/hooks/bash-hook-dispatcher.test.js.txt:
    sourcePath: tests/hooks/bash-hook-dispatcher.test.js
    mode: "100644"
    sha256: 4c10491aa6ef3b51060942101f162713a0fb47c15bc660c1db0274cf9c6641a9
  sources/tests/hooks/block-no-verify.test.js.txt:
    sourcePath: tests/hooks/block-no-verify.test.js
    mode: "100644"
    sha256: 7a70d01bac072408c88de30b90bdf9e57d361c2b6b3312ad4fab2c32131a8bc7
  sources/tests/hooks/check-hook-enabled.test.js.txt:
    sourcePath: tests/hooks/check-hook-enabled.test.js
    mode: "100644"
    sha256: 5b4fbb3a9b164bb1b78d864d209326fc7c60b9ebaf250eeda431dcc29bce866f
  sources/tests/hooks/claude-config-dir-routing.test.js.txt:
    sourcePath: tests/hooks/claude-config-dir-routing.test.js
    mode: "100644"
    sha256: ab4f192a612bb00eb26aaf9e8c2e8fb32c229895d9b1c58bd87dbd56fa2a9711
  sources/tests/hooks/clv2-pymanager-launcher.test.js.txt:
    sourcePath: tests/hooks/clv2-pymanager-launcher.test.js
    mode: "100644"
    sha256: 0b46d15bf83b63c55f17aaa017ef0b1f89dfe1c6f0bf0149e3b8c24c6f1c311c
  sources/tests/hooks/config-health-helpers.js.txt:
    sourcePath: tests/hooks/config-health-helpers.js
    mode: "100644"
    sha256: 7401079605ec1595b34e7f5eab05422de13f4f663cc7e4871fe35e18b8ad6e89
  sources/tests/hooks/config-health-parser.test.js.txt:
    sourcePath: tests/hooks/config-health-parser.test.js
    mode: "100644"
    sha256: a7278db5e27ff9f61ebb6c122f8655e8a9b9627d50d33c110d81d2798ae96718
  sources/tests/hooks/config-health.test.js.txt:
    sourcePath: tests/hooks/config-health.test.js
    mode: "100644"
    sha256: 0ff372a02b17b69fef2e833b31e24c617f5e1620ecca200945bb52f4991ff317
  sources/tests/hooks/config-protection.test.js.txt:
    sourcePath: tests/hooks/config-protection.test.js
    mode: "100644"
    sha256: b631f98302dab489ddd7e793f94f4111d0790222848bb67860c3fdbc6ecd9aef
  sources/tests/hooks/context-gate-ownership.test.js.txt:
    sourcePath: tests/hooks/context-gate-ownership.test.js
    mode: "100644"
    sha256: 1ae4003ba79ae81f7faf77ba7bb7c280ed70cc54dd56c1ce519f9b367a498292
  sources/tests/hooks/context-gate.test.js.txt:
    sourcePath: tests/hooks/context-gate.test.js
    mode: "100644"
    sha256: 5cbaffb9ad1249903335b79d5b1c534d1c7ecbb64340866638fa0654a60325c9
  sources/tests/hooks/context-prompt-suggestions.test.js.txt:
    sourcePath: tests/hooks/context-prompt-suggestions.test.js
    mode: "100644"
    sha256: 7c87a854cb1921db533e7e10689feb059f009d1f1629349f29e04c8aa2be8b6e
  sources/tests/hooks/cost-tracker.test.js.txt:
    sourcePath: tests/hooks/cost-tracker.test.js
    mode: "100644"
    sha256: 569e52b11d8c79c82a279189c52ece446e7a2d8d51aeee8a7f9b126422aa1d66
  sources/tests/hooks/cursor-block-no-verify.test.js.txt:
    sourcePath: tests/hooks/cursor-block-no-verify.test.js
    mode: "100644"
    sha256: 9cd07aed1126d9f21e781be06e83ef722dd6d255fd185e7083c785a6cafdf558
  sources/tests/hooks/cursor-hook-dispatchers.test.js.txt:
    sourcePath: tests/hooks/cursor-hook-dispatchers.test.js
    mode: "100644"
    sha256: c131e5e6be720a1be239563a4d963a425a3dfa07a0d59f8f8f006deaddc495fd
  sources/tests/hooks/design-quality-check.test.js.txt:
    sourcePath: tests/hooks/design-quality-check.test.js
    mode: "100644"
    sha256: 204c45cb37e73cb30ca1916e507ba29760f93538813b6ed46102d2f766bbc157
  sources/tests/hooks/desktop-notify.test.js.txt:
    sourcePath: tests/hooks/desktop-notify.test.js
    mode: "100644"
    sha256: 2ab70b697decc34077affaecb75a355826021b524dbbb0a8bcff9675c63120c2
  sources/tests/hooks/detect-project-cache.test.js.txt:
    sourcePath: tests/hooks/detect-project-cache.test.js
    mode: "100644"
    sha256: 9d511ca6aef75810e5f764196cbd62f398c300f538e98597e65038af02352e9b
  sources/tests/hooks/detect-project-nongit.test.js.txt:
    sourcePath: tests/hooks/detect-project-nongit.test.js
    mode: "100644"
    sha256: b51420e0296867c4d0735896069596456dd0fe30dd903314f3939a2deaea0c6b
  sources/tests/hooks/detect-project-worktree.test.js.txt:
    sourcePath: tests/hooks/detect-project-worktree.test.js
    mode: "100644"
    sha256: ec3f1a5d511346050b1c424b03e4127ec0f330ad237207efa34ea68b48826861
  sources/tests/hooks/doc-file-warning.test.js.txt:
    sourcePath: tests/hooks/doc-file-warning.test.js
    mode: "100644"
    sha256: 80936bdabbd58897dad232274373ba133c3a9aed8f8b9bb0144cc9e331784bc5
  sources/tests/hooks/ecc-context-monitor.test.js.txt:
    sourcePath: tests/hooks/ecc-context-monitor.test.js
    mode: "100644"
    sha256: 98a9858d9bd4aa9454b9bbde327b4772dab807a7001ff93af854b78d52bf69bd
  sources/tests/hooks/ecc-metrics-bridge.test.js.txt:
    sourcePath: tests/hooks/ecc-metrics-bridge.test.js
    mode: "100644"
    sha256: 248c5e2d9d5d46bb7d289537294a9dcb5ce8ec8fe6cc7a5e562cec45c7c3707f
  sources/tests/hooks/ecc-notebook-metrics-security.test.js.txt:
    sourcePath: tests/hooks/ecc-notebook-metrics-security.test.js
    mode: "100644"
    sha256: b06dcbea37ed59585bfdd908326de7c9ca252aff3166f46b6ea80be608f4e0eb
  sources/tests/hooks/ecc-notebook-metrics.test.js.txt:
    sourcePath: tests/hooks/ecc-notebook-metrics.test.js
    mode: "100644"
    sha256: fd783b28aeb8440e9e028b14d222b03e876d61eb61580829976921b4d136ab55
  sources/tests/hooks/ecc-statusline-late.test.js.txt:
    sourcePath: tests/hooks/ecc-statusline-late.test.js
    mode: "100644"
    sha256: 370b000f6b2c36b3b3899e9b9fda40c20dd65d2c7d06125634bebfaf96e5d04f
  sources/tests/hooks/ecc-statusline-project-plugins.test.js.txt:
    sourcePath: tests/hooks/ecc-statusline-project-plugins.test.js
    mode: "100644"
    sha256: 5780d97736d1692ef3e436d30f522832dafbb274d0fce99fbe3981eaf176f06d
  sources/tests/hooks/ecc-statusline-usage.test.js.txt:
    sourcePath: tests/hooks/ecc-statusline-usage.test.js
    mode: "100644"
    sha256: d57a7dc5dfee9af11b57b2e4db68f4d33fee060f64f031df4d74aa5889b3436d
  sources/tests/hooks/ecc-statusline.test.js.txt:
    sourcePath: tests/hooks/ecc-statusline.test.js
    mode: "100644"
    sha256: 63aaef7e689b22279119bbee56c0e8bfd11eb2e56285d207f6273cf6684a5afe
  sources/tests/hooks/evaluate-session.test.js.txt:
    sourcePath: tests/hooks/evaluate-session.test.js
    mode: "100644"
    sha256: 8055d9ce660720eec5f19ca9bef6e79aad27ee77201a04064c11cd9e7b22c0ea
  sources/tests/hooks/hook-flags.test.js.txt:
    sourcePath: tests/hooks/hook-flags.test.js
    mode: "100644"
    sha256: c31edb02b2829ddf79f99db16ad1397b31764752376ce019b6034dcf3dceab7f
  sources/tests/hooks/hook-input.test.js.txt:
    sourcePath: tests/hooks/hook-input.test.js
    mode: "100644"
    sha256: d687c361c9096db1a0ee7542b2920cc9b3ab411464749f7c29247be575dc775b
  sources/tests/hooks/hook-watchdog.test.js.txt:
    sourcePath: tests/hooks/hook-watchdog.test.js
    mode: "100644"
    sha256: 6fc8a5b7f0c186bd89ca058684478c85621b44a0e9072bf4ef1f4b03c840ead2
  sources/tests/hooks/hookify-file-race.test.js.txt:
    sourcePath: tests/hooks/hookify-file-race.test.js
    mode: "100644"
    sha256: beec696f72871e9470b74984c91f4dd1679cb583134d81dc82c28e34f81f7935
  sources/tests/hooks/hookify-limits.test.js.txt:
    sourcePath: tests/hooks/hookify-limits.test.js
    mode: "100644"
    sha256: 9da281cda424fb387b59cd85df46f24a9780db6cbea305e863ae0f35b34de19e
  sources/tests/hooks/hookify-registration.test.js.txt:
    sourcePath: tests/hooks/hookify-registration.test.js
    mode: "100644"
    sha256: 22615f5d9467d571e9ec77e56edef18587a79aebf1ceb26a912f9fe8612e6971
  sources/tests/hooks/hookify-runtime.test.js.txt:
    sourcePath: tests/hooks/hookify-runtime.test.js
    mode: "100644"
    sha256: f2df60bbe879857cc427fa583f683d65143517b00cd21bd391337cad16760c70
  sources/tests/hooks/hookify-security.test.js.txt:
    sourcePath: tests/hooks/hookify-security.test.js
    mode: "100644"
    sha256: 3bb29b070529ed46a0dd77f338c9e189f8faaa2eae98b85096efc2a2f564503d
  sources/tests/hooks/hooks-metadata.test.js.txt:
    sourcePath: tests/hooks/hooks-metadata.test.js
    mode: "100644"
    sha256: e79b2d7b1d13309fc3f5f9189ca69f90d95fa2f968848f98cb3d2214cc988fb4
  sources/tests/hooks/hooks.test.js.txt:
    sourcePath: tests/hooks/hooks.test.js
    mode: "100644"
    sha256: 888e5ef3c2ca7de4cf288a18b3056d57c907386694628ef0194b4e6f9eaa0d2f
  sources/tests/hooks/insaits-security-monitor.test.js.txt:
    sourcePath: tests/hooks/insaits-security-monitor.test.js
    mode: "100644"
    sha256: 6015664cbdfce90e2d7bc7ed0674610e46a4e04610f28fa851a1b3a886ee065b
  sources/tests/hooks/insaits-security-wrapper.test.js.txt:
    sourcePath: tests/hooks/insaits-security-wrapper.test.js
    mode: "100644"
    sha256: 2ccb5b1bd5cc4ac64e1f9ed43dc360d8c00123dab92a8932cfb5fe32ab210870
  sources/tests/hooks/mcp-health-check.test.js.txt:
    sourcePath: tests/hooks/mcp-health-check.test.js
    mode: "100644"
    sha256: a8c60eb830ba4e228e9190b262b30e2dfe44f4832ca98f3fd2e84b47f1edbcb2
  sources/tests/hooks/module-extension-hooks.test.js.txt:
    sourcePath: tests/hooks/module-extension-hooks.test.js
    mode: "100644"
    sha256: 81614c0dde450aba7f87920d0e346cdb421beed77ec215e5e8fe4e930373014b
  sources/tests/hooks/module-extension-security.test.js.txt:
    sourcePath: tests/hooks/module-extension-security.test.js
    mode: "100644"
    sha256: f67a70d4ecc0a802edde1a49ddf932635730879a37442bf416cbdbba4709c5be
  sources/tests/hooks/observe-entrypoint-allowlist.test.js.txt:
    sourcePath: tests/hooks/observe-entrypoint-allowlist.test.js
    mode: "100644"
    sha256: 29e3783f436b899954c627009265de60bc5151b157d1e75e2d911cc4a8ed0b7a
  sources/tests/hooks/observe-entrypoint-security.test.js.txt:
    sourcePath: tests/hooks/observe-entrypoint-security.test.js
    mode: "100644"
    sha256: 02baab98281951b4b0e2849a8f3696f06ac5c3d33885c2a73925357dae52467a
  sources/tests/hooks/observe-nosurvive-warning.test.js.txt:
    sourcePath: tests/hooks/observe-nosurvive-warning.test.js
    mode: "100644"
    sha256: e693cb1684033f6b3ca22edd2ce47537f1df041d56bc56a201796a43184e52b3
  sources/tests/hooks/observe-secret-redaction-environment.test.js.txt:
    sourcePath: tests/hooks/observe-secret-redaction-environment.test.js
    mode: "100644"
    sha256: 1503d4523dc16ea0edbe3c7b378698cec21ee48ab0149dd28a7dc29b21ca3e6d
  sources/tests/hooks/observe-secret-redaction.test.js.txt:
    sourcePath: tests/hooks/observe-secret-redaction.test.js
    mode: "100644"
    sha256: 6d07d6d8e120ac3ca3a120b6ba9cdb26631183779812e94e161d56c2ebe5e204
  sources/tests/hooks/observe-signal-counter-race.test.js.txt:
    sourcePath: tests/hooks/observe-signal-counter-race.test.js
    mode: "100644"
    sha256: 9e91d2bc2410285cc955e4faacc9a67221e1736ce7cc08f900cd4a18b0c15860
  sources/tests/hooks/observe-signal-timeout.test.js.txt:
    sourcePath: tests/hooks/observe-signal-timeout.test.js
    mode: "100644"
    sha256: 8a30257d77c56fe633a92ae36374b0b6a4168082172abe79dacbd3c6d1f22463
  sources/tests/hooks/observe-subdirectory-detection.test.js.txt:
    sourcePath: tests/hooks/observe-subdirectory-detection.test.js
    mode: "100644"
    sha256: ea80a81ca56cf055dfecca9e4519b2d8992abafdc0e05383a05a5be5aeafbeaa
  sources/tests/hooks/passthrough-large-stdin.test.js.txt:
    sourcePath: tests/hooks/passthrough-large-stdin.test.js
    mode: "100644"
    sha256: 208ff8292b0a9986848e4a922841fe3268e2feaa93b402f9c389e5efb47f99db
  sources/tests/hooks/plan-canvas-pending-hook.test.js.txt:
    sourcePath: tests/hooks/plan-canvas-pending-hook.test.js
    mode: "100644"
    sha256: 84df3979fb1f743e1664a88d83f4f178f522d2a689c1d77cc7e04737385c6204
  sources/tests/hooks/plan-canvas-sessions-hook.test.js.txt:
    sourcePath: tests/hooks/plan-canvas-sessions-hook.test.js
    mode: "100644"
    sha256: 22e392ad5f6b85dc7cff4c05596d3094102803fc2fc5dfe70a42eaed9ca350b5
  sources/tests/hooks/plugin-hook-bootstrap-no-echo.test.js.txt:
    sourcePath: tests/hooks/plugin-hook-bootstrap-no-echo.test.js
    mode: "100644"
    sha256: 1bfea2b459c5329ec4ca58e5cb58baffd1dcf543a382f0efbca52b6db92faf8f
  sources/tests/hooks/plugin-hook-bootstrap.test.js.txt:
    sourcePath: tests/hooks/plugin-hook-bootstrap.test.js
    mode: "100644"
    sha256: 2c0188d82c528a185cb8f8810c5bb86b9e7705a24de6ad15e45bfde73be2ee41
  sources/tests/hooks/post-bash-hooks.test.js.txt:
    sourcePath: tests/hooks/post-bash-hooks.test.js
    mode: "100644"
    sha256: 23acbf35bee43e75ccf86caa9a77b630f23a603b306d71b152ea1977a8463caa
  sources/tests/hooks/post-edit-typecheck.test.js.txt:
    sourcePath: tests/hooks/post-edit-typecheck.test.js
    mode: "100644"
    sha256: add7f6b6e393e4059622d2a82a5ade65a596f7e8601427466e8d3651a6c950e3
  sources/tests/hooks/posttooluse-dispatcher.test.js.txt:
    sourcePath: tests/hooks/posttooluse-dispatcher.test.js
    mode: "100644"
    sha256: daa314bb39df5c8542563ab8a7e9296fd9175decb8cadfcd8613909a02640d67
  sources/tests/hooks/pre-bash-dev-server-block.test.js.txt:
    sourcePath: tests/hooks/pre-bash-dev-server-block.test.js
    mode: "100644"
    sha256: 57af075d51bac86e0f6a1eb8f352ad4802aab925370a89bf35a74bf021daf38f
  sources/tests/hooks/pre-bash-reminders.test.js.txt:
    sourcePath: tests/hooks/pre-bash-reminders.test.js
    mode: "100644"
    sha256: b00e5abf62e7d457b5b9322f8736b8a75f2ab18b7289f4aa10e777ff8419de4e
  sources/tests/hooks/pre-bash-tmux-reminder.test.js.txt:
    sourcePath: tests/hooks/pre-bash-tmux-reminder.test.js
    mode: "100644"
    sha256: 533f1e0c857e8ad8c2dde342de43977fe38883aa8d695457da39bf07cc54a0d2
  sources/tests/hooks/pre-compact.test.js.txt:
    sourcePath: tests/hooks/pre-compact.test.js
    mode: "100644"
    sha256: 2f107f0f1c6130a926a79e2b9099b8847bb9b714370ea8c30f7b8ad6a05bb629
  sources/tests/hooks/quality-gate.test.js.txt:
    sourcePath: tests/hooks/quality-gate.test.js
    mode: "100644"
    sha256: 139cfb519f7a7ce92139aefb7dd9efa85c35fbf3dbe0ee2a5e097d8c757073cf
  sources/tests/hooks/registered-profile-root.test.js.txt:
    sourcePath: tests/hooks/registered-profile-root.test.js
    mode: "100644"
    sha256: cfcb5f328c11558b880263b2ba9cec1aeee31efef52e27104c58939786905f9c
  sources/tests/hooks/run-with-flags-no-output.test.js.txt:
    sourcePath: tests/hooks/run-with-flags-no-output.test.js
    mode: "100644"
    sha256: 68084ca9706d97db806a0145f5dbee58beda1c895563f9ff639c2c1337af1aba
  sources/tests/hooks/run-with-flags-truncation.test.js.txt:
    sourcePath: tests/hooks/run-with-flags-truncation.test.js
    mode: "100644"
    sha256: 214a9ec45ca2ecef85828f14a163415bbb8511901cd1807003e6d30e683469cb
  sources/tests/hooks/session-activity-tracker.test.js.txt:
    sourcePath: tests/hooks/session-activity-tracker.test.js
    mode: "100644"
    sha256: fb92b769c3f2d9b895ab9d346f3b5f1f50d1cc3d917bc7db5981bd76c3147d31
  sources/tests/hooks/session-end.test.js.txt:
    sourcePath: tests/hooks/session-end.test.js
    mode: "100644"
    sha256: b98136a8ba1d0358902411bdad1b7e8c6b99d2307bcf5ac6940c8c06e5d0fe7e
  sources/tests/hooks/session-start-alias-unavailable.test.js.txt:
    sourcePath: tests/hooks/session-start-alias-unavailable.test.js
    mode: "100644"
    sha256: 7200cec82a584b67783dd88217e5aca0092aeba24f044991ba33e8a1ba44cf89
  sources/tests/hooks/skill-run-tracker.test.js.txt:
    sourcePath: tests/hooks/skill-run-tracker.test.js
    mode: "100644"
    sha256: 40b1ecf6e4752f1f2b0151c1b1b9b1d03c5b663c05bbeb066e021adb89ec4090
  sources/tests/hooks/stop-format-typecheck.test.js.txt:
    sourcePath: tests/hooks/stop-format-typecheck.test.js
    mode: "100644"
    sha256: 3454fa7b427c57e759bf754c81aee252b7b48c9da0e03048e3ca00f62aa9e3df
  sources/tests/hooks/stop-hooks-stdout.test.js.txt:
    sourcePath: tests/hooks/stop-hooks-stdout.test.js
    mode: "100644"
    sha256: 732adf39d9ea2a4197ba3d1a09d8d42dd9a42ff0852c8e310123bc50d188bc77
  sources/tests/hooks/suggest-compact.test.js.txt:
    sourcePath: tests/hooks/suggest-compact.test.js
    mode: "100644"
    sha256: 7fcbffb0d0c364d29eb8493ffaef024bb7239c8d79b46e14fdbf2867d87fd33f
  sources/tests/hooks/test_insaits_security_monitor.py.txt:
    sourcePath: tests/hooks/test_insaits_security_monitor.py
    mode: "100644"
    sha256: 499b98f944dcfdbfdc52a45a4e2370cc4db844c392288b135664945b9f3265c7
  sources/tests/hooks/workspace-formatter.test.js.txt:
    sourcePath: tests/hooks/workspace-formatter.test.js
    mode: "100644"
    sha256: 2df8072db84acd2f17497139e276b2a953e839ff96da2c672dd853f245b76bb1
  sources/tests/integration/hooks.test.js.txt:
    sourcePath: tests/integration/hooks.test.js
    mode: "100644"
    sha256: 0e284dedf2cbbf0b89d71c178831cdbe5f9c7cab752d336579abee1ed7fe4e95
  sources/tests/integration/plan-canvas-e2e.test.js.txt:
    sourcePath: tests/integration/plan-canvas-e2e.test.js
    mode: "100644"
    sha256: 084f18c30eedfb5db016443771ec48da11c9465f0575f25f308a0a89b15b5702
  sources/tests/integration/ui-canvas-e2e.test.js.txt:
    sourcePath: tests/integration/ui-canvas-e2e.test.js
    mode: "100644"
    sha256: c201105fa45304f7759cfc48ed020908bd9fd878c468466e399a615c8e2dc881
  sources/tests/lib/agent-compress.test.js.txt:
    sourcePath: tests/lib/agent-compress.test.js
    mode: "100644"
    sha256: 50db3c9e918d8ef8a784c64eaf794e1fe9ca037917c3914616080df8975f28dc
  sources/tests/lib/agent-data-home.test.js.txt:
    sourcePath: tests/lib/agent-data-home.test.js
    mode: "100644"
    sha256: f96af51dd67aadfff88948af133d68f71656a0b54a7a2dc2e4ffa4ff8ee960b4
  sources/tests/lib/agent-proximity-projection.test.js.txt:
    sourcePath: tests/lib/agent-proximity-projection.test.js
    mode: "100644"
    sha256: 916780664923469ce940a85b38cb276e55e895a337a64c0dd97b9197fafeccea
  sources/tests/lib/agent-proximity-shadow-trail.test.js.txt:
    sourcePath: tests/lib/agent-proximity-shadow-trail.test.js
    mode: "100644"
    sha256: 72e67ae1f79b32fdbb2a1d211257525eb092092a2045d03076215e45395ded2c
  sources/tests/lib/agent-proximity.test.js.txt:
    sourcePath: tests/lib/agent-proximity.test.js
    mode: "100644"
    sha256: 18a0b8bb35d3661f53d9c1c0501194a41eb45c1a82d452f8c963fb1c8fc5fb34
  sources/tests/lib/agent-tool-map.test.js.txt:
    sourcePath: tests/lib/agent-tool-map.test.js
    mode: "100644"
    sha256: 96b89c0aceffa1ecd1999d139a7e0b391ff642ce037543a2e7eff925c1dbcdee
  sources/tests/lib/antigravity-cli-bootstrap.test.js.txt:
    sourcePath: tests/lib/antigravity-cli-bootstrap.test.js
    mode: "100644"
    sha256: 92036b23a1af2397e7ced06e3cc7a66ba75c5c8fd99c2dbed3ff885b9f6f3a3f
  sources/tests/lib/antigravity-hook-bridge.test.js.txt:
    sourcePath: tests/lib/antigravity-hook-bridge.test.js
    mode: "100644"
    sha256: f1f557c8342b02a6c87083cc78d26a26ad4e0c51e6400c308e8650aefc257dd8
  sources/tests/lib/antigravity-hook-consent.test.js.txt:
    sourcePath: tests/lib/antigravity-hook-consent.test.js
    mode: "100644"
    sha256: ea4e6af4b0b3013fe53de243591cc6d735dc19859756e9d14b91beb68325515f
  sources/tests/lib/antigravity-install-target.test.js.txt:
    sourcePath: tests/lib/antigravity-install-target.test.js
    mode: "100644"
    sha256: 87193e29762073412979db810140495177151a6ead31b339354b5c596fceca3d
  sources/tests/lib/antigravity-legacy-migration.test.js.txt:
    sourcePath: tests/lib/antigravity-legacy-migration.test.js
    mode: "100644"
    sha256: eb6138bfb8a55970957c255dfd87ba2cb7a0467f3a417dabb42c64c690282831
  sources/tests/lib/antigravity-lifecycle.test.js.txt:
    sourcePath: tests/lib/antigravity-lifecycle.test.js
    mode: "100644"
    sha256: 2aab273c9623e4425cb7907d9906820d5774f425aaf9eb8ea902c0fb63eddf79
  sources/tests/lib/antigravity-mcp-policy.test.js.txt:
    sourcePath: tests/lib/antigravity-mcp-policy.test.js
    mode: "100644"
    sha256: 8b46a573a568a1d2225528e67b8b571f820212d0a52a27e6cc2fd88506951e06
  sources/tests/lib/antigravity-rule.test.js.txt:
    sourcePath: tests/lib/antigravity-rule.test.js
    mode: "100644"
    sha256: b593c4390c59efd20be28d70bd6a3d9d861cdeed67da93bf891010a0cac8867f
  sources/tests/lib/antigravity-tier1.test.js.txt:
    sourcePath: tests/lib/antigravity-tier1.test.js
    mode: "100644"
    sha256: a22b24f25181a3ded08f5d1fffe47f9941888d1c28a1cdddf4b893651ee60586
  sources/tests/lib/astra-review-codex.test.js.txt:
    sourcePath: tests/lib/astra-review-codex.test.js
    mode: "100644"
    sha256: c2bd4b532a49d8e80287d45e1dadd486e399d3625586c2a62363da5d67a331a3
  sources/tests/lib/astra-review-fix.test.js.txt:
    sourcePath: tests/lib/astra-review-fix.test.js
    mode: "100644"
    sha256: 79c2c723c2506ff76f4a6a7d465ed429186e8f23691b4458732d58d871e5676b
  sources/tests/lib/astra-review-prompt.test.js.txt:
    sourcePath: tests/lib/astra-review-prompt.test.js
    mode: "100644"
    sha256: 5f1ef3eb8d4d95244f84f108584468faadcbe177e323884d47f7e7e24bcaa14d
  sources/tests/lib/astra-review-scope.test.js.txt:
    sourcePath: tests/lib/astra-review-scope.test.js
    mode: "100644"
    sha256: 1c0a3ddd54723ba88e634598e6b17798426ac8732d081abb19a6eccf830c04aa
  sources/tests/lib/atomic-write.test.js.txt:
    sourcePath: tests/lib/atomic-write.test.js
    mode: "100644"
    sha256: 64a0442dbb9d375384f2f2792b971b562142990c4ea075fbd4bb999d4d71fb06
  sources/tests/lib/changed-files-store.test.js.txt:
    sourcePath: tests/lib/changed-files-store.test.js
    mode: "100644"
    sha256: 01d61c8b14e478bf456b435d3ca5268b872f5471ffdb4e540ef0a53d55baefd0
  sources/tests/lib/claude-commit-attribution.test.js.txt:
    sourcePath: tests/lib/claude-commit-attribution.test.js
    mode: "100644"
    sha256: 0b7136c9beae4c7d355a00fdfb0cba83e737b2a6e09435e9b715e1d3b5a2f7d3
  sources/tests/lib/claude-config-tilde.test.js.txt:
    sourcePath: tests/lib/claude-config-tilde.test.js
    mode: "100644"
    sha256: db7ea1da7e5e63fe130ddbd71f201fdfc04d194b96ab3337586b32512798b731
  sources/tests/lib/claude-history-alias-unavailable.test.js.txt:
    sourcePath: tests/lib/claude-history-alias-unavailable.test.js
    mode: "100644"
    sha256: 48fe2cdced434902f97168fc0135a86e7b9c3a424f210d3fe5bb86c1d956bfd9
  sources/tests/lib/claude-plugin-setup.test.js.txt:
    sourcePath: tests/lib/claude-plugin-setup.test.js
    mode: "100644"
    sha256: b07e4f579db803cff07605b24b867468d57f441bc194fb52134eb92749c61b9f
  sources/tests/lib/claude-scope-migration.test.js.txt:
    sourcePath: tests/lib/claude-scope-migration.test.js
    mode: "100644"
    sha256: b6335548158c0b441e661e77460638ea59a7a151bd5207ee07c6cb67f5b4b9e5
  sources/tests/lib/claude-settings-array.test.js.txt:
    sourcePath: tests/lib/claude-settings-array.test.js
    mode: "100644"
    sha256: e21bfaaacffe56543f944b30488fa1f192274515a1157d6d1a91e94105fcabca
  sources/tests/lib/claude-settings-lock.test.js.txt:
    sourcePath: tests/lib/claude-settings-lock.test.js
    mode: "100644"
    sha256: 4ca0b2eb611b15d250bf608cbe71de6385b969c30578584184dc136688490aca
  sources/tests/lib/claude-settings.test.js.txt:
    sourcePath: tests/lib/claude-settings.test.js
    mode: "100644"
    sha256: bf4ff12f9173f2ae9245d532b08c4602650c5c018446803a67002da7d666808b
  sources/tests/lib/codex-legacy-sync.test.js.txt:
    sourcePath: tests/lib/codex-legacy-sync.test.js
    mode: "100644"
    sha256: a46ea3c01e55b7f4e79bd7035d1d6d08ec50702e16e0337078873089bf54a9ca
  sources/tests/lib/codex-plugin-setup.test.js.txt:
    sourcePath: tests/lib/codex-plugin-setup.test.js
    mode: "100644"
    sha256: 2e8e9e29e14b9b4c276309c0425a0a5b3ab51e4cc158a8e7f782bd41a78d053d
  sources/tests/lib/command-plugin-root.test.js.txt:
    sourcePath: tests/lib/command-plugin-root.test.js
    mode: "100644"
    sha256: cb007348d654ae4f79a5e421c736340b1ffacedff7c3b2a618b2ca16c06be52c
  sources/tests/lib/compute-sponsor.test.js.txt:
    sourcePath: tests/lib/compute-sponsor.test.js
    mode: "100644"
    sha256: 6c445a560d580c996654c0b8f0251a0d908221a930a8fa772a9a7158755ddc21
  sources/tests/lib/context-carrier-fixture.test.js.txt:
    sourcePath: tests/lib/context-carrier-fixture.test.js
    mode: "100644"
    sha256: 5028a471f17ff375125c1430cab40662022175e1bbec92a879448cfad0eac33e
  sources/tests/lib/context-gate-state.test.js.txt:
    sourcePath: tests/lib/context-gate-state.test.js
    mode: "100644"
    sha256: 46a64bf50fbd76fdfe0107a512fe4e98208e25341f0d44e16e718bd195ca9e1c
  sources/tests/lib/context-neighbors.test.js.txt:
    sourcePath: tests/lib/context-neighbors.test.js
    mode: "100644"
    sha256: 3b62b72d362de0cfc6eb3d5d826c7f46e63b21c9a78d8252eadb0d851492b4fa
  sources/tests/lib/context-pack-registry.test.js.txt:
    sourcePath: tests/lib/context-pack-registry.test.js
    mode: "100644"
    sha256: c1c42150c17a3ae1f1705de0dac47f36d7fffcafe3f83ddd28405f7a53ffcf7f
  sources/tests/lib/context-resources.test.js.txt:
    sourcePath: tests/lib/context-resources.test.js
    mode: "100644"
    sha256: 06162c8317f94efdd43cf091f52999dcbad5d97eac268e1c58237577b89d15c3
  sources/tests/lib/context-workflow-intent.test.js.txt:
    sourcePath: tests/lib/context-workflow-intent.test.js
    mode: "100644"
    sha256: 82d2f6cd8e66dea10ea61c4645772cec8531036492fd1d412a26f5df17b2e5b5
  sources/tests/lib/control-pane-actions.test.js.txt:
    sourcePath: tests/lib/control-pane-actions.test.js
    mode: "100644"
    sha256: 9d1eb1b9dff4cb924d2461b66287785aa0cecbb96952472d8f2cef772dfbfaf3
  sources/tests/lib/control-pane-contention.test.js.txt:
    sourcePath: tests/lib/control-pane-contention.test.js
    mode: "100644"
    sha256: fae97e2e6bb05c96b65905e12dc496780c434ed8457aac37560eb551f3eeb87c
  sources/tests/lib/control-pane-message-sink.test.js.txt:
    sourcePath: tests/lib/control-pane-message-sink.test.js
    mode: "100644"
    sha256: 4919f1b8a64d9e7b9852741941b307f7531c809abeb4b97f643bbd696c4d4470
  sources/tests/lib/control-pane-output.test.js.txt:
    sourcePath: tests/lib/control-pane-output.test.js
    mode: "100644"
    sha256: 7515c9afb177bbd3570f9c2861b02b098b082424108f10caf1e697b5198b47a6
  sources/tests/lib/control-pane-proximity.test.js.txt:
    sourcePath: tests/lib/control-pane-proximity.test.js
    mode: "100644"
    sha256: 247d8b221562d113dd5de0b756b1be547794de382f1972cab0daa6396b6b6cd5
  sources/tests/lib/control-pane-state.test.js.txt:
    sourcePath: tests/lib/control-pane-state.test.js
    mode: "100644"
    sha256: 44b0ec980ef65b47569463f6e1e3734a15f17ec743e06eaadb2d57dc872ea475
  sources/tests/lib/control-pane-ui.test.js.txt:
    sourcePath: tests/lib/control-pane-ui.test.js
    mode: "100644"
    sha256: cfe3b4fc19cac250bb2000d8545e9ac09f6a6827c924f9f97ddf4152ca1bcaa2
  sources/tests/lib/control-plane-view-ui-a11y.test.js.txt:
    sourcePath: tests/lib/control-plane-view-ui-a11y.test.js
    mode: "100644"
    sha256: d148be4433d2c84d34d0a79ddbc43617c4d9a91d13a1137f5398f4dd181049ef
  sources/tests/lib/control-plane-view-ui.test.js.txt:
    sourcePath: tests/lib/control-plane-view-ui.test.js
    mode: "100644"
    sha256: 50da564fa1fa38d89504129b19faeec7695d8922f2ec188ffbe40429fb4dacd4
  sources/tests/lib/control-plane-view.test.js.txt:
    sourcePath: tests/lib/control-plane-view.test.js
    mode: "100644"
    sha256: 52795f117e03041243cd3db8c3babeb808c59689cd86c3bb9de32417973f08b5
  sources/tests/lib/copilot-install-target.test.js.txt:
    sourcePath: tests/lib/copilot-install-target.test.js
    mode: "100644"
    sha256: 8c74005a081f5745bc85df44763fa62e04e999ed6545b1ff46532b7148242d47
  sources/tests/lib/copilot-script-boundary.test.js.txt:
    sourcePath: tests/lib/copilot-script-boundary.test.js
    mode: "100644"
    sha256: 189d0366b88192f38d1e391f9f2c23d50bb6549e89962fb573e7ffdd0eb015a2
  sources/tests/lib/cursor-agent-names.test.js.txt:
    sourcePath: tests/lib/cursor-agent-names.test.js
    mode: "100644"
    sha256: 24f79dde75202fc9e3f75c7641720f6f54c13cc80a87d6ebc3a78ffabf8cfa13
  sources/tests/lib/dev-command.test.js.txt:
    sourcePath: tests/lib/dev-command.test.js
    mode: "100644"
    sha256: 16bb4613d11424241091326dc446b39530e065ff521420dc32f83cba49426e66
  sources/tests/lib/dry-run.test.js.txt:
    sourcePath: tests/lib/dry-run.test.js
    mode: "100644"
    sha256: 322c5b5cac41db28a3769e85727fa3b0f4f53b4231a2e0538c4a6b88fc514b8d
  sources/tests/lib/eval-harness/canonical.test.js.txt:
    sourcePath: tests/lib/eval-harness/canonical.test.js
    mode: "100644"
    sha256: fed9e16490cf963829ec5c5c60d25b2ac41ac8f206d3b201168739f5d2d42163
  sources/tests/lib/eval-harness/capsule.test.js.txt:
    sourcePath: tests/lib/eval-harness/capsule.test.js
    mode: "100644"
    sha256: 182615a2840490d7b44a494dfc92cf0fa3ca429cb8bc15668cf13d2f8a51923e
  sources/tests/lib/eval-harness/cli.test.js.txt:
    sourcePath: tests/lib/eval-harness/cli.test.js
    mode: "100644"
    sha256: 924106000c10afed7a8e6781ab10ca076f2ac5b4920e4d2aca630c457c55a0c9
  sources/tests/lib/eval-harness/envelope.test.js.txt:
    sourcePath: tests/lib/eval-harness/envelope.test.js
    mode: "100644"
    sha256: 336d84a702e2148422509fea8082584fc6099a0a3bb977dd96792713c337a769
  sources/tests/lib/eval-harness/gate.test.js.txt:
    sourcePath: tests/lib/eval-harness/gate.test.js
    mode: "100644"
    sha256: 499b0c8b269b6ba61ce92dab83fbe020a662880b6ada848af6dc3dc7f3eee7c9
  sources/tests/lib/eval-harness/helpers.js.txt:
    sourcePath: tests/lib/eval-harness/helpers.js
    mode: "100644"
    sha256: fd372f94363e78aae1d1596634a249cce86218d8a37b89de09bc5dc6bec6f376
  sources/tests/lib/eval-harness/receipt.test.js.txt:
    sourcePath: tests/lib/eval-harness/receipt.test.js
    mode: "100644"
    sha256: 9ff5c05ee82c1de942e88341c636101200b056c1c61f2c45507586c7087544c4
  sources/tests/lib/eval-harness/replay-async.test.js.txt:
    sourcePath: tests/lib/eval-harness/replay-async.test.js
    mode: "100644"
    sha256: aebb4e62800bb87768ce12959da6bb0b23dbe6c22176ee715b72fe518fbc0780
  sources/tests/lib/eval-harness/replay.test.js.txt:
    sourcePath: tests/lib/eval-harness/replay.test.js
    mode: "100644"
    sha256: 11f35e5b36af08fad46a3da4c3a3232a34a2f59ed761f52bfa9b9750fae0e470
  sources/tests/lib/eval-harness/retrospective.test.js.txt:
    sourcePath: tests/lib/eval-harness/retrospective.test.js
    mode: "100644"
    sha256: a730718d09057711ffacc05718a6300cc61941aaa1a49dd46d28817982ac2d64
  sources/tests/lib/eval-harness/security.test.js.txt:
    sourcePath: tests/lib/eval-harness/security.test.js
    mode: "100644"
    sha256: 01338815fbfe32be15576cb88c0f5190d07ed744172a4f7bbf83c1ef6ce66bb3
  sources/tests/lib/extracted-resolver-wsl.test.js.txt:
    sourcePath: tests/lib/extracted-resolver-wsl.test.js
    mode: "100644"
    sha256: 5fb2862016b7d1d6b136155bb32e5c3c03b5675b33e4567c238e5f7c5fd99dc3
  sources/tests/lib/feedback-links.test.js.txt:
    sourcePath: tests/lib/feedback-links.test.js
    mode: "100644"
    sha256: b4addb7b8d8ee2ddbd59f1242b0ad3aca32264a762e3024968d459f7a322ebe8
  sources/tests/lib/file-tail.test.js.txt:
    sourcePath: tests/lib/file-tail.test.js
    mode: "100644"
    sha256: 30280917f08957ef117b52005c856f5cf4b0b0f8e460f78808d2b5b4a2c024ee
  sources/tests/lib/github-coordination-branches.test.js.txt:
    sourcePath: tests/lib/github-coordination-branches.test.js
    mode: "100644"
    sha256: 51df4508bc6f332c0f643115a903a00c55ec05dff257664f4696c70ff8430ea0
  sources/tests/lib/github-coordination-gh-api.test.js.txt:
    sourcePath: tests/lib/github-coordination-gh-api.test.js
    mode: "100644"
    sha256: 3910694f6bbfe332b47336c8cd390887c9cb7036e9325af057567b5ff59568b7
  sources/tests/lib/github-coordination-policy.test.js.txt:
    sourcePath: tests/lib/github-coordination-policy.test.js
    mode: "100644"
    sha256: 70d9f2d77818710ce600cb9d9c2de8b220cf8dc9aa3d190a61e01612268088e9
  sources/tests/lib/github-coordination-store.test.js.txt:
    sourcePath: tests/lib/github-coordination-store.test.js
    mode: "100644"
    sha256: 8c2ddc54e7b683b5544d504f07a70ffbb3a5938f8682c05fccfb6680806af9ca
  sources/tests/lib/github-coordination.test.js.txt:
    sourcePath: tests/lib/github-coordination.test.js
    mode: "100644"
    sha256: 39a273a59df5ab259cd8731246a346f062443b0f3840f16bdb6675ea924a8514
  sources/tests/lib/github-origin.test.js.txt:
    sourcePath: tests/lib/github-origin.test.js
    mode: "100644"
    sha256: cd495fc3a446f56458db1c7c099d1674b8ca4a594bde28eb0b4b9512e1eddfbc
  sources/tests/lib/grok-canonical-install.test.js.txt:
    sourcePath: tests/lib/grok-canonical-install.test.js
    mode: "100644"
    sha256: 0cda25a3a4977b18ecc8d2929724169ec7b68f1017a77e048a2aa39366e625b9
  sources/tests/lib/grok-harness-adapter.test.js.txt:
    sourcePath: tests/lib/grok-harness-adapter.test.js
    mode: "100644"
    sha256: 7c5ebb267a374953f514b893fc0496870757eaff162449a51f7f408872e9d915
  sources/tests/lib/grok-source-transport.test.js.txt:
    sourcePath: tests/lib/grok-source-transport.test.js
    mode: "100644"
    sha256: 53e0c2a985eb51eb6509601e496dbf1a58c05cb6b2c3e62c207c217602fbe4ba
  sources/tests/lib/guarded-write.test.js.txt:
    sourcePath: tests/lib/guarded-write.test.js
    mode: "100644"
    sha256: 11f89f48e59311129df5cbf759f3bc1d747ddcc43366f4dbf745f7d03719e6c9
  sources/tests/lib/harness-capabilities.test.js.txt:
    sourcePath: tests/lib/harness-capabilities.test.js
    mode: "100644"
    sha256: 83c25c8f9b8c6339c3c7b2dbba4155f08937cb5fed9aa0228e637d34c369a8e6
  sources/tests/lib/helpers/assert-file-postimage.js.txt:
    sourcePath: tests/lib/helpers/assert-file-postimage.js
    mode: "100644"
    sha256: 6890a9663cce8ce323d1aa0407f2c7869aaee6a8b141d6bd52b9f0b916684cbe
  sources/tests/lib/helpers/command-log-worker.js.txt:
    sourcePath: tests/lib/helpers/command-log-worker.js
    mode: "100644"
    sha256: c4132d2a88493af5290d9187c55c1f041ec3431a610b580648c513bef7c7facb
  sources/tests/lib/helpers/context-carrier-fixture.js.txt:
    sourcePath: tests/lib/helpers/context-carrier-fixture.js
    mode: "100644"
    sha256: ecd08634fbcb6b3ce6d3cadd09df1ff0fb1bcf58fd61c07ff8dc6e4402d79ec0
  sources/tests/lib/helpers/context-fixture.js.txt:
    sourcePath: tests/lib/helpers/context-fixture.js
    mode: "100644"
    sha256: bf9ee236c97895f66464b2256d6bca1fbf8dccc906ca30460b8ae48a5e380026
  sources/tests/lib/helpers/context-suggestion-clock.js.txt:
    sourcePath: tests/lib/helpers/context-suggestion-clock.js
    mode: "100644"
    sha256: dda4ea194c7d0f6881bea3c99127c45bfe168d2c916d4fab10ec201ac3e6bb1e
  sources/tests/lib/helpers/control-pane-contention-server.js.txt:
    sourcePath: tests/lib/helpers/control-pane-contention-server.js
    mode: "100644"
    sha256: 0248a96c1968025b8c120f32c9bab6397e5ce6268f6150c1ab2c86da2a8ab8f7
  sources/tests/lib/helpers/load-with-file-system.js.txt:
    sourcePath: tests/lib/helpers/load-with-file-system.js
    mode: "100644"
    sha256: 5e12d4079c9f994f0fd30b96fbdea1c81a94e033faf2ce775a550376f3f3f46d
  sources/tests/lib/helpers/mini-test-runner.js.txt:
    sourcePath: tests/lib/helpers/mini-test-runner.js
    mode: "100644"
    sha256: b7c27c5147a3ad1e1b3785505b34bc48b8e49053d91830d652b01e36973e2475
  sources/tests/lib/helpers/plugin-bootstrap-epipe.js.txt:
    sourcePath: tests/lib/helpers/plugin-bootstrap-epipe.js
    mode: "100644"
    sha256: 191430ab2ae94669376531a3f0af5c074fad2cf531985aaa467c1104b6cf29d3
  sources/tests/lib/helpers/session-alias-worker.js.txt:
    sourcePath: tests/lib/helpers/session-alias-worker.js
    mode: "100644"
    sha256: 11288770903bd2a796287dd131a9d7793cdbadb7d04947c6db2363eb64ad162a
  sources/tests/lib/helpers/settings-lock-worker.js.txt:
    sourcePath: tests/lib/helpers/settings-lock-worker.js
    mode: "100644"
    sha256: 3019d4d03795ab9c94f46c71ece4095e7aff7f166e3606c7a5fb359adbaacb11
  sources/tests/lib/helpers/skill-runs-worker.js.txt:
    sourcePath: tests/lib/helpers/skill-runs-worker.js
    mode: "100644"
    sha256: 855c2f1ef54add25a09e82ea359dc63b6e17a6f93c0f69389435732336fa19f1
  sources/tests/lib/helpers/state-store-worker.js.txt:
    sourcePath: tests/lib/helpers/state-store-worker.js
    mode: "100644"
    sha256: a0e24bb8494d1d34fb7815eb5696394f0b2ab74042dae80de37764459fec9d4e
  sources/tests/lib/helpers/symlink-support.js.txt:
    sourcePath: tests/lib/helpers/symlink-support.js
    mode: "100644"
    sha256: 82b9f67c2007bd2a265e16c5235974daed5263e8500a684ba0c58e9196bc644f
  sources/tests/lib/helpers/symlink-support.test.js.txt:
    sourcePath: tests/lib/helpers/symlink-support.test.js
    mode: "100644"
    sha256: 6dc468dac49ef88f7bcd68c98184f60721c5cf0be35376f84b2f95895421c436
  sources/tests/lib/helpers/windows-test-env.js.txt:
    sourcePath: tests/lib/helpers/windows-test-env.js
    mode: "100644"
    sha256: 80013901ee096627b0699a13169924efc29b0441c2249bbe5fe12b44841965df
  sources/tests/lib/helpers/work-item-fifo-worker.js.txt:
    sourcePath: tests/lib/helpers/work-item-fifo-worker.js
    mode: "100644"
    sha256: 77654c34fb3085ae6f8bfb0e5fe7732470b7384acde0b78e637e8b007c93129f
  sources/tests/lib/hook-consent.test.js.txt:
    sourcePath: tests/lib/hook-consent.test.js
    mode: "100644"
    sha256: 0295e109760dfacf5caebb7018b789387e6310389a5a94e65e5b6c951b9bb072
  sources/tests/lib/hook-session.test.js.txt:
    sourcePath: tests/lib/hook-session.test.js
    mode: "100644"
    sha256: 9e9c56c398217a42fec4b33e4c4cd864dbdbbb761fd48f7dcad9115fe919cefd
  sources/tests/lib/hooks/recovery-hints.test.js.txt:
    sourcePath: tests/lib/hooks/recovery-hints.test.js
    mode: "100644"
    sha256: 0d7e04140339ef67c0511ed578c92ad0a2669c2312c43462aeba467a149f70af
  sources/tests/lib/inline-fallback-shell.test.js.txt:
    sourcePath: tests/lib/inline-fallback-shell.test.js
    mode: "100644"
    sha256: f19f68a8089fdfdb18e7488261cb66e0014d81f4b568e0cde851d32cc3a4c3ac
  sources/tests/lib/inspection.test.js.txt:
    sourcePath: tests/lib/inspection.test.js
    mode: "100644"
    sha256: 94d39f786af9a327dfe167e01c8254a9145a261bcba56430945bc0bd5cb6d495
  sources/tests/lib/install-claude-skill-migration.test.js.txt:
    sourcePath: tests/lib/install-claude-skill-migration.test.js
    mode: "100644"
    sha256: bb8aac5befa145a6ad2c3976cf97c0cd050669eaa0236d3f2a4c1c6a806edd2f
  sources/tests/lib/install-codex-config-preservation.test.js.txt:
    sourcePath: tests/lib/install-codex-config-preservation.test.js
    mode: "100644"
    sha256: d08f57ec37fdea10fe3197f9d110e89b17b9f00495ee7bcdf949ea9ee55eeecf
  sources/tests/lib/install-config.test.js.txt:
    sourcePath: tests/lib/install-config.test.js
    mode: "100644"
    sha256: cc32b50681ee31ac7c7c9b85096a1b3d53a1052e1cad500b9d801c3ae79715a1
  sources/tests/lib/install-executor.test.js.txt:
    sourcePath: tests/lib/install-executor.test.js
    mode: "100644"
    sha256: c47f82ae4ce770e95a8602f8c1cfff7c91c6405a4ef5f521b9fa815f008f8d5d
  sources/tests/lib/install-lifecycle.test.js.txt:
    sourcePath: tests/lib/install-lifecycle.test.js
    mode: "100644"
    sha256: 5425197427a43bbd3190de6de25e48ffd91541dba2493f149a576911964651aa
  sources/tests/lib/install-link-rewrite.test.js.txt:
    sourcePath: tests/lib/install-link-rewrite.test.js
    mode: "100644"
    sha256: 10020b83c9f4cceb4dc60f21905e8c84ddabfe3d9424b4a588ec688569e4c7c8
  sources/tests/lib/install-manifests.test.js.txt:
    sourcePath: tests/lib/install-manifests.test.js
    mode: "100644"
    sha256: a927adc0c2bc082c892dc17aca160b4d9463fcd0ad995e691f5e6604a3eb1591
  sources/tests/lib/install-mcp-exclusions.test.js.txt:
    sourcePath: tests/lib/install-mcp-exclusions.test.js
    mode: "100644"
    sha256: aa7dce583fad6d00a0b2866f8b18ef8ad2d9dc5155578e17da40ddefdacb39af
  sources/tests/lib/install-plan-boundary.test.js.txt:
    sourcePath: tests/lib/install-plan-boundary.test.js
    mode: "100644"
    sha256: c0cd946489ca82c986e1c4139f565a5145c349002275ad5969e5cf57b54e5c35
  sources/tests/lib/install-plugin-namespace.test.js.txt:
    sourcePath: tests/lib/install-plugin-namespace.test.js
    mode: "100644"
    sha256: 475db15c098d754374d2ebc2ff111489c93eab0039755cb5e8f3c23a701b675c
  sources/tests/lib/install-request.test.js.txt:
    sourcePath: tests/lib/install-request.test.js
    mode: "100644"
    sha256: 14dcee0b16d103c9918ec0dedf91c94bac86c28c7d831ced43a39b0af68ce54d
  sources/tests/lib/install-stale-operations.test.js.txt:
    sourcePath: tests/lib/install-stale-operations.test.js
    mode: "100644"
    sha256: de2f7144d1ec79a705118d9d38f461aa2212c91650ba8312087145718e995637
  sources/tests/lib/install-state-projection.test.js.txt:
    sourcePath: tests/lib/install-state-projection.test.js
    mode: "100644"
    sha256: 785120e290b48b8d0df626e51696603d995724ec7e85b4a5d710c77234bac1d5
  sources/tests/lib/install-state-selective-reinstall.test.js.txt:
    sourcePath: tests/lib/install-state-selective-reinstall.test.js
    mode: "100644"
    sha256: c87e3fcd2e9321c6756dc533830233d604d020dac19bcf076862218e222efd33
  sources/tests/lib/install-state.test.js.txt:
    sourcePath: tests/lib/install-state.test.js
    mode: "100644"
    sha256: 3ccd6671052571b30e6fed790d65aa4aa2b156150397a41f7e47504427781cef
  sources/tests/lib/install-targets.test.js.txt:
    sourcePath: tests/lib/install-targets.test.js
    mode: "100644"
    sha256: 4c739ba12b015fc6415ef513688e4eb1bd2c1065edd979e986caf9c1007d93ba
  sources/tests/lib/invocation-environment.test.js.txt:
    sourcePath: tests/lib/invocation-environment.test.js
    mode: "100644"
    sha256: e32c154283fee2bc666103939155a192439e66179949b65fe5b5e3d6e9e4e3b7
  sources/tests/lib/llm-summary-recent-turns.test.js.txt:
    sourcePath: tests/lib/llm-summary-recent-turns.test.js
    mode: "100644"
    sha256: 88551e7d6dae4a6f2051e6fd4f335eef5af96c77d5599522272083f91418a587
  sources/tests/lib/llm-summary.test.js.txt:
    sourcePath: tests/lib/llm-summary.test.js
    mode: "100644"
    sha256: f99c01bd580770cb9d9319f7e4228aa8b84c484661dc76aa225d65f0ef28eedc
  sources/tests/lib/locale-install.test.js.txt:
    sourcePath: tests/lib/locale-install.test.js
    mode: "100644"
    sha256: c055f23df75db928f1e1594f8939da72d586e74304dd4667e6528d462604a994
  sources/tests/lib/loopback-guard.test.js.txt:
    sourcePath: tests/lib/loopback-guard.test.js
    mode: "100644"
    sha256: e781576b7c7068735e1bd1685f518cf3b77c3dceb6f5df98044e804da2230b33
  sources/tests/lib/mcp-config.test.js.txt:
    sourcePath: tests/lib/mcp-config.test.js
    mode: "100644"
    sha256: d9dd5a7fbd118160d6f1f2b914d84e893f8e8f7600a74949ba8ec1a0708a51d0
  sources/tests/lib/missing-dependency.test.js.txt:
    sourcePath: tests/lib/missing-dependency.test.js
    mode: "100644"
    sha256: 528da29a74654e5d0ccf79a9910341815c732ec7aa42aaa625f1ce0d3a7e6cb0
  sources/tests/lib/mistral-vibe-install-target.test.js.txt:
    sourcePath: tests/lib/mistral-vibe-install-target.test.js
    mode: "100644"
    sha256: 97f159e72be23c78f8080d49b65cc9d4ad812a0005fac390db741d667582e0de
  sources/tests/lib/multi-harness-setup.test.js.txt:
    sourcePath: tests/lib/multi-harness-setup.test.js
    mode: "100644"
    sha256: b7c06ff7dead41c4e83fa858f3ac04ed571a0b7b513754ec1221b65f654c0cf7
  sources/tests/lib/npm-pack-output.js.txt:
    sourcePath: tests/lib/npm-pack-output.js
    mode: "100644"
    sha256: bea73138a17a36cdb07df0c10b8953f6554ca2a8f4abd68ff14b3a316841b8b9
  sources/tests/lib/npm-pack-output.test.js.txt:
    sourcePath: tests/lib/npm-pack-output.test.js
    mode: "100644"
    sha256: 7c9034082d6ff2802e0e15371f92b1213796cda192e7b2e486796a05cb3648cf
  sources/tests/lib/opencode-consent-legacy-lock.test.js.txt:
    sourcePath: tests/lib/opencode-consent-legacy-lock.test.js
    mode: "100644"
    sha256: 061331a0d20605813040e5f4affb66cdb56bbb5dc7b9db90dad36e5306978fd3
  sources/tests/lib/opencode-hook-consent-safety.test.js.txt:
    sourcePath: tests/lib/opencode-hook-consent-safety.test.js
    mode: "100644"
    sha256: 411c4599b1467398b6ad5290a147b0b4a045ba0a3b49a8afb35f982cebfac177
  sources/tests/lib/opencode-install-lock.test.js.txt:
    sourcePath: tests/lib/opencode-install-lock.test.js
    mode: "100644"
    sha256: 4d6e1d36cbb1ac54ea8722232c684cd170051dd6fd71b2bc2124fdec075c7598
  sources/tests/lib/opencode-legacy-migration.test.js.txt:
    sourcePath: tests/lib/opencode-legacy-migration.test.js
    mode: "100644"
    sha256: 04eb1ae5edd63acc30abbd69e4b23a20cfdf8ed1e329c1b39842279d0b45d670
  sources/tests/lib/opencode-script-boundary.test.js.txt:
    sourcePath: tests/lib/opencode-script-boundary.test.js
    mode: "100644"
    sha256: c636bdbbbffa86991562a6c1893e065e092f7864c28ace1ae48c495584f068ec
  sources/tests/lib/orchestration-session.test.js.txt:
    sourcePath: tests/lib/orchestration-session.test.js
    mode: "100644"
    sha256: 61df3a068c9f8d45b25e9aa7098954a9664d40698e39a60ef191012e58a7ec74
  sources/tests/lib/package-manager.test.js.txt:
    sourcePath: tests/lib/package-manager.test.js
    mode: "100644"
    sha256: 54c1bed29e285855e4e766ca8396ca8dc788c6ee6bf2c7ff6992a87adc9c7ca7
  sources/tests/lib/package-source.test.js.txt:
    sourcePath: tests/lib/package-source.test.js
    mode: "100644"
    sha256: bafcec2d2b03b36044ac1f6912b32e8f96347eb425a769c636883ca999e1bf87
  sources/tests/lib/path-safety.test.js.txt:
    sourcePath: tests/lib/path-safety.test.js
    mode: "100644"
    sha256: 1f0af9758570626d588b634c4207165fd2e22689e8d11bd5ba15611701350e7c
  sources/tests/lib/plan-canvas-agent-identity.test.js.txt:
    sourcePath: tests/lib/plan-canvas-agent-identity.test.js
    mode: "100644"
    sha256: 9413033ac43e1814f6200b333b4012b8faae0b6bb4d5d4a53815c316f15bfa2f
  sources/tests/lib/plan-canvas-markdown.test.js.txt:
    sourcePath: tests/lib/plan-canvas-markdown.test.js
    mode: "100644"
    sha256: 241c47444888698ca317458ed57eab92405f64ab6e2db63783638b4415903be3
  sources/tests/lib/plan-canvas-sessions.test.js.txt:
    sourcePath: tests/lib/plan-canvas-sessions.test.js
    mode: "100644"
    sha256: 033a258264d06fabdec359190ba9c98b648bff5a527304ac713f2e3a7e645737
  sources/tests/lib/platform-launch.test.js.txt:
    sourcePath: tests/lib/platform-launch.test.js
    mode: "100644"
    sha256: 838a01ebfaa6a74630dacb5ad4fb04fe17c9b596845982771a9e912a1d199d9a
  sources/tests/lib/powershell-destructive-command.test.js.txt:
    sourcePath: tests/lib/powershell-destructive-command.test.js
    mode: "100644"
    sha256: 32735c5a529ff6cb275110c85150bb44f70d16b9e0c1905cca914b5854959f10
  sources/tests/lib/project-detect-directory-scan.test.js.txt:
    sourcePath: tests/lib/project-detect-directory-scan.test.js
    mode: "100644"
    sha256: 00e758cdc68b020dd7db81a8e0ad9cf251a08c5bffa14e523d9c671311a20195
  sources/tests/lib/project-detect-go-requires.test.js.txt:
    sourcePath: tests/lib/project-detect-go-requires.test.js
    mode: "100644"
    sha256: ce7533214a9e28267fb500d859685882b3ca0c5b315e540608dd643d01fc82c1
  sources/tests/lib/project-detect-python-arrays.test.js.txt:
    sourcePath: tests/lib/project-detect-python-arrays.test.js
    mode: "100644"
    sha256: 0012580da0d8ddfe5ce3731ba24ee2b7aa17417fd4b05e6177add3f2bd4c91a9
  sources/tests/lib/project-detect.test.js.txt:
    sourcePath: tests/lib/project-detect.test.js
    mode: "100644"
    sha256: da544d577b3a8e3c93e831ff67486141198a2aba4060b10b9d47af2689781c1f
  sources/tests/lib/proximity-viz-a11y.test.js.txt:
    sourcePath: tests/lib/proximity-viz-a11y.test.js
    mode: "100644"
    sha256: 190e962809f21e7091c5711b21b84fd3b6be723790d3030a1af88b192c3acd9d
  sources/tests/lib/resolve-ecc-root.test.js.txt:
    sourcePath: tests/lib/resolve-ecc-root.test.js
    mode: "100644"
    sha256: be4503b7f78de445e2dd4d30435e51a7d44f60e206a25232b67b21c6856df70e
  sources/tests/lib/resolve-formatter.test.js.txt:
    sourcePath: tests/lib/resolve-formatter.test.js
    mode: "100644"
    sha256: 5579ccec96035522faab2dadc19b4eb97e6f53db9a1472a7d6abb7d421c97d5d
  sources/tests/lib/selective-install.test.js.txt:
    sourcePath: tests/lib/selective-install.test.js
    mode: "100644"
    sha256: a52ac5f52a5074aa3ef504705f3502e6d7e2fec66d050b34980631141e43214d
  sources/tests/lib/serialized-hook-wsl.test.js.txt:
    sourcePath: tests/lib/serialized-hook-wsl.test.js
    mode: "100644"
    sha256: 3a7b8196d2c8628af19d547d8d5485a79985b99364b56ae4986182956f294de7
  sources/tests/lib/session-adapters-codex.test.js.txt:
    sourcePath: tests/lib/session-adapters-codex.test.js
    mode: "100644"
    sha256: 064f7b6b79b861e569c27e696ba4ccc065bc5d1379ac08ef09df8e346c610adc
  sources/tests/lib/session-adapters-opencode.test.js.txt:
    sourcePath: tests/lib/session-adapters-opencode.test.js
    mode: "100644"
    sha256: fa0cf83f3cf905d66f7cff56a21006f8459774d529ef76dbf12376a6acd1bc76
  sources/tests/lib/session-adapters.test.js.txt:
    sourcePath: tests/lib/session-adapters.test.js
    mode: "100644"
    sha256: 0225e745e739fb4968b505d56ed3a0d5634a13f4c786f00f1df3aa0733826e4a
  sources/tests/lib/session-aliases-concurrency.test.js.txt:
    sourcePath: tests/lib/session-aliases-concurrency.test.js
    mode: "100644"
    sha256: ad8e65dfc63bb6a345d002efe433e7432ec62efda6a4b183a2e19dca0a75dd29
  sources/tests/lib/session-aliases-own-keys.test.js.txt:
    sourcePath: tests/lib/session-aliases-own-keys.test.js
    mode: "100644"
    sha256: 6dbfd0338252db4e97f6dff4a092137a33b93fe3b0962b1e1d941489edc719ef
  sources/tests/lib/session-aliases-read.test.js.txt:
    sourcePath: tests/lib/session-aliases-read.test.js
    mode: "100644"
    sha256: f4676527b177b5341daa6f2c1405bf266f529abd99a061a4ac3f809da3cef7e1
  sources/tests/lib/session-aliases.test.js.txt:
    sourcePath: tests/lib/session-aliases.test.js
    mode: "100644"
    sha256: 3a9a47e4e651e7813701df6991e12d8371e23cb42f6f5b4163dae87c0c5c5cf0
  sources/tests/lib/session-bridge.test.js.txt:
    sourcePath: tests/lib/session-bridge.test.js
    mode: "100644"
    sha256: e400079876e94c3e7911bfe00fde3369b28c0f423fc22d47abc2d3d4ab6597ab
  sources/tests/lib/session-cost-snapshot.test.js.txt:
    sourcePath: tests/lib/session-cost-snapshot.test.js
    mode: "100644"
    sha256: d36ee5bba45b855ffb4c6cbbf8d5bd5b28625a8bf47e841284f007138d9ab62d
  sources/tests/lib/session-id-collisions.test.js.txt:
    sourcePath: tests/lib/session-id-collisions.test.js
    mode: "100644"
    sha256: b76f5e77da1c4b30f1daf79a6134cecaeef721c82731f2de6b0e4d3820bf3bae
  sources/tests/lib/session-manager-lookup.test.js.txt:
    sourcePath: tests/lib/session-manager-lookup.test.js
    mode: "100644"
    sha256: ded53b80e6246a5c66d83d6a25a49cdda82d84e6f5fc123c9fb333833ed39c9b
  sources/tests/lib/session-manager.test.js.txt:
    sourcePath: tests/lib/session-manager.test.js
    mode: "100644"
    sha256: 200d1e25e2892bb308e29073af85ffe94ca87959dfc66ddbaa7f32e4fa4948c9
  sources/tests/lib/session-recording-atomic.test.js.txt:
    sourcePath: tests/lib/session-recording-atomic.test.js
    mode: "100644"
    sha256: 2d79ceb6969ee258d94261387506a54b220787955e1df132af19488b7bb4f24c
  sources/tests/lib/setup-readline-cancellation.test.js.txt:
    sourcePath: tests/lib/setup-readline-cancellation.test.js
    mode: "100644"
    sha256: 768e8c6472e0a68535dbbce14bf5f76afe353c03af552b1b9c6957c241a49ad8
  sources/tests/lib/shell-split.test.js.txt:
    sourcePath: tests/lib/shell-split.test.js
    mode: "100644"
    sha256: 96d7e006e5d5927b4146150372778b0dbdf60d6f65e1af612506e9e41d609a13
  sources/tests/lib/shell-substitution.test.js.txt:
    sourcePath: tests/lib/shell-substitution.test.js
    mode: "100644"
    sha256: 7b4b42dd5207356d3143175f96452068e809054d0835653bb6f97e5aea82f335
  sources/tests/lib/skill-dashboard.test.js.txt:
    sourcePath: tests/lib/skill-dashboard.test.js
    mode: "100644"
    sha256: dca25563ef6860bde7fb22e114440c6d8fc865d4c7375d026d6d48b939cf1156
  sources/tests/lib/skill-evolution-storage.test.js.txt:
    sourcePath: tests/lib/skill-evolution-storage.test.js
    mode: "100644"
    sha256: 4e6a7a9fc8f24bd3621b64a043a5f816c97174ce8e59b83a34fda1b74b272da8
  sources/tests/lib/skill-evolution.test.js.txt:
    sourcePath: tests/lib/skill-evolution.test.js
    mode: "100644"
    sha256: 3828d5cc8ba0d8a4165186ef16c2417a0e441a64b178904cbc6d1775b0deb6e8
  sources/tests/lib/skill-improvement.test.js.txt:
    sourcePath: tests/lib/skill-improvement.test.js
    mode: "100644"
    sha256: 83be132a65fdac49408e288ad5a3e9764fb1d9714ce2220324c571a70d17d596
  sources/tests/lib/skill-tracker-concurrency.test.js.txt:
    sourcePath: tests/lib/skill-tracker-concurrency.test.js
    mode: "100644"
    sha256: 44ff5ef507b9b7a59ba1f95a197333166cec1fa0df21957e6bc9ef7f89e36d8c
  sources/tests/lib/skill-tracker-timestamps.test.js.txt:
    sourcePath: tests/lib/skill-tracker-timestamps.test.js
    mode: "100644"
    sha256: 7128bbc0db5d98c997c96a46796a1c6116df031814467cf864cc2ad6f0a1893d
  sources/tests/lib/state-store-concurrency.test.js.txt:
    sourcePath: tests/lib/state-store-concurrency.test.js
    mode: "100644"
    sha256: ea8271e85f731328e2418a37003e8df227000b87831edeec55b9e0455da63357
  sources/tests/lib/state-store-persistence.test.js.txt:
    sourcePath: tests/lib/state-store-persistence.test.js
    mode: "100644"
    sha256: e02e5bc81d8b7ce56cbbf85e9c97ba6e0c8e293a3d37dc8ab7fe1150d391d8ac
  sources/tests/lib/state-store-read-cache.test.js.txt:
    sourcePath: tests/lib/state-store-read-cache.test.js
    mode: "100644"
    sha256: b537351bb55ff4e6128ef1302f57d160509b8561caf320704f0287861268efbb
  sources/tests/lib/state-store.test.js.txt:
    sourcePath: tests/lib/state-store.test.js
    mode: "100644"
    sha256: 97e4bdf0835297b7d976314af02c275c721102d0cdf34ac0a54c08f7a6067636
  sources/tests/lib/statusline-render.test.js.txt:
    sourcePath: tests/lib/statusline-render.test.js
    mode: "100644"
    sha256: e9fb895783d6c80fb0d270c669e9894950a9bfbd158b08e494f57d763bbdc5cd
  sources/tests/lib/terminal-spinner.test.js.txt:
    sourcePath: tests/lib/terminal-spinner.test.js
    mode: "100644"
    sha256: ecb37aff980773755053138d2f1967ce2e2d2e2a2a2e784acb4a085857d006b6
  sources/tests/lib/terminal-welcome.test.js.txt:
    sourcePath: tests/lib/terminal-welcome.test.js
    mode: "100644"
    sha256: ffc538c7383826ac13d473c022806af6d1207d9ec00ea160b9b2c39710948174
  sources/tests/lib/tmux-worktree-orchestrator.test.js.txt:
    sourcePath: tests/lib/tmux-worktree-orchestrator.test.js
    mode: "100644"
    sha256: 43c33a9b667c437b44c099c46f16d206cb12f3602c4e2e273641b939763e164c
  sources/tests/lib/ui-canvas-delivery.test.js.txt:
    sourcePath: tests/lib/ui-canvas-delivery.test.js
    mode: "100644"
    sha256: d01fb14abb48212ed8374570a843e6442ee1445ae7e349f4e94ab9b9adc4aecf
  sources/tests/lib/ui-canvas-feedback.test.js.txt:
    sourcePath: tests/lib/ui-canvas-feedback.test.js
    mode: "100644"
    sha256: 73600ab09ae7e690748f1835631328f6c9446d02bfc62589bd9d66f19ee9dfa7
  sources/tests/lib/ui-canvas-fields.test.js.txt:
    sourcePath: tests/lib/ui-canvas-fields.test.js
    mode: "100644"
    sha256: 37eb7068a1a3f3b8accebfd813b49cae515f2a43f5e5fb9a17b7b9cbc004a6de
  sources/tests/lib/ui-canvas-legacy-transitions.test.js.txt:
    sourcePath: tests/lib/ui-canvas-legacy-transitions.test.js
    mode: "100644"
    sha256: 78aefaf81407d3a3cd6fde0cbcc844c87b8f9344a45896bd3dd1de5e189d1f64
  sources/tests/lib/ui-canvas-server-routes.test.js.txt:
    sourcePath: tests/lib/ui-canvas-server-routes.test.js
    mode: "100644"
    sha256: 2a1a977297f5f78eea4e6bfa5fb0b26145037815f67194e603678c958d96c83a
  sources/tests/lib/ui-canvas-state-immutable.test.js.txt:
    sourcePath: tests/lib/ui-canvas-state-immutable.test.js
    mode: "100644"
    sha256: c049b94606f5ad2a2823df2a91486275e131df8fb776fe254644a22c6359f44c
  sources/tests/lib/ui-canvas-ui.test.js.txt:
    sourcePath: tests/lib/ui-canvas-ui.test.js
    mode: "100644"
    sha256: 15fbd49c9bf895d0f652ba056e43e0fe29e34c28ede48884b9cc1a7f7cf04280
  sources/tests/lib/utils.test.js.txt:
    sourcePath: tests/lib/utils.test.js
    mode: "100644"
    sha256: 04d886b968cab82f84efc9a569b0a679915ef1c63d32164be71660adca27cc11
  sources/tests/lib/windows-bash.test.js.txt:
    sourcePath: tests/lib/windows-bash.test.js
    mode: "100644"
    sha256: f47d70a11dc75aebc812bb22969921781a7a6a8183695f5b46b08cb3f053a7cf
  sources/tests/lib/windows-test-env.test.js.txt:
    sourcePath: tests/lib/windows-test-env.test.js
    mode: "100644"
    sha256: d66194365d527da57124d4b285926011d939091ac55ee1ac3eba4d13929182a0
  sources/tests/lib/work-item-runner.test.js.txt:
    sourcePath: tests/lib/work-item-runner.test.js
    mode: "100644"
    sha256: 860a169b8a063a828bd7fe1b67acf01dd2544b310cb3e22332af4956e1165dc9
  sources/tests/lib/work-item-verification.test.js.txt:
    sourcePath: tests/lib/work-item-verification.test.js
    mode: "100644"
    sha256: b1b635fc04bc535b1aabd53d99655db3007a0b268649ebaaa1bf74f0d45f455f
  sources/tests/lib/worktree-lifecycle.test.js.txt:
    sourcePath: tests/lib/worktree-lifecycle.test.js
    mode: "100644"
    sha256: 4c9893e9b382c6f35b252a2546e3064c17dd9748d587bfe1709093af8df70c81
  sources/tests/opencode-agent-conversion.test.js.txt:
    sourcePath: tests/opencode-agent-conversion.test.js
    mode: "100644"
    sha256: 8616c69daccdec37c11132a76cd4aadf020cf0eaa1d32fbbf787b1e6c7599275
  sources/tests/opencode-config.test.js.txt:
    sourcePath: tests/opencode-config.test.js
    mode: "100644"
    sha256: 9843927a2e830007e0caee320cc3b9fade17df0c527b04391830691b0bbdb4da
  sources/tests/opencode-plugin-hooks.test.js.txt:
    sourcePath: tests/opencode-plugin-hooks.test.js
    mode: "100644"
    sha256: d0f48be169edae54e139dc547df75912ec18de88633ddfc4d46180b058d6bcd4
  sources/tests/opencode-plugin-loader-contract.test.js.txt:
    sourcePath: tests/opencode-plugin-loader-contract.test.js
    mode: "100644"
    sha256: bb00c70758bacff22243929df2c384adfdb8825c7ff0c6d48cefd543b2cc985a
  sources/tests/opencode-review-agents.test.js.txt:
    sourcePath: tests/opencode-review-agents.test.js
    mode: "100644"
    sha256: f3f2e09bb90bce453a84d17599d130cbe70b64103da3a0c06bfd2389cb5093d2
  sources/tests/opencode-tools.test.js.txt:
    sourcePath: tests/opencode-tools.test.js
    mode: "100644"
    sha256: 78c37d667e0f45d419d2e38ec48d0df02b3e89b4465849b99e36397eaf250f65
  sources/tests/pi/agent-convert.test.js.txt:
    sourcePath: tests/pi/agent-convert.test.js
    mode: "100644"
    sha256: ddea93b04e3370ea9b85b5ec60821785299b5d4abdf708db73a794a5a94fdf0c
  sources/tests/pi/agent-emit.test.js.txt:
    sourcePath: tests/pi/agent-emit.test.js
    mode: "100644"
    sha256: b61493d26d8dd6d607434fd27e9a9ad24a06e26f59949eac41e59a52eaa55b32
  sources/tests/pi/agent-ir.test.js.txt:
    sourcePath: tests/pi/agent-ir.test.js
    mode: "100644"
    sha256: 10978e0134f6bc05a4419ee75dcb0650a5c3856d3ab4ee16ce8de5735ee7ad59
  sources/tests/pi/pi-extension-adapter.test.js.txt:
    sourcePath: tests/pi/pi-extension-adapter.test.js
    mode: "100644"
    sha256: 58478e77dab25cf52e1a120b001717e44233c951266e52ed47161cdb75e42550
  sources/tests/pi/pi-hook-runtime.test.js.txt:
    sourcePath: tests/pi/pi-hook-runtime.test.js
    mode: "100644"
    sha256: 9a66e4be76a5407a3ec8542b473d4c784b84ce221a55c36ce4584f39d3d667fc
  sources/tests/pi/pi-package-manifest.test.js.txt:
    sourcePath: tests/pi/pi-package-manifest.test.js
    mode: "100644"
    sha256: 18a12448f3c33b61876cb5204bf0b4473c6684e5e7196ae0aff1ff6635c4749e
  sources/tests/plugin-manifest.test.js.txt:
    sourcePath: tests/plugin-manifest.test.js
    mode: "100644"
    sha256: 8305e2f93cf21d2d9f628314e76580169c3b279a3fdc473ad2c6edd4642d6cbe
  sources/tests/qoder-plugin.test.js.txt:
    sourcePath: tests/qoder-plugin.test.js
    mode: "100644"
    sha256: 07af9b2051a9087c36fb60142068c9d55e77f3770cdda596cdf3a8de072094cf
  sources/tests/run-all.js.txt:
    sourcePath: tests/run-all.js
    mode: "100644"
    sha256: a7598d2c47f1b7daca58b95b53ff9145c2db561864d1964b092ede84de17ac17
  sources/tests/scripts/antigravity-hook-bridge.test.js.txt:
    sourcePath: tests/scripts/antigravity-hook-bridge.test.js
    mode: "100644"
    sha256: 996f6c8f1cca39f6d628feb55d31f958b76acb173eb6a4ff647a538291d84a3f
  sources/tests/scripts/antigravity-hook-policy.test.js.txt:
    sourcePath: tests/scripts/antigravity-hook-policy.test.js
    mode: "100644"
    sha256: da9560a391a8717a93ff1d477cdd0159cea8ae081fcf4e4cd5cff83764dff591
  sources/tests/scripts/antigravity-native-plugin.test.js.txt:
    sourcePath: tests/scripts/antigravity-native-plugin.test.js
    mode: "100644"
    sha256: b799a401f819a35bc506bd811613cc3999bd36be4bee7901aa45fe18f4e77070
  sources/tests/scripts/astra-review.test.js.txt:
    sourcePath: tests/scripts/astra-review.test.js
    mode: "100644"
    sha256: 6482e5359fd2461a9908e60ec3b4c100c146ad4be391915526aab7d5afc642ea
  sources/tests/scripts/auto-update-signal.test.js.txt:
    sourcePath: tests/scripts/auto-update-signal.test.js
    mode: "100644"
    sha256: 90236964e394e65ab41ebc20f4bad76bb20ba247bdc5ec495b09ff4ebb9122d5
  sources/tests/scripts/auto-update.test.js.txt:
    sourcePath: tests/scripts/auto-update.test.js
    mode: "100644"
    sha256: ee22c296333d24c8e1f6d36df970f201683a7b8d38b596ba3b7a3b9e9da40f8d
  sources/tests/scripts/build-opencode.test.js.txt:
    sourcePath: tests/scripts/build-opencode.test.js
    mode: "100644"
    sha256: 5c550c1c161881917a627638c2bce72a4cfffa45612b40bf32a882b4821ab28c
  sources/tests/scripts/build-pi-core.test.js.txt:
    sourcePath: tests/scripts/build-pi-core.test.js
    mode: "100644"
    sha256: c38bf907a33dc3344c80cf10e637dbd9e66c19c806bc5ea5a99c237e9024905a
  sources/tests/scripts/catalog.test.js.txt:
    sourcePath: tests/scripts/catalog.test.js
    mode: "100644"
    sha256: ebe7d26722c47456eb818dc76d60ded3e33bbc2c1179ecfc53efd3da4c8018f7
  sources/tests/scripts/check-unicode-safety.test.js.txt:
    sourcePath: tests/scripts/check-unicode-safety.test.js
    mode: "100644"
    sha256: 1741a3e452d143569909b24ef63727beaf8757469047cea81507d021a1883274
  sources/tests/scripts/claw.test.js.txt:
    sourcePath: tests/scripts/claw.test.js
    mode: "100644"
    sha256: 7305f4c50c08c907e84e7e84c2cd12630bb622815914f89108ae87e008c288ac
  sources/tests/scripts/command-runtime.test.js.txt:
    sourcePath: tests/scripts/command-runtime.test.js
    mode: "100644"
    sha256: c0544245219dd06c84ba056366e263029f237dbab7d7c1eccbfce36982bc1097
  sources/tests/scripts/consult.test.js.txt:
    sourcePath: tests/scripts/consult.test.js
    mode: "100644"
    sha256: 7f78ee37c81d5862ae903b02eacf256431437931d71aa03c5570f2ce7a608ca3
  sources/tests/scripts/control-pane.test.js.txt:
    sourcePath: tests/scripts/control-pane.test.js
    mode: "100644"
    sha256: 5535aafa7d2eecc87a6445fe329ba80200552adcd44e5b8a4baecd93d2f65c11
  sources/tests/scripts/coordination-goals.test.js.txt:
    sourcePath: tests/scripts/coordination-goals.test.js
    mode: "100644"
    sha256: 99da0854d83782908585162532f9e31c291a2f5e94a17709568e705710b49b54
  sources/tests/scripts/coordination-inventory.test.js.txt:
    sourcePath: tests/scripts/coordination-inventory.test.js
    mode: "100644"
    sha256: 4829dcf42e3e72479a37eb0e0010d0d5dadacc095b6257806808a0fee40beebd
  sources/tests/scripts/council-multi-model.test.js.txt:
    sourcePath: tests/scripts/council-multi-model.test.js
    mode: "100644"
    sha256: e541d213abf5834220f242950206bb869081569ea62a9fd9464cafa07e12e335
  sources/tests/scripts/dashboard-web.test.js.txt:
    sourcePath: tests/scripts/dashboard-web.test.js
    mode: "100644"
    sha256: 79e6879fbe538ecb11ee34c283bc81f2b9d428e3ca4c0c178ef9d6624de245f3
  sources/tests/scripts/discussion-audit.test.js.txt:
    sourcePath: tests/scripts/discussion-audit.test.js
    mode: "100644"
    sha256: 887aacff2c7f0e16f101dd08e7731411cb3783de4eac53346071cda25b59b831
  sources/tests/scripts/doctor.test.js.txt:
    sourcePath: tests/scripts/doctor.test.js
    mode: "100644"
    sha256: 663ed0b5a66f80b54d21246e6abac88d60f4f49d52afc3f7412e44306084de43
  sources/tests/scripts/dsh-generate-hooks-config.test.js.txt:
    sourcePath: tests/scripts/dsh-generate-hooks-config.test.js
    mode: "100644"
    sha256: 98cd3f7a9b94efd907ee4b8e408ce05a45c9dab0bea94cc59f3863cc5dc228ea
  sources/tests/scripts/ecc-dashboard.test.js.txt:
    sourcePath: tests/scripts/ecc-dashboard.test.js
    mode: "100644"
    sha256: f520afae854c5fbad2c829ea2b69ed4978dc2f1a18362bdf105bf45b0ad0f25d
  sources/tests/scripts/ecc-universal-bin.test.js.txt:
    sourcePath: tests/scripts/ecc-universal-bin.test.js
    mode: "100644"
    sha256: c35c471d7854ecfad7489bceff61f4758972f3ac9ee9f00388ce7b5402c9c174
  sources/tests/scripts/ecc.test.js.txt:
    sourcePath: tests/scripts/ecc.test.js
    mode: "100644"
    sha256: eb82a4943afff1e3ec5453cb4a307ca6bac0ae047aa138d4e31ea6c98d123dfa
  sources/tests/scripts/eval-harness-package.test.js.txt:
    sourcePath: tests/scripts/eval-harness-package.test.js
    mode: "100644"
    sha256: 60c497e3cc8dc3dab85e4aaa31807f4d96039b97e44e17b64a8a6805e54a5599
  sources/tests/scripts/feedback.test.js.txt:
    sourcePath: tests/scripts/feedback.test.js
    mode: "100644"
    sha256: 15f72623593a58392352470dfd142a628ce9609ef20e5d37246b1af792f3e98b
  sources/tests/scripts/gemini-adapt-agents.test.js.txt:
    sourcePath: tests/scripts/gemini-adapt-agents.test.js
    mode: "100644"
    sha256: a246eccab67ea55555418900228081dfa9521d52047815c5c3c20809b657ad84
  sources/tests/scripts/generate-skill-triggers.test.js.txt:
    sourcePath: tests/scripts/generate-skill-triggers.test.js
    mode: "100644"
    sha256: 901e074eb8806e004f4156a90298b972627d0456e95e47f32c71a984bd0aaff7
  sources/tests/scripts/github-coordination.test.js.txt:
    sourcePath: tests/scripts/github-coordination.test.js
    mode: "100644"
    sha256: e3dae7214da847ab540206d904718607f1952a7c15a9fec59f32d6a30c07e1aa
  sources/tests/scripts/harness-audit-consumer-boundary.test.js.txt:
    sourcePath: tests/scripts/harness-audit-consumer-boundary.test.js
    mode: "100644"
    sha256: e25b48aa56ac65fdcb116a22e794af1d61c3f9dd30d2dae5b41ef5351ff61ccd
  sources/tests/scripts/harness-audit.test.js.txt:
    sourcePath: tests/scripts/harness-audit.test.js
    mode: "100644"
    sha256: f90976798edae1c752583506af07d2914ff32a5c42db6fa36ca1166f26bb0622
  sources/tests/scripts/install-apply.test.js.txt:
    sourcePath: tests/scripts/install-apply.test.js
    mode: "100644"
    sha256: 7023900e8822371af3a0be75259336ccbf61686d36175339dbbe632241c0e1f8
  sources/tests/scripts/install-dry-run.test.js.txt:
    sourcePath: tests/scripts/install-dry-run.test.js
    mode: "100644"
    sha256: ae0b74d45bc9790c5381063b3b980523cb022085c89cba1b43a44ffaeb3bf9b8
  sources/tests/scripts/install-guided-global-dry-run.test.js.txt:
    sourcePath: tests/scripts/install-guided-global-dry-run.test.js
    mode: "100644"
    sha256: 0d5097a15835f0719825c22091406c2b676732e1e9251d3b7401d2bab84b8fff
  sources/tests/scripts/install-guided.test.js.txt:
    sourcePath: tests/scripts/install-guided.test.js
    mode: "100644"
    sha256: bb84649342b1a4c85050af84fb9e87e013ced91f31cbfccd210d8ac132465714
  sources/tests/scripts/install-plan.test.js.txt:
    sourcePath: tests/scripts/install-plan.test.js
    mode: "100644"
    sha256: 13e6734de1b9d69403b403cd0b90216f8b9e2d32b13469e6e0546ed14dcf88ae
  sources/tests/scripts/install-ps1.test.js.txt:
    sourcePath: tests/scripts/install-ps1.test.js
    mode: "100644"
    sha256: 8cab52195e5e88de5dbfb5ffa86898f29e0e66fe66f275d6f34a986dd19c1090
  sources/tests/scripts/install-readme-clarity.test.js.txt:
    sourcePath: tests/scripts/install-readme-clarity.test.js
    mode: "100644"
    sha256: e62f4a1ef13247891c81bc97b17b71c2ee5119e6da401239b110754e5c51f142
  sources/tests/scripts/install-sh.test.js.txt:
    sourcePath: tests/scripts/install-sh.test.js
    mode: "100644"
    sha256: 6fe54da45fef01f780aa3a5518af6ffa677ba1926fa45ef5f291f8bf6cbd6f9e
  sources/tests/scripts/ito-cli-bridge.test.js.txt:
    sourcePath: tests/scripts/ito-cli-bridge.test.js
    mode: "100644"
    sha256: 864ed93d76dc9fd6fa1fc6271506831cab1aea755ea0446039f2ba9073796e5c
  sources/tests/scripts/ito-compute-sponsor.test.js.txt:
    sourcePath: tests/scripts/ito-compute-sponsor.test.js
    mode: "100644"
    sha256: 98664973fb3ddd09defab551f7f9f060807e366659e60f01a28b92b5ce81b442
  sources/tests/scripts/list-installed.test.js.txt:
    sourcePath: tests/scripts/list-installed.test.js
    mode: "100644"
    sha256: f7771e1f91fa6ed59b14660e21ea375e1f6c7701ad7a2d6da5f5611c9b9ae15c
  sources/tests/scripts/loop-status.test.js.txt:
    sourcePath: tests/scripts/loop-status.test.js
    mode: "100644"
    sha256: 21e299e3df7dbcb12b7ea6f8dc1821570e418b38fc93a3b5fc292c4eecdc9812
  sources/tests/scripts/manual-claude-namespace.test.js.txt:
    sourcePath: tests/scripts/manual-claude-namespace.test.js
    mode: "100644"
    sha256: ba522fcf33f009b0e703614f4236dd1611fd25a6b7b43f717f0528537ad8bcd5
  sources/tests/scripts/manual-hook-install-docs.test.js.txt:
    sourcePath: tests/scripts/manual-hook-install-docs.test.js
    mode: "100644"
    sha256: 656f5740d099f1133f2d176b4758360d4358330e3d6215b9b59c3680d6fc6d33
  sources/tests/scripts/npm-publish-surface.test.js.txt:
    sourcePath: tests/scripts/npm-publish-surface.test.js
    mode: "100644"
    sha256: 51acd559d948223929200ec8608c6c288fd8c96ac8c177e372ee75a8fe038ff6
  sources/tests/scripts/observability-readiness.test.js.txt:
    sourcePath: tests/scripts/observability-readiness.test.js
    mode: "100644"
    sha256: 868b912e8eaca821379b925b7695ef0eb11b4cb80f3c504f9fcfad823256f2cd
  sources/tests/scripts/openclaw-persona-forge-gacha.test.js.txt:
    sourcePath: tests/scripts/openclaw-persona-forge-gacha.test.js
    mode: "100644"
    sha256: 52bd25c63abe187fb2c3ade0607d072ded15a4851ec91a0c09ab624b55106797
  sources/tests/scripts/opencode-modular-telemetry.test.js.txt:
    sourcePath: tests/scripts/opencode-modular-telemetry.test.js
    mode: "100644"
    sha256: 32ec8cbe6618738a68143cf0f5230f35bc74100204896b2857646ad8dc5af4ad
  sources/tests/scripts/operator-readiness-dashboard.test.js.txt:
    sourcePath: tests/scripts/operator-readiness-dashboard.test.js
    mode: "100644"
    sha256: 1f388e60a497353bb8ea57320a3ec0e5f917672f98f1071c51a9a16a35fdb6d5
  sources/tests/scripts/orchestrate-codex-worker.test.js.txt:
    sourcePath: tests/scripts/orchestrate-codex-worker.test.js
    mode: "100644"
    sha256: fc13e6fbb55ff5fd3f3f3c83a21bc56873f10e596f42a213bf3b008f05f08259
  sources/tests/scripts/orchestration-status.test.js.txt:
    sourcePath: tests/scripts/orchestration-status.test.js
    mode: "100644"
    sha256: 86f22759743243ae5ea3852152c07190af335be4ce2c0b5fccae8e630b7bd0a4
  sources/tests/scripts/ownership-guard.test.js.txt:
    sourcePath: tests/scripts/ownership-guard.test.js
    mode: "100644"
    sha256: 0a4055ecdbc5204f89bf95c4be3f453e9b73c074fbd29af89dd21e64ef884bcd
  sources/tests/scripts/plan-canvas.test.js.txt:
    sourcePath: tests/scripts/plan-canvas.test.js
    mode: "100644"
    sha256: 70d3df99d73b80c1fa69fb39292688367d53ab27265e610dc42f68f5059f27b4
  sources/tests/scripts/platform-audit.test.js.txt:
    sourcePath: tests/scripts/platform-audit.test.js
    mode: "100644"
    sha256: 86de9152094d733eb67067901531c4f3c18406173aca055abf2f49bc86a8da6d
  sources/tests/scripts/plugin-install-without-node-modules.test.js.txt:
    sourcePath: tests/scripts/plugin-install-without-node-modules.test.js
    mode: "100644"
    sha256: 787835803cbe969cd1e6d0870f222dfe07dfe1559fe8ca344b3705ec3887ca2e
  sources/tests/scripts/post-bash-command-log-concurrency.test.js.txt:
    sourcePath: tests/scripts/post-bash-command-log-concurrency.test.js
    mode: "100644"
    sha256: 3bde558bc5d85a72971d494358e5e077ef7dd5118ef6f5aacb481e5fae930a2a
  sources/tests/scripts/post-bash-command-log.test.js.txt:
    sourcePath: tests/scripts/post-bash-command-log.test.js
    mode: "100644"
    sha256: ef73b04882fe7cdf5038fb708b831609c2287deb3cf7498dde19d566d8f1969d
  sources/tests/scripts/preview-pack-smoke.test.js.txt:
    sourcePath: tests/scripts/preview-pack-smoke.test.js
    mode: "100644"
    sha256: 099be41bac12435129a9f81ef05b521014c57c8d83bb44350fa093a0b9f63747
  sources/tests/scripts/profile-carrier.test.js.txt:
    sourcePath: tests/scripts/profile-carrier.test.js
    mode: "100644"
    sha256: 4f79cda408bf82d5867f9f2e50efa748437397124583efba02a902de2b07c80c
  sources/tests/scripts/profile-interactive.test.js.txt:
    sourcePath: tests/scripts/profile-interactive.test.js
    mode: "100644"
    sha256: 2f05afbd0d7fe81b0e7c7ebcd3b4706181168451514d2e2976b108fe982516e8
  sources/tests/scripts/profile-selection.test.js.txt:
    sourcePath: tests/scripts/profile-selection.test.js
    mode: "100644"
    sha256: b401406ce6444023f6051416898bed19fccb8144a4e2606672cf2087761b599f
  sources/tests/scripts/profile.test.js.txt:
    sourcePath: tests/scripts/profile.test.js
    mode: "100644"
    sha256: f406ca5ce7df9b6d90691ddf596527003a730372268aba29e3eaca175b9197c3
  sources/tests/scripts/qwen-adapt-agents.test.js.txt:
    sourcePath: tests/scripts/qwen-adapt-agents.test.js
    mode: "100644"
    sha256: 4fa21cda8dd4f5edaa3748c31b1fd11f819855e65ff98443e7933215b952bad0
  sources/tests/scripts/release-announce.test.js.txt:
    sourcePath: tests/scripts/release-announce.test.js
    mode: "100644"
    sha256: 7ea7f7ee1bd7c5d8dfc16c5ea7d16f7641a8095838ce494ba1f01e1746c1b2bb
  sources/tests/scripts/release-approval-gate.test.js.txt:
    sourcePath: tests/scripts/release-approval-gate.test.js
    mode: "100644"
    sha256: 4c556e0e08ab461a1f5cd543418af24e3aa71cc2c54bd96bc8137122303c90da
  sources/tests/scripts/release-heading.test.js.txt:
    sourcePath: tests/scripts/release-heading.test.js
    mode: "100644"
    sha256: cd14a6f1fa4207f8c386bd4d9e199aed705cbe6b26ef3cbd5b8e975800983743
  sources/tests/scripts/release-publish.test.js.txt:
    sourcePath: tests/scripts/release-publish.test.js
    mode: "100644"
    sha256: 3f07a2a9310084607e7f1e4ed932596d1b3e1dc79855fff75adbcafbf9c8c979
  sources/tests/scripts/release-video-suite.test.js.txt:
    sourcePath: tests/scripts/release-video-suite.test.js
    mode: "100644"
    sha256: 4432a54604a2a77816451fd8317161b7245aadba3d2558f65ca1365c741f28c0
  sources/tests/scripts/release.test.js.txt:
    sourcePath: tests/scripts/release.test.js
    mode: "100644"
    sha256: a4e306daccd2e9d18b1b264fcb5e83d3c575e8541fed64490199d33debcb2dfe
  sources/tests/scripts/repair.test.js.txt:
    sourcePath: tests/scripts/repair.test.js
    mode: "100644"
    sha256: c5d23820f8ac4fcbc44f8eed77db1638a96fa093b2f5f2e1d8b3e5971aded2dc
  sources/tests/scripts/session-inspect.test.js.txt:
    sourcePath: tests/scripts/session-inspect.test.js
    mode: "100644"
    sha256: 0f9c0dec478af3b07661d3e2ef824f1f3ea9a7dc608614956a72c4880a15cdce
  sources/tests/scripts/sessions-cli.test.js.txt:
    sourcePath: tests/scripts/sessions-cli.test.js
    mode: "100644"
    sha256: 154d97dbe533411afb3c9f17890276af4ef9e74f9722e26fc178da4c6a18fe6e
  sources/tests/scripts/setup-options.test.js.txt:
    sourcePath: tests/scripts/setup-options.test.js
    mode: "100644"
    sha256: f436c2f11d00f6e882b80821279fb8b04d4e5812e8349ae0075548ca0f71935e
  sources/tests/scripts/setup-package-manager.test.js.txt:
    sourcePath: tests/scripts/setup-package-manager.test.js
    mode: "100644"
    sha256: 59479e141fb4c17080045d767568e39c304cb45a69091bfecc8e17457883c14f
  sources/tests/scripts/setup.test.js.txt:
    sourcePath: tests/scripts/setup.test.js
    mode: "100644"
    sha256: ee0e4ce843fe47ff106db0db17b61152d8f15e3eb953db1962bf455ac3f5ed2d
  sources/tests/scripts/skill-create-output.test.js.txt:
    sourcePath: tests/scripts/skill-create-output.test.js
    mode: "100644"
    sha256: d4c79550f34035ad0bc906c0dc0f9533375db494744b6074ce8821c5315db060
  sources/tests/scripts/skill-stocktake-discovery.test.js.txt:
    sourcePath: tests/scripts/skill-stocktake-discovery.test.js
    mode: "100644"
    sha256: bcd6705950a1de7e0f0780700cb6ed07e0f085aec223825d16a5d0ea6434fef7
  sources/tests/scripts/skill-stocktake-save-results.test.js.txt:
    sourcePath: tests/scripts/skill-stocktake-save-results.test.js
    mode: "100755"
    sha256: 05d4bf8c1ce5fb81913d6fb8c02f6080be0fabfc8eb021cd24f3ce0ba996edf8
  sources/tests/scripts/skills-health-missing-lib.test.js.txt:
    sourcePath: tests/scripts/skills-health-missing-lib.test.js
    mode: "100644"
    sha256: 8c23b6d276b831537a909e2ed442407e5ef8e25dc9d8b6cfc8a56a6b4b21b45f
  sources/tests/scripts/sync-ecc-to-codex.test.js.txt:
    sourcePath: tests/scripts/sync-ecc-to-codex.test.js
    mode: "100644"
    sha256: 0c009ee8bb76b22cb549aa30ba173d4922167ffe463bf89daf0e3a156c156068
  sources/tests/scripts/trae-install.test.js.txt:
    sourcePath: tests/scripts/trae-install.test.js
    mode: "100644"
    sha256: 4748bea1b8c20f34e57a2377fc1a1103ccae04dd10c5efd93a643e6406b8d6e1
  sources/tests/scripts/ui-canvas-ack.test.js.txt:
    sourcePath: tests/scripts/ui-canvas-ack.test.js
    mode: "100644"
    sha256: d40cc7660823d1c43e35ad7701eac5f4593bf6b38abe715f709aa9c4a789a857
  sources/tests/scripts/ui-canvas-numeric-replay.test.js.txt:
    sourcePath: tests/scripts/ui-canvas-numeric-replay.test.js
    mode: "100644"
    sha256: 4a36061bad8c31c208d617a25fe7834acb5c300c630e87d70b113dbddd8f82b5
  sources/tests/scripts/ui-canvas-replay-validation.test.js.txt:
    sourcePath: tests/scripts/ui-canvas-replay-validation.test.js
    mode: "100644"
    sha256: eadeddcd9fddd5ba5ee563bdf0af03aedbac73a1ee8d436bb2da22e5955c0fa0
  sources/tests/scripts/ui-canvas.test.js.txt:
    sourcePath: tests/scripts/ui-canvas.test.js
    mode: "100644"
    sha256: fb8e33bc956316d311d41ca3f18547278fe99120d6b54519589c4445f0888aff
  sources/tests/scripts/uninstall.test.js.txt:
    sourcePath: tests/scripts/uninstall.test.js
    mode: "100644"
    sha256: 899b9f026676db308c1555b4c91984ad6e5a8cbc0a5756f14a0586f90ef2bf8c
  sources/tests/scripts/validate-carrier-closure.test.js.txt:
    sourcePath: tests/scripts/validate-carrier-closure.test.js
    mode: "100644"
    sha256: 9fd458f09941fbdf631116e8f051660da9f9009148f75e0429fe97c2fa735506
  sources/tests/scripts/welcome.test.js.txt:
    sourcePath: tests/scripts/welcome.test.js
    mode: "100644"
    sha256: a7714c2850f8574f8571338fcc8b7ca41f6adc166255ac2cd1f774ee218585c8
  sources/tests/scripts/work-items-github.test.js.txt:
    sourcePath: tests/scripts/work-items-github.test.js
    mode: "100644"
    sha256: cddc61206b8c5097cf2688407f54ef2209e245756e71ace40d8be4991589999f
  sources/tests/scripts/work-items-identity.test.js.txt:
    sourcePath: tests/scripts/work-items-identity.test.js
    mode: "100644"
    sha256: 334831fb27e2f51e31d8e767335c440bd7eed3b7befb0091f5ca5d018bdb3d4e
  sources/tests/scripts/work-items.test.js.txt:
    sourcePath: tests/scripts/work-items.test.js
    mode: "100644"
    sha256: 7d5f7b849924bb58f78e08dd5ddd18e66c8d10eb222fb0f6e3a296528e8bd26e
  sources/tests/security/rag-pipeline-reviewer-boundaries.test.js.txt:
    sourcePath: tests/security/rag-pipeline-reviewer-boundaries.test.js
    mode: "100644"
    sha256: aff0c42dbb64b4f41874f3c5c1172a19ea7b838f0583e3a83d7180271ff5da90
  sources/tests/skills/build-agreement.test.js.txt:
    sourcePath: tests/skills/build-agreement.test.js
    mode: "100644"
    sha256: 3ceccef10a42de1bf7c850bd6f0250eff8cc62486c37b86fd3984428af182be2
  sources/tests/skills/ck-forget.test.js.txt:
    sourcePath: tests/skills/ck-forget.test.js
    mode: "100644"
    sha256: 007a0e567fc684b5fbeb6d8abefa46466bdcbb8813802589ac916751f7498115
  sources/tests/skills/ck-init.test.js.txt:
    sourcePath: tests/skills/ck-init.test.js
    mode: "100644"
    sha256: 57963c2faab49aae3b7fc5145fea1d16bbcbd1741b6833d48dfb4ac771e4f90a
  sources/tests/skills/ck-migrate.test.js.txt:
    sourcePath: tests/skills/ck-migrate.test.js
    mode: "100644"
    sha256: 6371ec76fecb6790b5b51dd51aff6a6f6471a8da5b868f6afae84cdd6454aa87
  sources/tests/skills/ck-paths.test.js.txt:
    sourcePath: tests/skills/ck-paths.test.js
    mode: "100644"
    sha256: 44e96976f7f5d800628776d28a53a581445b8dccd3332f6d0a232ed997c934d0
  sources/tests/skills/context-budget.test.js.txt:
    sourcePath: tests/skills/context-budget.test.js
    mode: "100644"
    sha256: 6c0492cb8ffa92b84f2080e02fb139683825f68421abf9d5a392c09b0dce4422
  sources/tests/skills/delivery-gate-quality-gate.test.js.txt:
    sourcePath: tests/skills/delivery-gate-quality-gate.test.js
    mode: "100644"
    sha256: 729dd0406b56e77053db61b7a1968d238c41468543fc9e930ac3941db95d5668
  sources/tests/skills/desk-pattern-skills.test.js.txt:
    sourcePath: tests/skills/desk-pattern-skills.test.js
    mode: "100644"
    sha256: f0caa4148c5ed12ec2837886bde3d5b7bc2b3c6094abd27c0cb641ed0789c6dc
  sources/tests/skills/django-celery.test.js.txt:
    sourcePath: tests/skills/django-celery.test.js
    mode: "100644"
    sha256: ec296ec3aa2edb4fbcd39fd4c9b6a61b6445127102f54de00819136049b9d232
  sources/tests/skills/docker-patterns.test.js.txt:
    sourcePath: tests/skills/docker-patterns.test.js
    mode: "100644"
    sha256: e1bd161125c35e718d62df31019d74911d1f9d492160eec3b452680380444a18
  sources/tests/skills/docs-governance.test.js.txt:
    sourcePath: tests/skills/docs-governance.test.js
    mode: "100644"
    sha256: 5638e23a1cc5d1b93b3211989d24c6571150362e2cc80bd5ac6bb1786d66fa64
  sources/tests/skills/frontend-design-direction.test.js.txt:
    sourcePath: tests/skills/frontend-design-direction.test.js
    mode: "100644"
    sha256: c58c05a694995715ec6e8c10b5978396488d29db15a5046632deaeaf9e479b68
  sources/tests/skills/frontend-slides-export-pdf.test.js.txt:
    sourcePath: tests/skills/frontend-slides-export-pdf.test.js
    mode: "100644"
    sha256: 6535ba5247905ed07c26830800ddece7d78aee4c6913e77d733abd1f18ddf784
  sources/tests/skills/intent-driven-development.test.js.txt:
    sourcePath: tests/skills/intent-driven-development.test.js
    mode: "100644"
    sha256: 5da024e43390e12c4d09be6a48ee57b8f8296fd7ab57612c18eec539f400d0a4
  sources/tests/skills/mcp-dependency-review.test.js.txt:
    sourcePath: tests/skills/mcp-dependency-review.test.js
    mode: "100644"
    sha256: 33e93d1673d80c1de4eaa8cc443333337888a135fb3fd7238c4557836330bd6b
  sources/tests/skills/module-governance.test.js.txt:
    sourcePath: tests/skills/module-governance.test.js
    mode: "100644"
    sha256: d901438afcd88f273f23abb057e3297c111fb659e691827112f850ecaaf5402e
  sources/tests/skills/opensource-forker-history.test.js.txt:
    sourcePath: tests/skills/opensource-forker-history.test.js
    mode: "100644"
    sha256: b98ac5efafa03107aa7ddeda877225ce48f82b2a879340d96fa344866c369af2
  sources/tests/skills/opensource-pipeline-publish-guard.test.js.txt:
    sourcePath: tests/skills/opensource-pipeline-publish-guard.test.js
    mode: "100644"
    sha256: 7adeaab0570ea885bf11d7ae98d7bf8ea4cd7409d17a3777f67ba24209816831
  sources/tests/skills/plan-orchestrate-registry.test.js.txt:
    sourcePath: tests/skills/plan-orchestrate-registry.test.js
    mode: "100644"
    sha256: b370786edbb6e5943b63f2ee44bee0b3d1241b14feda7f162c270c75df682d81
  sources/tests/skills/plugin-root-invocations.test.js.txt:
    sourcePath: tests/skills/plugin-root-invocations.test.js
    mode: "100644"
    sha256: be626fd9d86b0ec574e9c013b6f6aeba3990a1c2ee37b3175fa1dad955845f6d
  sources/tests/skills/prompt-caching-strategy.test.js.txt:
    sourcePath: tests/skills/prompt-caching-strategy.test.js
    mode: "100644"
    sha256: 06ec2faa56bc2dc851643656eb8daa5480afe485841a90fa889a76d2f0f53b09
  sources/tests/skills/rails-security.test.js.txt:
    sourcePath: tests/skills/rails-security.test.js
    mode: "100644"
    sha256: d71a3e59c462a7ee2f97f64e37df84b397bce95cff844120af7ce7cbf22629cb
  sources/tests/skills/repo-scan-install.test.js.txt:
    sourcePath: tests/skills/repo-scan-install.test.js
    mode: "100644"
    sha256: ec72853899a608fd893e7f5b791715909a8e803411b739dc783e216740fb135b
  sources/tests/skills/sanitizer-unreadable.test.js.txt:
    sourcePath: tests/skills/sanitizer-unreadable.test.js
    mode: "100644"
    sha256: 3d503a6ebedfc2ffdcc54ae391eb79ae2b524868a4b72d00b7470dc8f3332485
  sources/tests/skills/terminal-opener.test.js.txt:
    sourcePath: tests/skills/terminal-opener.test.js
    mode: "100644"
    sha256: 12c40ffa7ecef4ca5eb33fd3d3d377fd7452b300fd6fed84d96f67b39e9763ba
  sources/tests/skills/test_approval_delivery_claims.py.txt:
    sourcePath: tests/skills/test_approval_delivery_claims.py
    mode: "100644"
    sha256: d90051ec29546e8de3b8bfd3a85b7f005a2d393116beee7aa87e175bcf8e3cb9
  sources/tests/skills/typescript-patterns.test.js.txt:
    sourcePath: tests/skills/typescript-patterns.test.js
    mode: "100644"
    sha256: 871a0aecaf29038466b65eb842e5d2f8f9af3b9961e2e896d22e5c448ac4f98d
  sources/tests/skills/yoruba-localization.test.js.txt:
    sourcePath: tests/skills/yoruba-localization.test.js
    mode: "100644"
    sha256: 3cf2e57a2d0bc90df7ce8cfb4f0b02aa66ef4225a924b9bae47eb16d19d7a8c8
  sources/tests/test_agent_self_evaluation.py.txt:
    sourcePath: tests/test_agent_self_evaluation.py
    mode: "100644"
    sha256: 30cb5f72e5184b7e3e3d3a34c5883d620e6eb8f1f097ba01be10aedff0ccebb2
  sources/tests/test_astraflow_provider.py.txt:
    sourcePath: tests/test_astraflow_provider.py
    mode: "100644"
    sha256: bc70f0617bfb2c713d8da99a0cb3f158785fa50c8c15bb0e50da3cb0997bc2ce
  sources/tests/test_atlas_provider.py.txt:
    sourcePath: tests/test_atlas_provider.py
    mode: "100644"
    sha256: 957f2de6b26c2f675937ce042738e3339d703f361e023f04001dd1f52800f935
  sources/tests/test_builder.py.txt:
    sourcePath: tests/test_builder.py
    mode: "100644"
    sha256: 9ef6bfeb01d3a5320fc9d8ddc6e02ab09fbcd5d92881cf52b814771ac4085709
  sources/tests/test_claude_provider.py.txt:
    sourcePath: tests/test_claude_provider.py
    mode: "100644"
    sha256: 505907317a787c6a4f5a1ff70901f0f7589dbe91d7b457452d09343f75cf6ada
  sources/tests/test_docs_governance_audit.py.txt:
    sourcePath: tests/test_docs_governance_audit.py
    mode: "100644"
    sha256: 1b9798effce26e7e443833e83d3e235afceaf39fa2322c0970601932c413fbb4
  sources/tests/test_executor.py.txt:
    sourcePath: tests/test_executor.py
    mode: "100644"
    sha256: 4d5cf7080dbcaae0d61dc752b1ccf467eda04619a7a1a10daf95cac6b2fb0c16
  sources/tests/test_invariant_runner.py.txt:
    sourcePath: tests/test_invariant_runner.py
    mode: "100644"
    sha256: a65e060ee9192b1747acddcddf036fab514604da6047e17c1d0c81a62a7d27c1
  sources/tests/test_minimax_current_contract.py.txt:
    sourcePath: tests/test_minimax_current_contract.py
    mode: "100644"
    sha256: 050881afd74624c0140640cfb69fcb1f77069f983c016c4c3a30ca7bd97411ac
  sources/tests/test_minimax_provider.py.txt:
    sourcePath: tests/test_minimax_provider.py
    mode: "100644"
    sha256: 68e954dc944f7a61396fa05e72e006469de56c7ea272865eb165e65005562306
  sources/tests/test_model_config.py.txt:
    sourcePath: tests/test_model_config.py
    mode: "100644"
    sha256: 7da91fcdb25cc190ef867b4b6047ff1a6d33ebae7673078d7ef948a5ff0aa62d
  sources/tests/test_ollama_usage.py.txt:
    sourcePath: tests/test_ollama_usage.py
    mode: "100644"
    sha256: 01494972197396117b04682eb86ae161abfd680b287186c03db50ae51aa936ff
  sources/tests/test_provider_http_status.py.txt:
    sourcePath: tests/test_provider_http_status.py
    mode: "100644"
    sha256: 05e8b83004ec0677a9ee2b16779c9902ef4ac955dca06ee5c9ff65bed4594b9d
  sources/tests/test_provider_tools.py.txt:
    sourcePath: tests/test_provider_tools.py
    mode: "100644"
    sha256: baf8d06e2e964f9592ed930728f676b6647badc1f49d4e6e8a64b2a2392778a8
  sources/tests/test_react_provider_lifecycle.py.txt:
    sourcePath: tests/test_react_provider_lifecycle.py
    mode: "100644"
    sha256: 5972880a6630597cd3964511230839c81a2693833146d83aea5e2fc453491115
  sources/tests/test_react_provider_queue.py.txt:
    sourcePath: tests/test_react_provider_queue.py
    mode: "100644"
    sha256: 962827689a9f0bee3d507c74928d1dc2b8d53a117b1fcf5cb668311e236c1190
  sources/tests/test_react_responsiveness.py.txt:
    sourcePath: tests/test_react_responsiveness.py
    mode: "100644"
    sha256: 19ddefcb501b24a4fb0c90830a042f5266683a3401daa3d349f92a35f72ee47c
  sources/tests/test_reasoning.py.txt:
    sourcePath: tests/test_reasoning.py
    mode: "100644"
    sha256: 49fd629f65924a30eb7848e6f700360a100a3a0e1bef928d4ff368789dcd7702
  sources/tests/test_resolver.py.txt:
    sourcePath: tests/test_resolver.py
    mode: "100644"
    sha256: 3e4744e03f8cf419f953c6c9832baf2b2b409cd7febc03c38f0d0af4d0caffad
  sources/tests/test_selector.py.txt:
    sourcePath: tests/test_selector.py
    mode: "100644"
    sha256: 42a72f674f063802a2c306fc28f51097a8da01bdae4c231b5b47a785a431d781
  sources/tests/test_selector_workflows.py.txt:
    sourcePath: tests/test_selector_workflows.py
    mode: "100644"
    sha256: 1c7a9c6baa33ab09ad6a177bb59a7a798df4138d3b935dd13a00ea8ce842c08e
  sources/tests/test_taste_blender.py.txt:
    sourcePath: tests/test_taste_blender.py
    mode: "100644"
    sha256: d253547275054d4083c1010f46f1ff1b7b320670d9ff5c8867d0e8f34d92f070
  sources/tests/test_taste_mint3d.py.txt:
    sourcePath: tests/test_taste_mint3d.py
    mode: "100644"
    sha256: 494c4a53c980306d6768533bde4e10451723e4a7beb7abfcbb25c480ab6eb691
  sources/tests/test_taste_overlays.py.txt:
    sourcePath: tests/test_taste_overlays.py
    mode: "100644"
    sha256: 735764c22fc4d45df12c44b0df3d1b5ae7263f6b73b5b5114f00a76fb545c16f
  sources/tests/test_taste_pipeline.py.txt:
    sourcePath: tests/test_taste_pipeline.py
    mode: "100644"
    sha256: 7410cf7a51b5fca2ae9b6e077b853c6f41f2e747dddb0ad1ae97c6d5358a5a44
  sources/tests/test_taste_resolve.py.txt:
    sourcePath: tests/test_taste_resolve.py
    mode: "100644"
    sha256: 3de5365ca6e0d42a9f29232fcdd0bef8037e11e00b5c91e3b209e1a9b0f80be4
  sources/tests/test_taste_transport.py.txt:
    sourcePath: tests/test_taste_transport.py
    mode: "100644"
    sha256: f52fc3b82ba5daea38541e49cc7f62a716ebfe8cf99544ff131ac33d03bf91cb
  sources/tests/test_taste_verify.py.txt:
    sourcePath: tests/test_taste_verify.py
    mode: "100644"
    sha256: d0b4cb0c811fe61c1693946c5c406646a7a24e630a6af65d16a6b3c83d439bde
  sources/tests/test_taste_workflow_graphs.py.txt:
    sourcePath: tests/test_taste_workflow_graphs.py
    mode: "100644"
    sha256: 79029b17675df443c6e95b0995eedc4a6504df438f088491b2ce5a1f141af3d8
  sources/tests/test_templates.py.txt:
    sourcePath: tests/test_templates.py
    mode: "100644"
    sha256: 5ed5c61e7420cd1845576c11e3045ee10809f2f6ad882d92d654309409835385
  sources/tests/test_types.py.txt:
    sourcePath: tests/test_types.py
    mode: "100644"
    sha256: 56ce1b87fa0141b83d95391a756bf81c348db58538839f8772c07ecb4a80b90d
  sources/tests/test_videodb_ws_listener.py.txt:
    sourcePath: tests/test_videodb_ws_listener.py
    mode: "100644"
    sha256: 1cc99339ed34322cf78901a6fafc8ad27f9fe819b6bae2b2b66d335b91e79bca
  sources/yarn.lock.txt:
    sourcePath: yarn.lock
    mode: "100644"
    sha256: 0960221bb471759f65d3cbf1aa83a3a235b54b5257705a12210cf6409596c6a0
  sources/ecc2/src/tui/dashboard.rs.txt:
    sourcePath: ecc2/src/tui/dashboard.rs
    mode: "100644"
    sha256: 8101ca74ec2909309f5fc861dd845dc4cac5f4705562d8540465b4c539540fb2
---

# Upstream
