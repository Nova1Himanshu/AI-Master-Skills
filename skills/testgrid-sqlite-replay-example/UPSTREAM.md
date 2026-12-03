---
kind: dependency
repository: https://github.com/sqlite/sqlite
commit: 92a6c5c3636faa021ecc3be5403a00f50f65eda7
sourcePath: .
release: https://sqlite.org/releaselog/3_53_3.html
licenses: [SQLite core public-domain dedication]
licenseFiles: []
dependencies: [Node.js 24 with node:sqlite, SQLite 3.53.3 in the verified runtime]
changes: Original offline example using the SQLite engine bundled with Node.js. No upstream files are included.
validation: Ran three synthetic Node test cases for canonical replay, duplicate transaction rollback, and truncated capture.
review: Uses a transient SQLite database and fixed local data. No external calls, third-party scripts, secrets, or device access.
catalog:
  kind: example
  description: Reproduce event ordering, deduplication, and capture completeness with a local SQLite replay fixture.
  capabilities: [SQLite event storage, deterministic replay, event-triggered capture, duplicate detection]
  entryPoints: [README.md, scripts/replay.test.mjs]
  compatibility: [Node.js 24, Windows]
  verification: tested
  resources:
    scripts/replay.test.mjs:
      type: example
      description: In-memory event log with a replay order and rollback assertions.
      capabilities: [event ordering, duplicate rollback, truncated capture]
---

# Upstream

The pinned Git tag is `version-3.53.3`. The example uses an installed Node runtime and makes no source changes to SQLite.
