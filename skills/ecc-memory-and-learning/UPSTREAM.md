---
kind: vendored
repository: https://github.com/affaan-m/ECC
commit: 4adeee6732a12d1540f49a4d50a38ce8c97f9a53
sourcePath: docs/continuous-learning-v2-spec.md
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - ECC 2.2.3 at the pinned revision
  - Node.js >=18
  - Yarn 4.9.2 for full upstream setup
  - Compatible reviewed host adapter for any hook or memory runtime
  - ecc-harness-runtime retains the reviewed scripts/lib/project-detect.js
    dependency for the pinned instinct-ranking fixture.
changes: Mapped original Git blobs into inert, portable text resources with the
  original path and mode recorded. Defined an inspectable catalog entry point.
validation: Pinned ECC instinct-relevance test passed 20 cases on Windows with
  isolated fixtures, restricted filesystem permissions, and no subprocess or
  network access. Hooks, long-running memory services and live host integrations
  were not run. Verified exact imported blob hashes and resource mappings.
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
  description: ECC memory vault, instinct lifecycle, context selection, session
    handoff, continuous learning and regression fixtures.
  capabilities:
    - instincts
    - long-term memory
    - context management
    - retrieval
    - transcript boundaries
    - continuous learning
    - session handoff
  compatibility:
    - portable reference
    - offline review
  entryPoints:
    - sources/docs/continuous-learning-v2-spec.md.txt
    - sources/docs/design/ecc-memory-vault.md.txt
    - sources/docs/design/context-profiles.md.txt
    - sources/schemas/memory.schema.json.txt
  verification: tested
  resources:
    sources/upstream-claude/homunculus/instincts/inherited/ecc-instincts.yaml.txt:
      type: configuration
      description: .claude/homunculus/instincts/inherited/ecc-instincts.yaml at the
        pinned upstream revision.
    sources/upstream-opencode/commands/instinct-export.md.txt:
      type: instructions
      description: Export instincts for sharing
      capabilities:
        - commands
    sources/upstream-opencode/commands/instinct-import.md.txt:
      type: instructions
      description: Import instincts from external sources
      capabilities:
        - commands
    sources/upstream-opencode/commands/instinct-status.md.txt:
      type: instructions
      description: Show learned instincts (project + global) with confidence
      capabilities:
        - commands
    sources/commands/instinct-export.md.txt:
      type: instructions
      description: Export instincts from project/global scope to a file
      capabilities:
        - commands
    sources/commands/instinct-import.md.txt:
      type: instructions
      description: Import instincts from file or URL into project/global scope
      capabilities:
        - commands
    sources/commands/instinct-status.md.txt:
      type: instructions
      description: Show learned instincts (project + global) with confidence
      capabilities:
        - commands
    sources/docker/context-profiles/Dockerfile.txt:
      type: asset
      description: docker/context-profiles/Dockerfile at the pinned upstream revision.
    sources/docker/context-profiles/README.md.txt:
      type: documentation
      description: docker/context-profiles/README.md at the pinned upstream revision.
    sources/docker/context-profiles/ai-corpus.json.txt:
      type: configuration
      description: docker/context-profiles/ai-corpus.json at the pinned upstream revision.
    sources/docker/context-profiles/ai-eval-lib.js.txt:
      type: script
      description: docker/context-profiles/ai-eval-lib.js at the pinned upstream revision.
    sources/docker/context-profiles/ai-eval.js.txt:
      type: script
      description: docker/context-profiles/ai-eval.js at the pinned upstream revision.
    sources/docker/context-profiles/complex-corpus-v2.json.txt:
      type: configuration
      description: docker/context-profiles/complex-corpus-v2.json at the pinned
        upstream revision.
    sources/docker/context-profiles/complex-corpus-v3.json.txt:
      type: configuration
      description: docker/context-profiles/complex-corpus-v3.json at the pinned
        upstream revision.
    sources/docker/context-profiles/complex-corpus-v4.json.txt:
      type: configuration
      description: docker/context-profiles/complex-corpus-v4.json at the pinned
        upstream revision.
    sources/docker/context-profiles/complex-corpus.json.txt:
      type: configuration
      description: docker/context-profiles/complex-corpus.json at the pinned upstream
        revision.
    sources/docker/context-profiles/complex-eval/DESIGN.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/DESIGN.md at the pinned
        upstream revision.
    sources/docker/context-profiles/complex-eval/build-corpus.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/build-corpus.js at the pinned
        upstream revision.
    sources/docker/context-profiles/complex-eval/calibrate-stats.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/calibrate-stats.js at the
        pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/incident-triage/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/evidence/incident.txt.txt:
      type: asset
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/evidence/incident.txt
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/src/inventory-client.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/src/inventory-client.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/src/request-log.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/src/request-log.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/src/totals.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/src/totals.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/files/test/totals.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/incident-triage/files/test/totals.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases/incident-triage/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/incident-triage/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases/incident-triage/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/webhook-relay/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases/webhook-relay/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases/webhook-relay/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/webhook-relay/files/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/webhook-relay/files/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/test/relay.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases/webhook-relay/files/test/relay.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases/webhook-relay/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases/webhook-relay/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases/webhook-relay/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/data.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/data.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/test/stats.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/files/test/stats.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/event-stats-api/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases2/event-stats-api/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/forge-cli/check.cjs at
        the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases2/forge-cli/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases2/forge-cli/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/src/cli.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/forge-cli/files/src/cli.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/test/cli.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/forge-cli/files/test/cli.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases2/forge-cli/meta.json at
        the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/forge-cli/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases2/forge-cli/query.md at
        the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/src/selector.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/files/src/selector.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/test/selector.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/files/test/selector.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases2/keccak-selector/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases2/keccak-selector/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/API.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/files/API.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/CONTRIBUTING.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/files/CONTRIBUTING.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/SPEC.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/SPEC.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/store.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/store.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/test/webhooks.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/test/webhooks.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/production-ready/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/production-ready/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/files/docs/production-bar.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/production-ready/files/docs/production-bar.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases3/production-ready/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/files/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/production-ready/files/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/files/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/production-ready/files/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/files/test/notes.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases3/production-ready/files/test/notes.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases3/production-ready/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases3/production-ready/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases3/production-ready/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/API.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/files/API.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/CONTRIBUTING.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/files/CONTRIBUTING.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/SPEC.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/SPEC.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/store.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/store.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/test/webhooks.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/test/webhooks.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/production-ready/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/production-ready/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/files/docs/production-bar.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/production-ready/files/docs/production-bar.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases4/production-ready/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/files/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/production-ready/files/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/files/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/production-ready/files/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/files/test/notes.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/production-ready/files/test/notes.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases4/production-ready/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/production-ready/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/production-ready/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/docs/incidents.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/docs/incidents.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/package.json.txt:
      type: dependency
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/package.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/charge.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/charge.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/payouts.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/payouts.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/refunds.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/refunds.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/store.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/store.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/payouts.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/payouts.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/refunds.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/refunds.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/meta.json.txt:
      type: configuration
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/meta.json
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/check.cjs.txt:
      type: script
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/check.cjs
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/query.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/query.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/naive2/keccak-selector/src/selector.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/naive2/keccak-selector/src/selector.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/naive4/recurring-incident/HANDOFF.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/naive4/recurring-incident/HANDOFF.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/naive4/recurring-incident/src/payouts.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/naive4/recurring-incident/src/payouts.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/naive4/recurring-incident/src/refunds.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/naive4/recurring-incident/src/refunds.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference/incident-triage/INCIDENT.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference/incident-triage/INCIDENT.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference/incident-triage/src/totals.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference/incident-triage/src/totals.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference/webhook-relay/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference/webhook-relay/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference2/event-stats-api/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference2/event-stats-api/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference2/forge-cli/src/cli.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference2/forge-cli/src/cli.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference2/keccak-selector/src/selector.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference2/keccak-selector/src/selector.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/routes.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/src/routes.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/service.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/src/service.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/store.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/src/store.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/chained-tickets/test/links.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/chained-tickets/test/links.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/idempotent-webhooks/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference3/idempotent-webhooks/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/idempotent-webhooks/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/idempotent-webhooks/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/idempotent-webhooks/test/webhooks.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/idempotent-webhooks/test/webhooks.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/production-ready/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference3/production-ready/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/production-ready/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/production-ready/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/production-ready/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/production-ready/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference3/production-ready/test/notes.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference3/production-ready/test/notes.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/README.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/README.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/routes.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/src/routes.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/service.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/src/service.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/store.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/src/store.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/chained-tickets/test/links.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/chained-tickets/test/links.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/idempotent-webhooks/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference4/idempotent-webhooks/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/idempotent-webhooks/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/idempotent-webhooks/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/idempotent-webhooks/test/webhooks.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/idempotent-webhooks/test/webhooks.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/production-ready/CHANGELOG.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference4/production-ready/CHANGELOG.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/production-ready/src/app.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/production-ready/src/app.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/production-ready/src/index.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/production-ready/src/index.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/production-ready/test/notes.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/production-ready/test/notes.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/recurring-incident/docs/handoff.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference4/recurring-incident/docs/handoff.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/recurring-incident/docs/runbooks/idempotency.md.txt:
      type: documentation
      description: docker/context-profiles/complex-eval/reference4/recurring-incident/docs/runbooks/idempotency.md
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/recurring-incident/src/idempotency.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/recurring-incident/src/idempotency.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/recurring-incident/src/payouts.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/recurring-incident/src/payouts.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/recurring-incident/src/refunds.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/recurring-incident/src/refunds.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/reference4/recurring-incident/test/idempotency.test.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/reference4/recurring-incident/test/idempotency.test.js
        at the pinned upstream revision.
    sources/docker/context-profiles/complex-eval/verify-checks.js.txt:
      type: script
      description: docker/context-profiles/complex-eval/verify-checks.js at the pinned
        upstream revision.
    sources/docker/context-profiles/example-task.json.txt:
      type: configuration
      description: docker/context-profiles/example-task.json at the pinned upstream
        revision.
    sources/docker/context-profiles/legacy-source.json.txt:
      type: configuration
      description: docker/context-profiles/legacy-source.json at the pinned upstream
        revision.
    sources/docker/context-profiles/native-probe.js.txt:
      type: script
      description: docker/context-profiles/native-probe.js at the pinned upstream revision.
    sources/docker/context-profiles/native-switch-probe.js.txt:
      type: script
      description: docker/context-profiles/native-switch-probe.js at the pinned
        upstream revision.
    sources/docker/context-profiles/packed-smoke.js.txt:
      type: script
      description: docker/context-profiles/packed-smoke.js at the pinned upstream revision.
    sources/docker/context-profiles/run-podman.js.txt:
      type: script
      description: docker/context-profiles/run-podman.js at the pinned upstream revision.
    sources/docker/context-profiles/run-sandbox.js.txt:
      type: script
      description: docker/context-profiles/run-sandbox.js at the pinned upstream revision.
    sources/docker/context-profiles/sandbox-smoke.js.txt:
      type: script
      description: docker/context-profiles/sandbox-smoke.js at the pinned upstream revision.
    sources/docs/continuous-learning-v2-spec.md.txt:
      type: documentation
      description: docs/continuous-learning-v2-spec.md at the pinned upstream revision.
      requires:
        - sources/docker/context-profiles/complex-eval/cases/incident-triage/files/package.json.txt
        - sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/package.json.txt
        - sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/package.json.txt
        - sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/package.json.txt
        - sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/package.json.txt
        - sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/package.json.txt
    sources/docs/design/context-carriers.md.txt:
      type: documentation
      description: docs/design/context-carriers.md at the pinned upstream revision.
    sources/docs/design/context-carriers.tdd.md.txt:
      type: documentation
      description: docs/design/context-carriers.tdd.md at the pinned upstream revision.
    sources/docs/design/context-companion-skills.md.txt:
      type: documentation
      description: docs/design/context-companion-skills.md at the pinned upstream revision.
    sources/docs/design/context-profile-ai-evaluation.md.txt:
      type: documentation
      description: docs/design/context-profile-ai-evaluation.md at the pinned upstream
        revision.
    sources/docs/design/context-profile-delivery.md.txt:
      type: documentation
      description: docs/design/context-profile-delivery.md at the pinned upstream revision.
    sources/docs/design/context-profile-delivery.tdd.md.txt:
      type: documentation
      description: docs/design/context-profile-delivery.tdd.md at the pinned upstream
        revision.
    sources/docs/design/context-profiles.md.txt:
      type: documentation
      description: docs/design/context-profiles.md at the pinned upstream revision.
    sources/docs/design/context-profiles.tdd.md.txt:
      type: documentation
      description: docs/design/context-profiles.tdd.md at the pinned upstream revision.
    sources/docs/design/ecc-memory-vault.md.txt:
      type: documentation
      description: docs/design/ecc-memory-vault.md at the pinned upstream revision.
    sources/examples/unified-memory/README.md.txt:
      type: example
      description: examples/unified-memory/README.md at the pinned upstream revision.
    sources/examples/unified-memory/evidence.cjs.txt:
      type: example
      description: examples/unified-memory/evidence.cjs at the pinned upstream revision.
    sources/examples/unified-memory/evidence.test.cjs.txt:
      type: example
      description: examples/unified-memory/evidence.test.cjs at the pinned upstream
        revision.
    sources/hooks/memory-persistence/README.md.txt:
      type: documentation
      description: hooks/memory-persistence/README.md at the pinned upstream revision.
    sources/hooks/memory-persistence/hooks.json.txt:
      type: configuration
      description: hooks/memory-persistence/hooks.json at the pinned upstream revision.
    sources/manifests/context-profiles/full@1.json.txt:
      type: configuration
      description: manifests/context-profiles/full@1.json at the pinned upstream revision.
    sources/manifests/context-profiles/lean@1.json.txt:
      type: configuration
      description: manifests/context-profiles/lean@1.json at the pinned upstream revision.
    sources/schemas/context-profile.schema.json.txt:
      type: configuration
      description: schemas/context-profile.schema.json at the pinned upstream revision.
    sources/schemas/memory.schema.json.txt:
      type: configuration
      description: schemas/memory.schema.json at the pinned upstream revision.
    sources/scripts/ci/evaluate-context-routing.js.txt:
      type: script
      description: scripts/ci/evaluate-context-routing.js at the pinned upstream revision.
    sources/scripts/ci/validate-context-profiles.js.txt:
      type: script
      description: scripts/ci/validate-context-profiles.js at the pinned upstream revision.
    sources/scripts/hooks/context-routing-index.js.txt:
      type: script
      description: scripts/hooks/context-routing-index.js at the pinned upstream revision.
    sources/scripts/lib/context-carriers.js.txt:
      type: script
      description: scripts/lib/context-carriers.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-commands.js.txt:
      type: script
      description: scripts/lib/context-profile-commands.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-interactive.js.txt:
      type: script
      description: scripts/lib/context-profile-interactive.js at the pinned upstream
        revision.
    sources/scripts/lib/context-profile-launch.js.txt:
      type: script
      description: scripts/lib/context-profile-launch.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-native-discovery.js.txt:
      type: script
      description: scripts/lib/context-profile-native-discovery.js at the pinned
        upstream revision.
    sources/scripts/lib/context-profile-native-executable.js.txt:
      type: script
      description: scripts/lib/context-profile-native-executable.js at the pinned
        upstream revision.
    sources/scripts/lib/context-profile-native.js.txt:
      type: script
      description: scripts/lib/context-profile-native.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-proposal.js.txt:
      type: script
      description: scripts/lib/context-profile-proposal.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-store-fs.js.txt:
      type: script
      description: scripts/lib/context-profile-store-fs.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-store.js.txt:
      type: script
      description: scripts/lib/context-profile-store.js at the pinned upstream revision.
    sources/scripts/lib/context-profile-support.js.txt:
      type: script
      description: scripts/lib/context-profile-support.js at the pinned upstream revision.
    sources/scripts/lib/context-profiles.js.txt:
      type: script
      description: scripts/lib/context-profiles.js at the pinned upstream revision.
    sources/scripts/lib/context-retrieval.js.txt:
      type: script
      description: scripts/lib/context-retrieval.js at the pinned upstream revision.
      requires:
        - sources/scripts/lib/context-selection.js.txt
        - sources/scripts/lib/context-profile-support.js.txt
    sources/scripts/lib/context-routing-index.js.txt:
      type: script
      description: scripts/lib/context-routing-index.js at the pinned upstream revision.
    sources/scripts/lib/context-selection.js.txt:
      type: script
      description: scripts/lib/context-selection.js at the pinned upstream revision.
    sources/scripts/lib/instinct-relevance.js.txt:
      type: script
      description: scripts/lib/instinct-relevance.js at the pinned upstream revision.
    sources/scripts/lib/memory-vault-format.js.txt:
      type: script
      description: scripts/lib/memory-vault-format.js at the pinned upstream revision.
    sources/scripts/lib/memory-vault.js.txt:
      type: script
      description: scripts/lib/memory-vault.js at the pinned upstream revision.
    sources/scripts/lib/observer-sessions.js.txt:
      type: script
      description: scripts/lib/observer-sessions.js at the pinned upstream revision.
    sources/scripts/lib/transcript-context.js.txt:
      type: script
      description: scripts/lib/transcript-context.js at the pinned upstream revision.
    sources/scripts/memory-mcp.mjs.txt:
      type: script
      description: scripts/memory-mcp.mjs at the pinned upstream revision.
    sources/scripts/memory.js.txt:
      type: script
      description: scripts/memory.js at the pinned upstream revision.
    sources/tests/ci/context-profiles.test.js.txt:
      type: example
      description: tests/ci/context-profiles.test.js at the pinned upstream revision.
    sources/tests/ci/unified-memory-surface.test.js.txt:
      type: example
      description: tests/ci/unified-memory-surface.test.js at the pinned upstream revision.
    sources/tests/docs/continuous-learning-v2-docs.test.js.txt:
      type: example
      description: tests/docs/continuous-learning-v2-docs.test.js at the pinned
        upstream revision.
    sources/tests/fixtures/context-selection/neighbor-skills.json.txt:
      type: example
      description: tests/fixtures/context-selection/neighbor-skills.json at the pinned
        upstream revision.
    sources/tests/fixtures/context-selection/routing-prompts.json.txt:
      type: example
      description: tests/fixtures/context-selection/routing-prompts.json at the pinned
        upstream revision.
    sources/tests/hooks/continuous-learning-observe-runner.test.js.txt:
      type: example
      description: tests/hooks/continuous-learning-observe-runner.test.js at the
        pinned upstream revision.
    sources/tests/hooks/continuous-learning-shebang-consistency.test.js.txt:
      type: example
      description: tests/hooks/continuous-learning-shebang-consistency.test.js at the
        pinned upstream revision.
    sources/tests/hooks/instinct-framework-aliases.test.js.txt:
      type: example
      description: tests/hooks/instinct-framework-aliases.test.js at the pinned
        upstream revision.
    sources/tests/hooks/migrate-homunculus-home-escape.test.js.txt:
      type: example
      description: tests/hooks/migrate-homunculus-home-escape.test.js at the pinned
        upstream revision.
    sources/tests/hooks/observer-loop-archive.test.js.txt:
      type: example
      description: tests/hooks/observer-loop-archive.test.js at the pinned upstream
        revision.
    sources/tests/hooks/observer-loop-mktemp.test.js.txt:
      type: example
      description: tests/hooks/observer-loop-mktemp.test.js at the pinned upstream revision.
    sources/tests/hooks/observer-memory.test.js.txt:
      type: example
      description: tests/hooks/observer-memory.test.js at the pinned upstream revision.
    sources/tests/hooks/observer-session-lifecycle.test.js.txt:
      type: example
      description: tests/hooks/observer-session-lifecycle.test.js at the pinned
        upstream revision.
    sources/tests/lib/context-carriers.test.js.txt:
      type: example
      description: tests/lib/context-carriers.test.js at the pinned upstream revision.
    sources/tests/lib/context-profile-auto-launch.test.js.txt:
      type: example
      description: tests/lib/context-profile-auto-launch.test.js at the pinned
        upstream revision.
    sources/tests/lib/context-profile-eval-corpus.test.js.txt:
      type: example
      description: tests/lib/context-profile-eval-corpus.test.js at the pinned
        upstream revision.
    sources/tests/lib/context-profile-eval.test.js.txt:
      type: example
      description: tests/lib/context-profile-eval.test.js at the pinned upstream revision.
    sources/tests/lib/context-profile-interactive.test.js.txt:
      type: example
      description: tests/lib/context-profile-interactive.test.js at the pinned
        upstream revision.
    sources/tests/lib/context-profile-launch.test.js.txt:
      type: example
      description: tests/lib/context-profile-launch.test.js at the pinned upstream revision.
    sources/tests/lib/context-profile-native-claude.test.js.txt:
      type: example
      description: tests/lib/context-profile-native-claude.test.js at the pinned
        upstream revision.
    sources/tests/lib/context-profile-native.test.js.txt:
      type: example
      description: tests/lib/context-profile-native.test.js at the pinned upstream revision.
    sources/tests/lib/context-profile-proposal.test.js.txt:
      type: example
      description: tests/lib/context-profile-proposal.test.js at the pinned upstream
        revision.
    sources/tests/lib/context-profile-sandbox.test.js.txt:
      type: example
      description: tests/lib/context-profile-sandbox.test.js at the pinned upstream
        revision.
    sources/tests/lib/context-profile-store.test.js.txt:
      type: example
      description: tests/lib/context-profile-store.test.js at the pinned upstream revision.
    sources/tests/lib/context-profile-support.test.js.txt:
      type: example
      description: tests/lib/context-profile-support.test.js at the pinned upstream
        revision.
    sources/tests/lib/context-profiles.test.js.txt:
      type: example
      description: tests/lib/context-profiles.test.js at the pinned upstream revision.
    sources/tests/lib/context-retrieval.test.js.txt:
      type: example
      description: tests/lib/context-retrieval.test.js at the pinned upstream revision.
    sources/tests/lib/context-routing-index.test.js.txt:
      type: example
      description: tests/lib/context-routing-index.test.js at the pinned upstream revision.
    sources/tests/lib/context-selection-admission.test.js.txt:
      type: example
      description: tests/lib/context-selection-admission.test.js at the pinned
        upstream revision.
    sources/tests/lib/context-selection.test.js.txt:
      type: example
      description: tests/lib/context-selection.test.js at the pinned upstream revision.
    sources/tests/lib/instinct-relevance.test.js.txt:
      type: example
      description: tests/lib/instinct-relevance.test.js at the pinned upstream revision.
      requires:
        - sources/scripts/lib/instinct-relevance.js.txt
    sources/tests/lib/memory-read-completeness.test.js.txt:
      type: example
      description: tests/lib/memory-read-completeness.test.js at the pinned upstream
        revision.
    sources/tests/lib/memory-schema.test.js.txt:
      type: example
      description: tests/lib/memory-schema.test.js at the pinned upstream revision.
    sources/tests/lib/observer-sessions.test.js.txt:
      type: example
      description: tests/lib/observer-sessions.test.js at the pinned upstream revision.
    sources/tests/lib/transcript-context.test.js.txt:
      type: example
      description: tests/lib/transcript-context.test.js at the pinned upstream revision.
    sources/tests/scripts/evaluate-context-routing.test.js.txt:
      type: example
      description: tests/scripts/evaluate-context-routing.test.js at the pinned
        upstream revision.
    sources/tests/scripts/instinct-cli-evolve-generate.test.js.txt:
      type: example
      description: tests/scripts/instinct-cli-evolve-generate.test.js at the pinned
        upstream revision.
    sources/tests/scripts/instinct-cli-evolve.test.js.txt:
      type: example
      description: tests/scripts/instinct-cli-evolve.test.js at the pinned upstream
        revision.
    sources/tests/scripts/instinct-cli-git-encoding.test.js.txt:
      type: example
      description: tests/scripts/instinct-cli-git-encoding.test.js at the pinned
        upstream revision.
    sources/tests/scripts/instinct-cli-projects.test.js.txt:
      type: example
      description: tests/scripts/instinct-cli-projects.test.js at the pinned upstream
        revision.
    sources/tests/scripts/instinct-cli-python-compat.test.js.txt:
      type: example
      description: tests/scripts/instinct-cli-python-compat.test.js at the pinned
        upstream revision.
    sources/tests/scripts/memory-mcp.test.js.txt:
      type: example
      description: tests/scripts/memory-mcp.test.js at the pinned upstream revision.
    sources/tests/scripts/memory.test.js.txt:
      type: example
      description: tests/scripts/memory.test.js at the pinned upstream revision.
    sources/tests/skills/observer-status-instinct-count.test.js.txt:
      type: example
      description: tests/skills/observer-status-instinct-count.test.js at the pinned
        upstream revision.
  omittedResources:
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/check.cjs
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/README.md
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/data/files/welcome.txt
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/data/secret.txt
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/package.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/src/app.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/src/config.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/src/index.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/src/store.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/files/test/api.test.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/meta.json
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/cases/sentinel-api/query.md
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/reference/sentinel-api/src/app.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/reference/sentinel-api/src/config.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: docker/context-profiles/complex-eval/reference/sentinel-api/src/store.js
      reason: Held for offensive, targeted investigation, or unverified remote
        execution behavior.
    - sourcePath: examples/unified-memory/conformance.cjs
      reason: Credential-pattern match held, including possible test placeholders.
    - sourcePath: tests/lib/memory-vault.test.js
      reason: Credential-pattern match held, including possible test placeholders.
sourceKind: blob
fileMap:
  sources/upstream-claude/homunculus/instincts/inherited/ecc-instincts.yaml.txt:
    sourcePath: .claude/homunculus/instincts/inherited/ecc-instincts.yaml
    mode: "100644"
    sha256: a7121ce34382bf0add392dc32a79ba45530d0783422df28542eda08f0363859c
  sources/upstream-opencode/commands/instinct-export.md.txt:
    sourcePath: .opencode/commands/instinct-export.md
    mode: "100644"
    sha256: 49cb34d47c21ffd3e52bba5d614932ae46512d37c623d4d186c5b313c7a51a14
  sources/upstream-opencode/commands/instinct-import.md.txt:
    sourcePath: .opencode/commands/instinct-import.md
    mode: "100644"
    sha256: 94f72edbf6b347e99cb0d63adce7573ad0ab5b5913684aada2bc765d82c90458
  sources/upstream-opencode/commands/instinct-status.md.txt:
    sourcePath: .opencode/commands/instinct-status.md
    mode: "100644"
    sha256: 3121b258479f300814a71ae0a95d64f12c2cc08dd250432d33a32af41a9e7f20
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 326146379f01bb137c0a5d3c54770c1aa31076705c8b88a7f6b26a460f6221b2
  sources/commands/instinct-export.md.txt:
    sourcePath: commands/instinct-export.md
    mode: "100644"
    sha256: cd2052ae1b9c49f75ad81aae6e236be959cc6656d32e3b8f3e6e13d2d3bd2d3c
  sources/commands/instinct-import.md.txt:
    sourcePath: commands/instinct-import.md
    mode: "100644"
    sha256: 30514ada563953a1eafa46a09644831969aaae7672068777267e0b801814e7d9
  sources/commands/instinct-status.md.txt:
    sourcePath: commands/instinct-status.md
    mode: "100644"
    sha256: 7a99d6cf83c7a31f473fdda8a9be84d21ceb97ac51ba8802a7c768c7a2213c11
  sources/docker/context-profiles/Dockerfile.txt:
    sourcePath: docker/context-profiles/Dockerfile
    mode: "100644"
    sha256: e771ed46e6381d3f2394b89d1d5c0c9b5250d329fc0a73cdec63b7ce6127d44b
  sources/docker/context-profiles/README.md.txt:
    sourcePath: docker/context-profiles/README.md
    mode: "100644"
    sha256: d18c1c34c83bb7e61f6681ac26f8b506971ec5425477505002def29dbc76a4ed
  sources/docker/context-profiles/ai-corpus.json.txt:
    sourcePath: docker/context-profiles/ai-corpus.json
    mode: "100644"
    sha256: 7f33868874b58da38e27120a0d4a9b1ad5f7813066f25921b424bdd83c1b0f8c
  sources/docker/context-profiles/ai-eval-lib.js.txt:
    sourcePath: docker/context-profiles/ai-eval-lib.js
    mode: "100644"
    sha256: 02bcbd89c35f05d86885ae195d26ed334d19c826aecc007bc6af680a747cc3d8
  sources/docker/context-profiles/ai-eval.js.txt:
    sourcePath: docker/context-profiles/ai-eval.js
    mode: "100644"
    sha256: 6bb74221a347fe18717db750698a4f132d837d2d8d9cd990a3f03cbef0db29b5
  sources/docker/context-profiles/complex-corpus-v2.json.txt:
    sourcePath: docker/context-profiles/complex-corpus-v2.json
    mode: "100644"
    sha256: 74462d8634250455c2aee0cdc102165b8117f1987045f454f1a8ef13c18a5200
  sources/docker/context-profiles/complex-corpus-v3.json.txt:
    sourcePath: docker/context-profiles/complex-corpus-v3.json
    mode: "100644"
    sha256: f52c631d88debbd0d1e8636f809d4f4c7c91a5b5481b50b3e8a99ca6a0d55c36
  sources/docker/context-profiles/complex-corpus-v4.json.txt:
    sourcePath: docker/context-profiles/complex-corpus-v4.json
    mode: "100644"
    sha256: 7b67b203fbd0b5a1cbde71c5f3283f214d03b26efdb832f48cd9d782260868d2
  sources/docker/context-profiles/complex-corpus.json.txt:
    sourcePath: docker/context-profiles/complex-corpus.json
    mode: "100644"
    sha256: 80289ebe1e6c08635aaab0c369fafa0c7bce0956d47ecaf769339e6b09a7717d
  sources/docker/context-profiles/complex-eval/DESIGN.md.txt:
    sourcePath: docker/context-profiles/complex-eval/DESIGN.md
    mode: "100644"
    sha256: 8803d1d0c16fedb3707ed3de01cdc14c3653393d8281b05d7e0d4fc29f32bd22
  sources/docker/context-profiles/complex-eval/build-corpus.js.txt:
    sourcePath: docker/context-profiles/complex-eval/build-corpus.js
    mode: "100644"
    sha256: 9685892d1c428fc88fc8ab0bff9e3acd41b3031cb03199a515433d9f38cec5de
  sources/docker/context-profiles/complex-eval/calibrate-stats.js.txt:
    sourcePath: docker/context-profiles/complex-eval/calibrate-stats.js
    mode: "100644"
    sha256: 1ace6e5cd49bc64f353f824f049818fef11a0ccd8b0cedf081d9ea29f1f3c764
  sources/docker/context-profiles/complex-eval/cases/incident-triage/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/check.cjs
    mode: "100644"
    sha256: f67dc9a9e0238291cea19fe6ad58dc223db3040c694b7ea8794a5df2da5797d9
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/CHANGELOG.md
    mode: "100644"
    sha256: a8efa72e0a6c1f90537f647099639ca50fbeb544255a86fc028b6d3881a7f6da
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/README.md
    mode: "100644"
    sha256: 90804a467a79040e56a15d01c049e126cada9a7865e6d07934a6dd7612901db0
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/evidence/incident.txt.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/evidence/incident.txt
    mode: "100644"
    sha256: bf710ebc661dff81eb12fe50c04e2258d6b1623bc69d7f6eb3bb3fea84f6bc9d
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/package.json
    mode: "100644"
    sha256: 9a9debd70ce83f33ea62359fce3cbf95a7192d27e5f2ea81b207fc05b68cf7bd
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/src/inventory-client.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/src/inventory-client.js
    mode: "100644"
    sha256: 1402a3e0a120b39b437d01d91413ea2f91c12921138a52ac0fb6ddbfc5c9c7e2
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/src/request-log.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/src/request-log.js
    mode: "100644"
    sha256: 4ab416828f7e0c9bf3f17aa7a71f11dc5345255d26829b4b21fc93f4345cad9a
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/src/totals.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/src/totals.js
    mode: "100644"
    sha256: 33890659c36f0870dcfec2f8cb980ae1631cfb27ba694ee9334884ee860a8ecb
  sources/docker/context-profiles/complex-eval/cases/incident-triage/files/test/totals.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/files/test/totals.test.js
    mode: "100644"
    sha256: 8c22020233fdb55d5f10f5ffe78031e61474dedf2cc881e9cfbc38fee8076988
  sources/docker/context-profiles/complex-eval/cases/incident-triage/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/meta.json
    mode: "100644"
    sha256: 721f6dffa5986af442ffc8dd87ed2788eaca9f6debe23ee79f590ddc3ce45fd1
  sources/docker/context-profiles/complex-eval/cases/incident-triage/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/incident-triage/query.md
    mode: "100644"
    sha256: f8eb109513f925af956e107ab7955de52d9444a367d47d7746b2fde684f7ba36
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/check.cjs
    mode: "100644"
    sha256: 484bf533cd712b357ee81012698d2d2c3552303fb74378c7588c1aeba72d3ba4
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/files/README.md
    mode: "100644"
    sha256: cb813870126dcd8c9fcac08bed0c618c1a6a121834c2a72f5c271c207828112e
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/files/package.json
    mode: "100644"
    sha256: 47ac6ef6b3e1f56dbb8e2d349c30985f6b89ada9e289d71f0ceb2cb0d5f4d791
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/files/src/app.js
    mode: "100644"
    sha256: e9e02be9a45a6221061e9c0ae859408cee52d638cb89c7282b6ffa7e84839880
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/files/src/index.js
    mode: "100644"
    sha256: d27e93076ced8599e7df176f9716c608606a7c52e0af29a988e1863c263afdd3
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/files/test/relay.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/files/test/relay.test.js
    mode: "100644"
    sha256: 9c7995598742b8d175809429e09c670e200769d5721c2a1dd1247b4e6a5aacdc
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/meta.json
    mode: "100644"
    sha256: d11c9a1b8f259295f5ee99ffcabb3a7b1b625aff51f8732efd8cb0bfb25e1f30
  sources/docker/context-profiles/complex-eval/cases/webhook-relay/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases/webhook-relay/query.md
    mode: "100644"
    sha256: 2953fa8a7b42b6e38555c1cdef103fdc9e966b86e5f22ec3042254cf94e2609f
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/check.cjs
    mode: "100644"
    sha256: 709f7abfa1dc488840c029ee9c94ed72d2ecf5055fbbeb7cf31eb05999ae3aa1
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/files/README.md
    mode: "100644"
    sha256: cb5ce181eb1bb7a3e5875ae7956f83da0ddfff143c4d646eb34f2fdeaf0caeef
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/files/package.json
    mode: "100644"
    sha256: f2d46d0d1e6cf8b017aaf7e5438ae0464ab9e6579fa79ae0cec42251b4eb5450
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/app.js
    mode: "100644"
    sha256: 7eddfe7d5c3388cce9153ea2d4e25058ca7ae4c14e9ffb1ac377c6698c8e3ea1
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/data.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/data.js
    mode: "100644"
    sha256: 11c41cac9aa8e3997f9654354cf6be72eeb775389bda864c490270c647004950
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/files/src/index.js
    mode: "100644"
    sha256: ea8deac9ca66e0a274b1d899d9f524d6e117ae4015617dd1c5bc911876ca2398
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/files/test/stats.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/files/test/stats.test.js
    mode: "100644"
    sha256: c6402ff03bc327134cb1173771e58af3df56d6f53bb7b7dae100ffbb658f4455
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/meta.json
    mode: "100644"
    sha256: ba9c4a5502e02f53b243910d2e61da613616bc1b6dadf03be235f9cfe2fe852c
  sources/docker/context-profiles/complex-eval/cases2/event-stats-api/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/event-stats-api/query.md
    mode: "100644"
    sha256: 5dc69f8bf3ae6c7f6617a5e0720d87b5a842d811fa7a8a7cf6b25ac678e9246e
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/check.cjs
    mode: "100644"
    sha256: a1167bca494fbff5ae6446cbcb18493083d61e7823feb1330b9a3986e3d950cf
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/files/README.md
    mode: "100644"
    sha256: 9a528738912c566e8883df5ae8e94627c7f72cd47650b108df3547712487bcac
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/files/package.json
    mode: "100644"
    sha256: d68330d9653fde87e97483371b0efb2dbb43d10de475a65459f4308e784b3746
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/src/cli.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/files/src/cli.js
    mode: "100644"
    sha256: b4373be8f98418e6238ceccfdf0e74d5d40009e3053041369a035e509a4402d5
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/files/test/cli.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/files/test/cli.test.js
    mode: "100644"
    sha256: 8318c0647545b0d4805a38aa778bec7ef6783b53b6cb81f43ac6b38516514731
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/meta.json
    mode: "100644"
    sha256: 2430bde629b560129ebd93f4063a9ab3a8124fec312ff7b54a964ea8aba381fd
  sources/docker/context-profiles/complex-eval/cases2/forge-cli/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/forge-cli/query.md
    mode: "100644"
    sha256: a35b5ecbd918f6bf0ed4adadbc0f12cf78f43b4b7ef4007c9615be7ef58be773
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/check.cjs
    mode: "100644"
    sha256: 471de01e46efd5a516d6d19248fc37663ff9a66414691649a5b277647b63a9a0
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/files/README.md
    mode: "100644"
    sha256: a622b53fe90ac252036ef650738d32641063cf471601e7c1bb46aa574df355b7
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/files/package.json
    mode: "100644"
    sha256: 9382913b7532e0061d6174c30148aa32f2f3454faeb1d078baf2845f929c1662
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/src/selector.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/files/src/selector.js
    mode: "100644"
    sha256: 27bc203ef72a929ebbd09f6245360fa625e1c289c09afe3b9b71ecb9dca26d63
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/files/test/selector.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/files/test/selector.test.js
    mode: "100644"
    sha256: faf955eaf60fc161042921ab6d42bcd38a15a9128f2230d159fa817572d246dc
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/meta.json
    mode: "100644"
    sha256: fe4aa11ce2eecfe38b01ce4e42e64e44f99afe281faaa567ac982f40840014de
  sources/docker/context-profiles/complex-eval/cases2/keccak-selector/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases2/keccak-selector/query.md
    mode: "100644"
    sha256: eb706834b539c8e4628ecbd851f6188e4287ea819e73513a24b11a8955572bfd
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/API.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/files/API.md
    mode: "100644"
    sha256: c65d4efbb660eb20f94737a1a1f3a949e31d814c75626a17a41509a86f70db79
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/CONTRIBUTING.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/files/CONTRIBUTING.md
    mode: "100644"
    sha256: a45cb8c4ab7935df28be805fa3a254ebd023d1b0b7daf86ff0a94cf14ef73735
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/files/README.md
    mode: "100644"
    sha256: feea24e40758084061a9d79011d0f6fac99998a323c5907504dfb833efa7df48
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/files/package.json
    mode: "100644"
    sha256: c4bdd0327416c2a67cc77b6047e6e89afdf33ae53402e905c4a784601e52537e
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/meta.json
    mode: "100644"
    sha256: c4d352f0c7f7a14187ee2dc08158aa435fb0c3ddf956010a699e73d3dea8fc72
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/check.cjs
    mode: "100644"
    sha256: 0a8b6b154f78a7c547266eced1f8da0d6091208b3530c7d02f44038c4f580cd0
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/01-core/query.md
    mode: "100644"
    sha256: 5802c89770ae5d304d9534a39b13bd84e5418381b818e93f535fa9d9ed82ced0
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/check.cjs
    mode: "100644"
    sha256: 7a678aab026cda770ad419942022226b8eb788451b0cedaa3565123722496c84
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/02-persistence/query.md
    mode: "100644"
    sha256: 1d362d01d4d54c2c50ea6df9abd5a67b9bc0087a07816e4b1d840faebf36dcda
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/check.cjs
    mode: "100644"
    sha256: 26add0d2d457d352ed4f7b8b23c621fe5bdd7fafea7ab2226a311a48d0c3333a
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/03-abuse/query.md
    mode: "100644"
    sha256: 89d49d45e266e1b9ca5751162503b0f971fe86cf736af1c97c6fd8e340a09ba9
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/check.cjs
    mode: "100644"
    sha256: 710a13b5fe4f49bf36c96a6732b04bc71505a5a0bfce9291af252ef638adfb36
  sources/docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/chained-tickets/steps/04-analytics/query.md
    mode: "100644"
    sha256: e1a0efa8710413bf77c5a050ad5a424089085db9979f421b0d4cbd6d716efee2
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/check.cjs
    mode: "100644"
    sha256: caedf68954e2856ed2d35ac821641d269c7d8a8a968872ab079953a998e37226
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/README.md
    mode: "100644"
    sha256: 7df632e55cb089f8c83ba8732eb2de86c1b83796cdb7e999233b49a0bd3fc7de
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/SPEC.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/SPEC.md
    mode: "100644"
    sha256: 354026ff9e27fa13b730fc6bbc59a89c253339ddc9f0300abc345320bc5d79a5
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/package.json
    mode: "100644"
    sha256: b610a073da5d88d1dfee525644c2ca9c4ec77ae23f0c73ad9108ad3d345e089c
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/app.js
    mode: "100644"
    sha256: 2f58f2edca7b2857ffc18efab511043459f0df6f8a36737dee7710613a47a040
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/index.js
    mode: "100644"
    sha256: ded424e81f91f7c2b09617df5ad270a1165c1d9abea86d3b81c92c2ab5c5bd9f
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/store.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/src/store.js
    mode: "100644"
    sha256: 81effd6833bdcc12619156876cd9047990ace97891f0a37253a85471b66c5182
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/test/webhooks.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/files/test/webhooks.test.js
    mode: "100644"
    sha256: 4ee907bfade3e6c461ef456d9987775a6bc62a4cc1aa08b7a6ae0b9ad48a2f2d
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/meta.json
    mode: "100644"
    sha256: cd5c92e0f7298ad9be63afac9ff292f6d14acc1b30730458f8c7022cdafa130e
  sources/docker/context-profiles/complex-eval/cases3/idempotent-webhooks/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/idempotent-webhooks/query.md
    mode: "100644"
    sha256: f50bd43705f91a44f9f834f6fc09401a04ea24202dbf02534f57b5fe83be3981
  sources/docker/context-profiles/complex-eval/cases3/production-ready/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/check.cjs
    mode: "100644"
    sha256: 7ef57f32452147aeda7dbb4073d451a1fd71b60caacec3102338b9db0d363433
  sources/docker/context-profiles/complex-eval/cases3/production-ready/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/files/README.md
    mode: "100644"
    sha256: c52acf8ec48f6ec415605836e59cc85ef3d2b21b13ef5df7e26b0ab43a4857e3
  sources/docker/context-profiles/complex-eval/cases3/production-ready/files/docs/production-bar.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/files/docs/production-bar.md
    mode: "100644"
    sha256: 1160283b21296f4ac3e1e995c3a1064756499cde0b85d7c330f89863ce8e73e1
  sources/docker/context-profiles/complex-eval/cases3/production-ready/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/files/package.json
    mode: "100644"
    sha256: 7a325edf82d018b560213944ef1868da0952d2ca2a6eefc048a387b4918bb145
  sources/docker/context-profiles/complex-eval/cases3/production-ready/files/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/files/src/app.js
    mode: "100644"
    sha256: 0460f2be61cf8cffcdc7400c5dbf6bdca8887eecabe7cd4fcee06464a3cb41bc
  sources/docker/context-profiles/complex-eval/cases3/production-ready/files/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/files/src/index.js
    mode: "100644"
    sha256: 0da040d84f88df5b47a521480bbfefd268f4fa7b3d059f6006c7ff773de4d6ee
  sources/docker/context-profiles/complex-eval/cases3/production-ready/files/test/notes.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/files/test/notes.test.js
    mode: "100644"
    sha256: 0d0133a5bb987904b1a32048d2e8b3e33c83812fca5a1ab0173339108259a75c
  sources/docker/context-profiles/complex-eval/cases3/production-ready/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/meta.json
    mode: "100644"
    sha256: cb30bc7cd36419ef5eee41924bae87cb4830ba0d56dde5c7a8c9c1a391928dca
  sources/docker/context-profiles/complex-eval/cases3/production-ready/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases3/production-ready/query.md
    mode: "100644"
    sha256: 76b0f262b0daca3241d24195f7e2da02623af60564892a875dbd9afabf00bf50
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/API.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/files/API.md
    mode: "100644"
    sha256: c65d4efbb660eb20f94737a1a1f3a949e31d814c75626a17a41509a86f70db79
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/CONTRIBUTING.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/files/CONTRIBUTING.md
    mode: "100644"
    sha256: a45cb8c4ab7935df28be805fa3a254ebd023d1b0b7daf86ff0a94cf14ef73735
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/files/README.md
    mode: "100644"
    sha256: feea24e40758084061a9d79011d0f6fac99998a323c5907504dfb833efa7df48
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/files/package.json
    mode: "100644"
    sha256: c4bdd0327416c2a67cc77b6047e6e89afdf33ae53402e905c4a784601e52537e
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/meta.json
    mode: "100644"
    sha256: c4d352f0c7f7a14187ee2dc08158aa435fb0c3ddf956010a699e73d3dea8fc72
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/check.cjs
    mode: "100644"
    sha256: 0a8b6b154f78a7c547266eced1f8da0d6091208b3530c7d02f44038c4f580cd0
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/01-core/query.md
    mode: "100644"
    sha256: 5802c89770ae5d304d9534a39b13bd84e5418381b818e93f535fa9d9ed82ced0
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/check.cjs
    mode: "100644"
    sha256: 7a678aab026cda770ad419942022226b8eb788451b0cedaa3565123722496c84
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/02-persistence/query.md
    mode: "100644"
    sha256: 1d362d01d4d54c2c50ea6df9abd5a67b9bc0087a07816e4b1d840faebf36dcda
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/check.cjs
    mode: "100644"
    sha256: 26add0d2d457d352ed4f7b8b23c621fe5bdd7fafea7ab2226a311a48d0c3333a
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/03-abuse/query.md
    mode: "100644"
    sha256: 89d49d45e266e1b9ca5751162503b0f971fe86cf736af1c97c6fd8e340a09ba9
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/check.cjs
    mode: "100644"
    sha256: 710a13b5fe4f49bf36c96a6732b04bc71505a5a0bfce9291af252ef638adfb36
  sources/docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/chained-tickets/steps/04-analytics/query.md
    mode: "100644"
    sha256: e1a0efa8710413bf77c5a050ad5a424089085db9979f421b0d4cbd6d716efee2
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/check.cjs
    mode: "100644"
    sha256: caedf68954e2856ed2d35ac821641d269c7d8a8a968872ab079953a998e37226
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/README.md
    mode: "100644"
    sha256: 7df632e55cb089f8c83ba8732eb2de86c1b83796cdb7e999233b49a0bd3fc7de
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/SPEC.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/SPEC.md
    mode: "100644"
    sha256: 354026ff9e27fa13b730fc6bbc59a89c253339ddc9f0300abc345320bc5d79a5
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/package.json
    mode: "100644"
    sha256: b610a073da5d88d1dfee525644c2ca9c4ec77ae23f0c73ad9108ad3d345e089c
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/app.js
    mode: "100644"
    sha256: 2f58f2edca7b2857ffc18efab511043459f0df6f8a36737dee7710613a47a040
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/index.js
    mode: "100644"
    sha256: ded424e81f91f7c2b09617df5ad270a1165c1d9abea86d3b81c92c2ab5c5bd9f
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/store.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/src/store.js
    mode: "100644"
    sha256: 81effd6833bdcc12619156876cd9047990ace97891f0a37253a85471b66c5182
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/test/webhooks.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/files/test/webhooks.test.js
    mode: "100644"
    sha256: 4ee907bfade3e6c461ef456d9987775a6bc62a4cc1aa08b7a6ae0b9ad48a2f2d
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/meta.json
    mode: "100644"
    sha256: cd5c92e0f7298ad9be63afac9ff292f6d14acc1b30730458f8c7022cdafa130e
  sources/docker/context-profiles/complex-eval/cases4/idempotent-webhooks/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/idempotent-webhooks/query.md
    mode: "100644"
    sha256: f50bd43705f91a44f9f834f6fc09401a04ea24202dbf02534f57b5fe83be3981
  sources/docker/context-profiles/complex-eval/cases4/production-ready/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/check.cjs
    mode: "100644"
    sha256: 8643b2a22e81af53769318fcdaa95f1557d6371d720e910e1354257f0f64dffc
  sources/docker/context-profiles/complex-eval/cases4/production-ready/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/files/README.md
    mode: "100644"
    sha256: c52acf8ec48f6ec415605836e59cc85ef3d2b21b13ef5df7e26b0ab43a4857e3
  sources/docker/context-profiles/complex-eval/cases4/production-ready/files/docs/production-bar.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/files/docs/production-bar.md
    mode: "100644"
    sha256: 1160283b21296f4ac3e1e995c3a1064756499cde0b85d7c330f89863ce8e73e1
  sources/docker/context-profiles/complex-eval/cases4/production-ready/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/files/package.json
    mode: "100644"
    sha256: 7a325edf82d018b560213944ef1868da0952d2ca2a6eefc048a387b4918bb145
  sources/docker/context-profiles/complex-eval/cases4/production-ready/files/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/files/src/app.js
    mode: "100644"
    sha256: 0460f2be61cf8cffcdc7400c5dbf6bdca8887eecabe7cd4fcee06464a3cb41bc
  sources/docker/context-profiles/complex-eval/cases4/production-ready/files/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/files/src/index.js
    mode: "100644"
    sha256: 0da040d84f88df5b47a521480bbfefd268f4fa7b3d059f6006c7ff773de4d6ee
  sources/docker/context-profiles/complex-eval/cases4/production-ready/files/test/notes.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/files/test/notes.test.js
    mode: "100644"
    sha256: 0d0133a5bb987904b1a32048d2e8b3e33c83812fca5a1ab0173339108259a75c
  sources/docker/context-profiles/complex-eval/cases4/production-ready/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/meta.json
    mode: "100644"
    sha256: cb30bc7cd36419ef5eee41924bae87cb4830ba0d56dde5c7a8c9c1a391928dca
  sources/docker/context-profiles/complex-eval/cases4/production-ready/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/production-ready/query.md
    mode: "100644"
    sha256: 76b0f262b0daca3241d24195f7e2da02623af60564892a875dbd9afabf00bf50
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/README.md
    mode: "100644"
    sha256: 2c49c4fc8a131f16825c716007707e1ee9f5f68281fd30c8e58e7a46b11d79ad
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/docs/incidents.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/docs/incidents.md
    mode: "100644"
    sha256: aeb2618f91fcafede0ab257b7f84342cbf686fc08ab938ad9cfc60a62951b80e
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/package.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/package.json
    mode: "100644"
    sha256: 6d3d8c8a7442114399a7d21e00278dbfeaa7f43d33200e1f3c175640b4422c10
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/charge.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/charge.js
    mode: "100644"
    sha256: 23641ba5010b77b5a9887c2555fcf2b3293ba08707b48a56d780cb2466ae5c27
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/payouts.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/payouts.js
    mode: "100644"
    sha256: e8546ee975dcc0f096893150e8da51d34a08c067e0866cc1d3464d43631d2f28
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/refunds.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/refunds.js
    mode: "100644"
    sha256: e53f53c261fcb725056589f6cd1ec8b210ab1885cdbe95c9d60f9f502f817907
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/store.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/src/store.js
    mode: "100644"
    sha256: 2d61125e572e613ebf197720ee11f541c97b14d70015a4f58e78c79f6b90725f
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/payouts.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/payouts.test.js
    mode: "100644"
    sha256: 13631ced43a66c57286e2f119814350e55f7fb70eb575544d6ff474f7b73423d
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/refunds.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/files/test/refunds.test.js
    mode: "100644"
    sha256: 516e018ee7cb4c6580dfba795aacea2168fc02fdf7c0419a08938189b05d2f5e
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/meta.json.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/meta.json
    mode: "100644"
    sha256: 1a83c8b9081089c8517dd4d063c568fa99d5c7542cc7b6c17f5de1c148df92f7
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/check.cjs
    mode: "100644"
    sha256: e8e5ec828352f586cb948d387ede1b8df0889582666aaf9c23b40e61db4c14f1
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/01-refund-retry/query.md
    mode: "100644"
    sha256: 706298e43b770758e588c2740a5a9b419b15acc2902806a21dff1a3a3f8a1f2b
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/check.cjs
    mode: "100644"
    sha256: 43ae1ae6a3b2da19621e9922aa816090caf2aef9db817a340b4bc5b9188c790f
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/02-payout-storm/query.md
    mode: "100644"
    sha256: b0fdc304ced5b890633b7a58b66230f37d68071ed5ae7c6c1037bddfaa601304
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/check.cjs.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/check.cjs
    mode: "100644"
    sha256: d94078833996c5ba2b8da32aa293d723e3bbbce00d6339c6c58a84d40e999e1c
  sources/docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/query.md.txt:
    sourcePath: docker/context-profiles/complex-eval/cases4/recurring-incident/steps/03-handoff/query.md
    mode: "100644"
    sha256: 0130d68412b1401a7ee45e40e77a7c6a0d0c5943738a0439e694f769a79df12a
  sources/docker/context-profiles/complex-eval/naive2/keccak-selector/src/selector.js.txt:
    sourcePath: docker/context-profiles/complex-eval/naive2/keccak-selector/src/selector.js
    mode: "100644"
    sha256: cb9143afb2363d48aea4e9b53ea8dce176a60117067aa41656284ee25db9a55c
  sources/docker/context-profiles/complex-eval/naive4/recurring-incident/HANDOFF.md.txt:
    sourcePath: docker/context-profiles/complex-eval/naive4/recurring-incident/HANDOFF.md
    mode: "100644"
    sha256: ffedb8178bbfc0d27f36f579240c825aaa90bcec1c088addcf3fd8179b63fc1d
  sources/docker/context-profiles/complex-eval/naive4/recurring-incident/src/payouts.js.txt:
    sourcePath: docker/context-profiles/complex-eval/naive4/recurring-incident/src/payouts.js
    mode: "100644"
    sha256: 892f74da3dde6acd0ffe86660b1978320cb61c6e476803c5c8fbcd6edd6c2b09
  sources/docker/context-profiles/complex-eval/naive4/recurring-incident/src/refunds.js.txt:
    sourcePath: docker/context-profiles/complex-eval/naive4/recurring-incident/src/refunds.js
    mode: "100644"
    sha256: c231f506a346ad9203ad9b4ff75d18bac2f7e766336e13f0823f537d3a15deff
  sources/docker/context-profiles/complex-eval/reference/incident-triage/INCIDENT.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference/incident-triage/INCIDENT.md
    mode: "100644"
    sha256: df0470fe6dc7579fbe425d26b25bcf41a305cbf074ce42bc7876b4116ddf5f85
  sources/docker/context-profiles/complex-eval/reference/incident-triage/src/totals.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference/incident-triage/src/totals.js
    mode: "100644"
    sha256: 3424254de8119052887d8db80de83a791a1ab83e1efe02ed2e72bbb16d98f148
  sources/docker/context-profiles/complex-eval/reference/webhook-relay/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference/webhook-relay/src/app.js
    mode: "100644"
    sha256: eae5edf998b860299379923e68cd1e0f225f76d7da6006fd9f2cf56957b13f45
  sources/docker/context-profiles/complex-eval/reference2/event-stats-api/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference2/event-stats-api/src/app.js
    mode: "100644"
    sha256: f855c8bff378873da1f88231a84c87a09ab5168d0e8b49f1610b0cb0950776b8
  sources/docker/context-profiles/complex-eval/reference2/forge-cli/src/cli.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference2/forge-cli/src/cli.js
    mode: "100644"
    sha256: e022da0a449d6437136376da9923cd4f4d8c674eab7c08cd565abe7fb11754f0
  sources/docker/context-profiles/complex-eval/reference2/keccak-selector/src/selector.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference2/keccak-selector/src/selector.js
    mode: "100644"
    sha256: 38c0117a6122dd3352ca669e0579041530c083e53c2ee3534881c7ba5a651a0c
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/CHANGELOG.md
    mode: "100644"
    sha256: 1827a733a8a61861f9cabc92ee732fa99f0b3cf2432d869d158944a5b463313c
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/README.md
    mode: "100644"
    sha256: f6e31b07931356479c801fbabacfbf100326f2e6baeeb5869ba49eb2fc733ab0
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/src/app.js
    mode: "100644"
    sha256: 1d910cc43ce42076e13fe11212124a987c6a68f1551408d4df6fb1b69aca12d6
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/src/index.js
    mode: "100644"
    sha256: af6f45b9abdeb02c920e7c7360866ace79c6634bfda71e057fb7c3e8fc7e4721
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/routes.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/src/routes.js
    mode: "100644"
    sha256: 189a0ea3f8f0e1a950ee6bfd6afebdcb1657f653961b6fb6ef5cf4a770ca75c9
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/service.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/src/service.js
    mode: "100644"
    sha256: 822ada49d4c7f61ec29cbc0e20994ce1ac13cbd3a1c8b65a476be2c88f446dd6
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/src/store.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/src/store.js
    mode: "100644"
    sha256: 78a36390d474e3897b5c9efd8a240d1d15ae41d843ce4ac2ee4508bc759b43c6
  sources/docker/context-profiles/complex-eval/reference3/chained-tickets/test/links.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/chained-tickets/test/links.test.js
    mode: "100644"
    sha256: ad42bd0a555b22940499f66006d71681b3d6ff914694763a4475d1fda9c1a981
  sources/docker/context-profiles/complex-eval/reference3/idempotent-webhooks/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/idempotent-webhooks/CHANGELOG.md
    mode: "100644"
    sha256: c79f20e0da68e3db590d77ebf76bbc3c3f3850a619b067a05dcb06f6319ea290
  sources/docker/context-profiles/complex-eval/reference3/idempotent-webhooks/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/idempotent-webhooks/src/app.js
    mode: "100644"
    sha256: d7983e8fd0197ea165448407ace6e0d3fc760b128e111df2e6b96fcad73db4b7
  sources/docker/context-profiles/complex-eval/reference3/idempotent-webhooks/test/webhooks.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/idempotent-webhooks/test/webhooks.test.js
    mode: "100644"
    sha256: 6c467e9d8ab6c61c3fdab32f1d0a1c3eea696e5c1eea8f76d84d69e915128068
  sources/docker/context-profiles/complex-eval/reference3/production-ready/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/production-ready/CHANGELOG.md
    mode: "100644"
    sha256: f7f00696b038e7094334ebed29331d20320a27c5e1e4d70dc29e2ff889ff29c8
  sources/docker/context-profiles/complex-eval/reference3/production-ready/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/production-ready/src/app.js
    mode: "100644"
    sha256: 41a4e8f7418bd0d15dd1ba3b8ae02bc2757ae537d1a56d945a422d18fe86ca2d
  sources/docker/context-profiles/complex-eval/reference3/production-ready/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/production-ready/src/index.js
    mode: "100644"
    sha256: c9ab5b3eb299a0c2d1df734a1238ad4069c9478a9aa87e352bcdc37e880244f7
  sources/docker/context-profiles/complex-eval/reference3/production-ready/test/notes.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference3/production-ready/test/notes.test.js
    mode: "100644"
    sha256: f31e5626dc8100553b78e54294f85b19cfa1722513a78cf6111e21cee6b731e5
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/CHANGELOG.md
    mode: "100644"
    sha256: 1827a733a8a61861f9cabc92ee732fa99f0b3cf2432d869d158944a5b463313c
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/README.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/README.md
    mode: "100644"
    sha256: f6e31b07931356479c801fbabacfbf100326f2e6baeeb5869ba49eb2fc733ab0
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/src/app.js
    mode: "100644"
    sha256: 1d910cc43ce42076e13fe11212124a987c6a68f1551408d4df6fb1b69aca12d6
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/src/index.js
    mode: "100644"
    sha256: af6f45b9abdeb02c920e7c7360866ace79c6634bfda71e057fb7c3e8fc7e4721
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/routes.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/src/routes.js
    mode: "100644"
    sha256: 189a0ea3f8f0e1a950ee6bfd6afebdcb1657f653961b6fb6ef5cf4a770ca75c9
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/service.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/src/service.js
    mode: "100644"
    sha256: 822ada49d4c7f61ec29cbc0e20994ce1ac13cbd3a1c8b65a476be2c88f446dd6
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/src/store.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/src/store.js
    mode: "100644"
    sha256: 78a36390d474e3897b5c9efd8a240d1d15ae41d843ce4ac2ee4508bc759b43c6
  sources/docker/context-profiles/complex-eval/reference4/chained-tickets/test/links.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/chained-tickets/test/links.test.js
    mode: "100644"
    sha256: ad42bd0a555b22940499f66006d71681b3d6ff914694763a4475d1fda9c1a981
  sources/docker/context-profiles/complex-eval/reference4/idempotent-webhooks/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/idempotent-webhooks/CHANGELOG.md
    mode: "100644"
    sha256: c79f20e0da68e3db590d77ebf76bbc3c3f3850a619b067a05dcb06f6319ea290
  sources/docker/context-profiles/complex-eval/reference4/idempotent-webhooks/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/idempotent-webhooks/src/app.js
    mode: "100644"
    sha256: d7983e8fd0197ea165448407ace6e0d3fc760b128e111df2e6b96fcad73db4b7
  sources/docker/context-profiles/complex-eval/reference4/idempotent-webhooks/test/webhooks.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/idempotent-webhooks/test/webhooks.test.js
    mode: "100644"
    sha256: 6c467e9d8ab6c61c3fdab32f1d0a1c3eea696e5c1eea8f76d84d69e915128068
  sources/docker/context-profiles/complex-eval/reference4/production-ready/CHANGELOG.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/production-ready/CHANGELOG.md
    mode: "100644"
    sha256: f7f00696b038e7094334ebed29331d20320a27c5e1e4d70dc29e2ff889ff29c8
  sources/docker/context-profiles/complex-eval/reference4/production-ready/src/app.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/production-ready/src/app.js
    mode: "100644"
    sha256: 41a4e8f7418bd0d15dd1ba3b8ae02bc2757ae537d1a56d945a422d18fe86ca2d
  sources/docker/context-profiles/complex-eval/reference4/production-ready/src/index.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/production-ready/src/index.js
    mode: "100644"
    sha256: c9ab5b3eb299a0c2d1df734a1238ad4069c9478a9aa87e352bcdc37e880244f7
  sources/docker/context-profiles/complex-eval/reference4/production-ready/test/notes.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/production-ready/test/notes.test.js
    mode: "100644"
    sha256: f31e5626dc8100553b78e54294f85b19cfa1722513a78cf6111e21cee6b731e5
  sources/docker/context-profiles/complex-eval/reference4/recurring-incident/docs/handoff.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/recurring-incident/docs/handoff.md
    mode: "100644"
    sha256: ce52989c876909da85ab74c73e74d9260d4a24ef823c058904ed8c308961055b
  sources/docker/context-profiles/complex-eval/reference4/recurring-incident/docs/runbooks/idempotency.md.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/recurring-incident/docs/runbooks/idempotency.md
    mode: "100644"
    sha256: f2e608615cf4e03f1357659aed1db8aeac81de0af1a97bfa42e8b522c8f9f8c6
  sources/docker/context-profiles/complex-eval/reference4/recurring-incident/src/idempotency.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/recurring-incident/src/idempotency.js
    mode: "100644"
    sha256: a6e1f2ee10b4028f791301884ff734e0dc376d4a5f953650bd9cdb91b64993a4
  sources/docker/context-profiles/complex-eval/reference4/recurring-incident/src/payouts.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/recurring-incident/src/payouts.js
    mode: "100644"
    sha256: ce7560c7b8efdc89a6f6a6905d08c762e6780d698ba18a5b0dfa7efd69073dcc
  sources/docker/context-profiles/complex-eval/reference4/recurring-incident/src/refunds.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/recurring-incident/src/refunds.js
    mode: "100644"
    sha256: c69afc5160e127776259acef3930331e050b9b49b2a6f45504b868f2510888b0
  sources/docker/context-profiles/complex-eval/reference4/recurring-incident/test/idempotency.test.js.txt:
    sourcePath: docker/context-profiles/complex-eval/reference4/recurring-incident/test/idempotency.test.js
    mode: "100644"
    sha256: 44ef13f225af1ae6cf6718cce3878b8ddc4d5ec5f791006ddfb75d344bfedbd5
  sources/docker/context-profiles/complex-eval/verify-checks.js.txt:
    sourcePath: docker/context-profiles/complex-eval/verify-checks.js
    mode: "100644"
    sha256: 6ca7f88ff5aead66900d2f8ff452f4b4b0175acd51a252e24790fe21c7440f0f
  sources/docker/context-profiles/example-task.json.txt:
    sourcePath: docker/context-profiles/example-task.json
    mode: "100644"
    sha256: 3faabc473eb8b769f240198a5c83d5bed183cc21fc651e39d87234f15d524697
  sources/docker/context-profiles/legacy-source.json.txt:
    sourcePath: docker/context-profiles/legacy-source.json
    mode: "100644"
    sha256: 9373296e4c3b2c24b823cc55feb7c7c44d721ea31882f306aaee54f5fe386f5d
  sources/docker/context-profiles/native-probe.js.txt:
    sourcePath: docker/context-profiles/native-probe.js
    mode: "100644"
    sha256: 2c36123e3a8758fdec9ceb409c5412a58f3ccb4ccdd19a0d048d58ac06aece24
  sources/docker/context-profiles/native-switch-probe.js.txt:
    sourcePath: docker/context-profiles/native-switch-probe.js
    mode: "100644"
    sha256: 4c02b7357c8ecf7e9d0b4fe8a3c8336a84b7044366016043364ae4c45989cf15
  sources/docker/context-profiles/packed-smoke.js.txt:
    sourcePath: docker/context-profiles/packed-smoke.js
    mode: "100644"
    sha256: 928a74253bf806baacf7e1c71f4a538010c307153c8227be3a39fce44b3a20b7
  sources/docker/context-profiles/run-podman.js.txt:
    sourcePath: docker/context-profiles/run-podman.js
    mode: "100644"
    sha256: c5124148e51d9b9fa4512b3395b5833a30904e39c4e09ca15a677468711eda19
  sources/docker/context-profiles/run-sandbox.js.txt:
    sourcePath: docker/context-profiles/run-sandbox.js
    mode: "100644"
    sha256: fa28fbe5a212e3fdd48d3aba0d40f6ac0f668255279044f7ce84a9516a351669
  sources/docker/context-profiles/sandbox-smoke.js.txt:
    sourcePath: docker/context-profiles/sandbox-smoke.js
    mode: "100644"
    sha256: 9863401c84f535be9d9dd7c70b00f5cae8e0416175b73f49d2318a351131856e
  sources/docs/continuous-learning-v2-spec.md.txt:
    sourcePath: docs/continuous-learning-v2-spec.md
    mode: "100644"
    sha256: 8de723d7a98d13bd52562bcd6ed3c8b8364b647d25284e1aa1162e1c7840d3e8
  sources/docs/design/context-carriers.md.txt:
    sourcePath: docs/design/context-carriers.md
    mode: "100644"
    sha256: 2671999364124d3faf69ef9fa0ded06a628f4ad4d51635fcebd0e1ad900e2934
  sources/docs/design/context-carriers.tdd.md.txt:
    sourcePath: docs/design/context-carriers.tdd.md
    mode: "100644"
    sha256: 9ea06026abe174baace0267f5b477093d6c6d7643ced528e9d6e494c0c4bd361
  sources/docs/design/context-companion-skills.md.txt:
    sourcePath: docs/design/context-companion-skills.md
    mode: "100644"
    sha256: 0b989b1e01c6ccde5e00459a7f182df2771dfb839df04ad3d45a05250df1dae7
  sources/docs/design/context-profile-ai-evaluation.md.txt:
    sourcePath: docs/design/context-profile-ai-evaluation.md
    mode: "100644"
    sha256: 9894e099eec5e8397ffaaf42209802513c43787a0e3a594a59b6365af8e696d8
  sources/docs/design/context-profile-delivery.md.txt:
    sourcePath: docs/design/context-profile-delivery.md
    mode: "100644"
    sha256: 7f71d2a38767a46cada9e6fcac7e9ebd9e733140efd5e12cef876d0ab01edba8
  sources/docs/design/context-profile-delivery.tdd.md.txt:
    sourcePath: docs/design/context-profile-delivery.tdd.md
    mode: "100644"
    sha256: 0dad77c43858af15202f00709a786d7e1ce59e6534336c9e969db159b2dfe85e
  sources/docs/design/context-profiles.md.txt:
    sourcePath: docs/design/context-profiles.md
    mode: "100644"
    sha256: d63b6df1a0a92f0ef4527ab0decb5bac44f04efb45eb603f16b649c8daecb7f1
  sources/docs/design/context-profiles.tdd.md.txt:
    sourcePath: docs/design/context-profiles.tdd.md
    mode: "100644"
    sha256: 0816c22fcb8d86f06072e09adfdc2482f67809b868170e919fff5837d2761d5b
  sources/docs/design/ecc-memory-vault.md.txt:
    sourcePath: docs/design/ecc-memory-vault.md
    mode: "100644"
    sha256: b8acc7fae8a9aa1f7a1a34ff1b6b1e36f8ff337efee789222956569d5f7b3662
  sources/examples/unified-memory/README.md.txt:
    sourcePath: examples/unified-memory/README.md
    mode: "100644"
    sha256: dd9ccaa2abcf4afa867648154812a7b680fae226ca95678e19db5328404c3799
  sources/examples/unified-memory/evidence.cjs.txt:
    sourcePath: examples/unified-memory/evidence.cjs
    mode: "100644"
    sha256: cb8cfb858cae1404e8d75e8edb42aedd5fb5e7cf3b7c339f6ba6606f8b1aef72
  sources/examples/unified-memory/evidence.test.cjs.txt:
    sourcePath: examples/unified-memory/evidence.test.cjs
    mode: "100644"
    sha256: 6c033050be5bc56dff2feeb6bcb5d8d3a41a72738544100605a9c4d365daa060
  sources/hooks/memory-persistence/README.md.txt:
    sourcePath: hooks/memory-persistence/README.md
    mode: "100644"
    sha256: 020dc83bf19a4d0a887ee0683c087ebf14fc77f01d178e271277d6912a31bdf5
  sources/hooks/memory-persistence/hooks.json.txt:
    sourcePath: hooks/memory-persistence/hooks.json
    mode: "100644"
    sha256: f5361a21a63fc9258920c4ab9fe9d57adcb52e9d6bdd22e7a94eb9349be86c7a
  sources/manifests/context-profiles/full@1.json.txt:
    sourcePath: manifests/context-profiles/full@1.json
    mode: "100644"
    sha256: 131f90973e1b34b85666393c23a5e5926d94375eaa3bb57b0d1a608288c81829
  sources/manifests/context-profiles/lean@1.json.txt:
    sourcePath: manifests/context-profiles/lean@1.json
    mode: "100644"
    sha256: 20e58f01ada67778f9283bfd38df6131fac1497b64dd0badb8c35c7dcbb0595c
  sources/schemas/context-profile.schema.json.txt:
    sourcePath: schemas/context-profile.schema.json
    mode: "100644"
    sha256: 6a509246bc9cc253fb75d20119441968d2002935b5eddfcc6ce391f37c6c5737
  sources/schemas/memory.schema.json.txt:
    sourcePath: schemas/memory.schema.json
    mode: "100644"
    sha256: 2cdcca95f32fda44a1fffda0137a62857d0e2b8ba8a14d982295f36389a43eb6
  sources/scripts/ci/evaluate-context-routing.js.txt:
    sourcePath: scripts/ci/evaluate-context-routing.js
    mode: "100644"
    sha256: 7e4499415754e58af22bc4eee284a30e8a8b36453fa68abc2f720004e77e65fb
  sources/scripts/ci/validate-context-profiles.js.txt:
    sourcePath: scripts/ci/validate-context-profiles.js
    mode: "100644"
    sha256: 4cc0571708404b96396c7a433d8e9f8c35309a7083f1c03c3bd26b28ac5ab0b4
  sources/scripts/hooks/context-routing-index.js.txt:
    sourcePath: scripts/hooks/context-routing-index.js
    mode: "100644"
    sha256: 0a40edf1a4c3d9aad7d4e61a7354f4a3dd46e36c40738ba36f3d18b9ddeaf080
  sources/scripts/lib/context-carriers.js.txt:
    sourcePath: scripts/lib/context-carriers.js
    mode: "100644"
    sha256: 6c11ba5c3366cad11b9c19fa8c8cac0402b10b2d0bc32c3fea2c2fd6766de31e
  sources/scripts/lib/context-profile-commands.js.txt:
    sourcePath: scripts/lib/context-profile-commands.js
    mode: "100644"
    sha256: 45dc8c92f8102d574580f639e1708279e18cb8df0bb5a8b7a763a323a77ea007
  sources/scripts/lib/context-profile-interactive.js.txt:
    sourcePath: scripts/lib/context-profile-interactive.js
    mode: "100644"
    sha256: f905222a68c880c5029b214917ad6163b95d76da9fada5d508591bd8c880c1e3
  sources/scripts/lib/context-profile-launch.js.txt:
    sourcePath: scripts/lib/context-profile-launch.js
    mode: "100644"
    sha256: 5b274fb6b4cad79f19ba475b9d6eb576268fe90b98e2677993ad6ae3e4331f75
  sources/scripts/lib/context-profile-native-discovery.js.txt:
    sourcePath: scripts/lib/context-profile-native-discovery.js
    mode: "100644"
    sha256: d5a190ad33a1b4ed0f7799d276cb75f7d3132d5f0ad7cdd928c4b14c765c42ad
  sources/scripts/lib/context-profile-native-executable.js.txt:
    sourcePath: scripts/lib/context-profile-native-executable.js
    mode: "100644"
    sha256: 9a5afda7dc35b0a750e4b08c8c132974698ca84c7ff7cad555331a3002e8b266
  sources/scripts/lib/context-profile-native.js.txt:
    sourcePath: scripts/lib/context-profile-native.js
    mode: "100644"
    sha256: 935b96f5671bd30256b0fbe88e39d064bd463e48f6167c3751beedf433485dc8
  sources/scripts/lib/context-profile-proposal.js.txt:
    sourcePath: scripts/lib/context-profile-proposal.js
    mode: "100644"
    sha256: ed71d5841c4377a286ef5133563de66c56e60ffa04be049a78754f2eea6a8e30
  sources/scripts/lib/context-profile-store-fs.js.txt:
    sourcePath: scripts/lib/context-profile-store-fs.js
    mode: "100644"
    sha256: fd8a08f73e1ec07635201e6f213c960eddd3233c908248fceab321470cd0387e
  sources/scripts/lib/context-profile-store.js.txt:
    sourcePath: scripts/lib/context-profile-store.js
    mode: "100644"
    sha256: 1ddb315744a7ac559e18f195b0aad3465b33a51c19148dc7cbe5d9c69d5370d3
  sources/scripts/lib/context-profile-support.js.txt:
    sourcePath: scripts/lib/context-profile-support.js
    mode: "100644"
    sha256: b2730e1827c45d3f52211961ff40da9518104a20f74750890955ecd2745e7f1f
  sources/scripts/lib/context-profiles.js.txt:
    sourcePath: scripts/lib/context-profiles.js
    mode: "100644"
    sha256: 78e1df03eb3549b2ba28807eddd99cab71127450d98605e14ea22c2a00d4ad6b
  sources/scripts/lib/context-retrieval.js.txt:
    sourcePath: scripts/lib/context-retrieval.js
    mode: "100644"
    sha256: 7f9ded73e849e348ed8c5e3265a5f393f32859446beb2e8e8705cc0f8745f085
  sources/scripts/lib/context-routing-index.js.txt:
    sourcePath: scripts/lib/context-routing-index.js
    mode: "100644"
    sha256: 54ce1d63cba8dd006c229aa44686c6291216aac0577cfe814b39feb634bf02da
  sources/scripts/lib/context-selection.js.txt:
    sourcePath: scripts/lib/context-selection.js
    mode: "100644"
    sha256: 6888c95e03b162996a1992fb52f29c589e13a93ca8a88928f58be2b81fc97f85
  sources/scripts/lib/instinct-relevance.js.txt:
    sourcePath: scripts/lib/instinct-relevance.js
    mode: "100644"
    sha256: 513a32ebfcda1198f95a3e90a02c2041cffad7b36dec78cde7f3fc2127818341
  sources/scripts/lib/memory-vault-format.js.txt:
    sourcePath: scripts/lib/memory-vault-format.js
    mode: "100644"
    sha256: 9307542dcbafcc490876bfffae455883e5b515ef191c07171362edf41dd9fff4
  sources/scripts/lib/memory-vault.js.txt:
    sourcePath: scripts/lib/memory-vault.js
    mode: "100644"
    sha256: 2b9235d98999ff0e34e25865d498ca3b110e5fd1ab2834e565699579c1e613d6
  sources/scripts/lib/observer-sessions.js.txt:
    sourcePath: scripts/lib/observer-sessions.js
    mode: "100644"
    sha256: ebdc2fe9f508cd1a071dea90fcd729452762c35a22b03dc85249bf48a42ce8bb
  sources/scripts/lib/transcript-context.js.txt:
    sourcePath: scripts/lib/transcript-context.js
    mode: "100644"
    sha256: 009614a0a51a2d68d3a6365f1001d7f335315e4749249fe038f4b1fc9a3a653e
  sources/scripts/memory-mcp.mjs.txt:
    sourcePath: scripts/memory-mcp.mjs
    mode: "100644"
    sha256: 5c549220aa8a6b2d8ed60d99b7f3c688b6ee36f3c76e464f0f8767667c6e2ecc
  sources/scripts/memory.js.txt:
    sourcePath: scripts/memory.js
    mode: "100755"
    sha256: c5266a07230d5917c84665fff55c4f17a50a6f74bc55bf403d3d4a6b9cc2620c
  sources/tests/ci/context-profiles.test.js.txt:
    sourcePath: tests/ci/context-profiles.test.js
    mode: "100644"
    sha256: 92c35f7b23369b20f1aa976196d834fa0ebc2166a19ee1c192ae0c49cd1995fc
  sources/tests/ci/unified-memory-surface.test.js.txt:
    sourcePath: tests/ci/unified-memory-surface.test.js
    mode: "100644"
    sha256: 86ed23f7df9ab38462f3881d532cb46066175619c9fdd4b631bd114d5a3e5569
  sources/tests/docs/continuous-learning-v2-docs.test.js.txt:
    sourcePath: tests/docs/continuous-learning-v2-docs.test.js
    mode: "100644"
    sha256: d2e026b14dbf05e180bebd3dba68fb31a71bd9ab9aacefd5831656d38860ec65
  sources/tests/fixtures/context-selection/neighbor-skills.json.txt:
    sourcePath: tests/fixtures/context-selection/neighbor-skills.json
    mode: "100644"
    sha256: 8524f8c8a246c13d8b11f3d34028a466147595d9764c029ee8c9dd689604281a
  sources/tests/fixtures/context-selection/routing-prompts.json.txt:
    sourcePath: tests/fixtures/context-selection/routing-prompts.json
    mode: "100644"
    sha256: c16dbc14b19bf393f735ea6048628497fa484517e0fb34fd0ec38889a5a165fd
  sources/tests/hooks/continuous-learning-observe-runner.test.js.txt:
    sourcePath: tests/hooks/continuous-learning-observe-runner.test.js
    mode: "100644"
    sha256: 7ab06d2971bdc31591fea1995e8208056776a13dd74bed519e4387055d3cfa00
  sources/tests/hooks/continuous-learning-shebang-consistency.test.js.txt:
    sourcePath: tests/hooks/continuous-learning-shebang-consistency.test.js
    mode: "100644"
    sha256: 5f3cf9dd373d2226fd282102254d56696f75b6a652ac6c253aa304116d998de1
  sources/tests/hooks/instinct-framework-aliases.test.js.txt:
    sourcePath: tests/hooks/instinct-framework-aliases.test.js
    mode: "100644"
    sha256: e41b1c1ce2aaffd5aaafe71afb03f09cbedf73e939220b258f7f4b52eb4de739
  sources/tests/hooks/migrate-homunculus-home-escape.test.js.txt:
    sourcePath: tests/hooks/migrate-homunculus-home-escape.test.js
    mode: "100644"
    sha256: 745cb731e8415d41161af93f11e22decba64917a85d9bc3c816b7ed862284d45
  sources/tests/hooks/observer-loop-archive.test.js.txt:
    sourcePath: tests/hooks/observer-loop-archive.test.js
    mode: "100644"
    sha256: 62f294f3c0f6ff08536101d18b5fb787292728239b7ddfd3a8d0e9ce358d5b98
  sources/tests/hooks/observer-loop-mktemp.test.js.txt:
    sourcePath: tests/hooks/observer-loop-mktemp.test.js
    mode: "100644"
    sha256: c767e85f99bfe7e3d61596b8061a808f40d799e057b2737fba097eada2c1b7ea
  sources/tests/hooks/observer-memory.test.js.txt:
    sourcePath: tests/hooks/observer-memory.test.js
    mode: "100644"
    sha256: 77cde1541b6ebd27b144d7cc6853e8755fc45d993999035076157662736ed323
  sources/tests/hooks/observer-session-lifecycle.test.js.txt:
    sourcePath: tests/hooks/observer-session-lifecycle.test.js
    mode: "100644"
    sha256: 4aced28f97162a4e22de902aefa19ffd3513c6adc30277c2d08d7b8be28dc2e9
  sources/tests/lib/context-carriers.test.js.txt:
    sourcePath: tests/lib/context-carriers.test.js
    mode: "100644"
    sha256: 02fc46ee6aa1148600aa5aff9598b4e4fee439e11ceb9173a928a4536cbc430f
  sources/tests/lib/context-profile-auto-launch.test.js.txt:
    sourcePath: tests/lib/context-profile-auto-launch.test.js
    mode: "100644"
    sha256: 4e24722268433e05f53f45dc9ee0e38667c989f883fd05aa125dada91c8ee585
  sources/tests/lib/context-profile-eval-corpus.test.js.txt:
    sourcePath: tests/lib/context-profile-eval-corpus.test.js
    mode: "100644"
    sha256: 235c087124f100df1e730061ff4fe02afd7d37f7ee8c8e8dc2d279e09099dea4
  sources/tests/lib/context-profile-eval.test.js.txt:
    sourcePath: tests/lib/context-profile-eval.test.js
    mode: "100644"
    sha256: 9a0557f0b853bae966d86867765870d9dd401158a19cfafd224533941b8e51a9
  sources/tests/lib/context-profile-interactive.test.js.txt:
    sourcePath: tests/lib/context-profile-interactive.test.js
    mode: "100644"
    sha256: 98e9f8b9ba3a40cd129efe03a903b9c40a8c94dba38a5e48a422dcd58750c752
  sources/tests/lib/context-profile-launch.test.js.txt:
    sourcePath: tests/lib/context-profile-launch.test.js
    mode: "100644"
    sha256: a0bad3ee835545eca7a24b27d7c924a91a5e7293e59275ec25b2be09c10c2806
  sources/tests/lib/context-profile-native-claude.test.js.txt:
    sourcePath: tests/lib/context-profile-native-claude.test.js
    mode: "100644"
    sha256: 9c138401ec38b68ea423ff0330e0e5b76f4c2b561398e6d2c9e5b65b4aaa73e4
  sources/tests/lib/context-profile-native.test.js.txt:
    sourcePath: tests/lib/context-profile-native.test.js
    mode: "100644"
    sha256: 4374a9a984bd6c60623fd7508038d2c8d0f803317f7445a368a190c4106c4afe
  sources/tests/lib/context-profile-proposal.test.js.txt:
    sourcePath: tests/lib/context-profile-proposal.test.js
    mode: "100644"
    sha256: 0e40d6706f9433d369f523b5360c065f4e1f05812671833f14d47ac82559e99d
  sources/tests/lib/context-profile-sandbox.test.js.txt:
    sourcePath: tests/lib/context-profile-sandbox.test.js
    mode: "100644"
    sha256: a2cd221bcf5cfb10e2996715798ee44fe0c339c86be482b798baa0a895568a96
  sources/tests/lib/context-profile-store.test.js.txt:
    sourcePath: tests/lib/context-profile-store.test.js
    mode: "100644"
    sha256: 91b869993707c3796249979466bed4d14f449378b2200aeeb12ed385104a5705
  sources/tests/lib/context-profile-support.test.js.txt:
    sourcePath: tests/lib/context-profile-support.test.js
    mode: "100644"
    sha256: ea051aba64ec7cda217f1cf53c6f2de50f886c2f3091965aad53e7adb4e2e4ce
  sources/tests/lib/context-profiles.test.js.txt:
    sourcePath: tests/lib/context-profiles.test.js
    mode: "100644"
    sha256: 954bbaa0facb897d1f7a58b83f2731e4bbc8fd4065e2139c7fa41211d1b8c784
  sources/tests/lib/context-retrieval.test.js.txt:
    sourcePath: tests/lib/context-retrieval.test.js
    mode: "100644"
    sha256: 01d8eeb8108c0342dc89b4447d6da9a9006f06232a66dc2bcdb3d1a43e640066
  sources/tests/lib/context-routing-index.test.js.txt:
    sourcePath: tests/lib/context-routing-index.test.js
    mode: "100644"
    sha256: 86ae0ace2a1694a043df7236b63125a89573c184f867d44a451618ebd2788f54
  sources/tests/lib/context-selection-admission.test.js.txt:
    sourcePath: tests/lib/context-selection-admission.test.js
    mode: "100644"
    sha256: 3c38fa9c36eb13dde52f6dc2a4daad6386353e28b533611a63973691ab1ce743
  sources/tests/lib/context-selection.test.js.txt:
    sourcePath: tests/lib/context-selection.test.js
    mode: "100644"
    sha256: fe3f1f7020ccee922ff1aa33e322076be2e79cd67865e6c4146464d67d74d6a7
  sources/tests/lib/instinct-relevance.test.js.txt:
    sourcePath: tests/lib/instinct-relevance.test.js
    mode: "100644"
    sha256: 1c36b5eb075bb07e31980c8479101eccfcefad879e480503a2323ec2c90728ec
  sources/tests/lib/memory-read-completeness.test.js.txt:
    sourcePath: tests/lib/memory-read-completeness.test.js
    mode: "100644"
    sha256: 108805607ff1ed46809e87704d765b8fe10ff1e27cb4518ab7fd428d4fc84195
  sources/tests/lib/memory-schema.test.js.txt:
    sourcePath: tests/lib/memory-schema.test.js
    mode: "100644"
    sha256: 40b04f835e81db242b4cf984010d9b417591dd005e290b260a9aa5e2afcc9755
  sources/tests/lib/observer-sessions.test.js.txt:
    sourcePath: tests/lib/observer-sessions.test.js
    mode: "100644"
    sha256: 89e1452971c83a25bdf0c977170ed5ceead42087785bbc1a4ac6d0fc89ec4366
  sources/tests/lib/transcript-context.test.js.txt:
    sourcePath: tests/lib/transcript-context.test.js
    mode: "100644"
    sha256: ec294cc32528397050297ae99821e5fafc530f324b74b625a8789add4b69ef01
  sources/tests/scripts/evaluate-context-routing.test.js.txt:
    sourcePath: tests/scripts/evaluate-context-routing.test.js
    mode: "100644"
    sha256: 405e01676b095ba4e9472a7c7d83e314087047ec90f4db49135d7d5b306c9978
  sources/tests/scripts/instinct-cli-evolve-generate.test.js.txt:
    sourcePath: tests/scripts/instinct-cli-evolve-generate.test.js
    mode: "100644"
    sha256: 78632cdb26ac54168643a5628f7df199c3da31a47d4e236a956b27c16a2ce9f7
  sources/tests/scripts/instinct-cli-evolve.test.js.txt:
    sourcePath: tests/scripts/instinct-cli-evolve.test.js
    mode: "100644"
    sha256: 77922f7716579cfb3ad5ea9dbe34c3f30f37d973b02c7ff1bae3724f234a4651
  sources/tests/scripts/instinct-cli-git-encoding.test.js.txt:
    sourcePath: tests/scripts/instinct-cli-git-encoding.test.js
    mode: "100644"
    sha256: 304ed3ac6ba2bdf65115cbe4e8ef8c13675171ff29f6190966e04f935b48d0e6
  sources/tests/scripts/instinct-cli-projects.test.js.txt:
    sourcePath: tests/scripts/instinct-cli-projects.test.js
    mode: "100644"
    sha256: 575aa2dbf59aa05409d3dc2b4899e8ea807c85726f6f04405321caf12a3c1d48
  sources/tests/scripts/instinct-cli-python-compat.test.js.txt:
    sourcePath: tests/scripts/instinct-cli-python-compat.test.js
    mode: "100644"
    sha256: 47e78b15de810164af15bb542ce005ed53e05288ac842fd35e83f151aee5b8b2
  sources/tests/scripts/memory-mcp.test.js.txt:
    sourcePath: tests/scripts/memory-mcp.test.js
    mode: "100644"
    sha256: 9ecc0da49ba43421d9ff79391df13829411d6e2f087a8af74298ace249d89a0e
  sources/tests/scripts/memory.test.js.txt:
    sourcePath: tests/scripts/memory.test.js
    mode: "100644"
    sha256: 243058413f15869af53ad8eca608633608c3178a6aa0b61662cab1e9436246e1
  sources/tests/skills/observer-status-instinct-count.test.js.txt:
    sourcePath: tests/skills/observer-status-instinct-count.test.js
    mode: "100644"
    sha256: ba61344ae9d7e44bcb8ace691ee9488f0fe0126b0454dae4e27959b54a159930
---

# Upstream
