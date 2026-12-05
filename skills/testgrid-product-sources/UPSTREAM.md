---
kind: dependency
repository: https://github.com/google/perfetto
commit: c9f5d15bc64fa3875e36abaa6fd6f443383b1d6f
sourcePath: docs/instrumentation/track-events.md
sourceKind: blob
licenses:
  - Apache-2.0 (external reference only)
licenseFiles: []
dependencies:
  - Node.js 24 for the local SQLite example
  - Dependencies of each upstream tool are recorded in the guide
changes: Authored an original selection and integration guide. Retained upstream artifacts as pinned
  external references.
validation: Verified pinned source and license paths. Exercised the original local event-store
  fixture against Node.js 24.19.0 in-memory SQLite.
review: Read-only inspection of upstream files and dependency manifests. No upstream code, hardware
  drivers, or installer scripts were copied.
references:
  - name: FastAPI
    priority: P0
    repository: https://github.com/fastapi/fastapi
    commit: 1db4e39e2df369fa6a008c138d20e2052f93086f
    sourcePath: docs_src/first_steps/tutorial001.py
    licensePath: LICENSE
    license: MIT
    disposition: external-reference
    verification: static
  - name: Pydantic
    priority: P0
    repository: https://github.com/pydantic/pydantic
    commit: fe726a9923f361e52b389a91a506868b0bb21d33
    sourcePath: docs/concepts/models.md
    licensePath: LICENSE
    license: MIT
    disposition: external-reference
    verification: static
  - name: Perfetto
    priority: P0
    repository: https://github.com/google/perfetto
    commit: c9f5d15bc64fa3875e36abaa6fd6f443383b1d6f
    sourcePath: docs/instrumentation/track-events.md
    licensePath: LICENSE
    license: Apache-2.0
    disposition: external-reference
    verification: static
  - name: SQLite
    priority: P0
    repository: https://github.com/sqlite/sqlite
    commit: d95803c19c86b05661c747bf07a7d07adc0c6297
    sourcePath: README.md
    licensePath: LICENSE.md
    license: Public domain dedication
    disposition: external-reference
    verification: static
  - name: React
    priority: P1
    repository: https://github.com/facebook/react
    commit: d27a4db0e22abd379013cf89a465d7d89678b8cb
    sourcePath: packages/react/package.json
    licensePath: LICENSE
    license: MIT
    disposition: external-reference
    verification: static
  - name: Apache ECharts
    priority: P1
    repository: https://github.com/apache/echarts
    commit: 34f4d927eafe251f26f63afd3aeefa30f2feba30
    sourcePath: package.json
    licensePath: LICENSE
    license: Apache-2.0 with NOTICE
    disposition: external-reference
    verification: static
  - name: Plotly
    priority: P1
    repository: https://github.com/plotly/plotly.py
    commit: 2b5fddb50775aa0140ccf641964fb2903b4b078b
    sourcePath: pyproject.toml
    licensePath: LICENSE.txt
    license: MIT
    disposition: external-reference
    verification: static
  - name: DuckDB
    priority: P1
    repository: https://github.com/duckdb/duckdb
    commit: 6121a3134fe79d689e8a9f869fc0e5ba540bb0e7
    sourcePath: README.md
    licensePath: LICENSE
    license: MIT
    disposition: external-reference
    verification: static
  - name: OpenTelemetry
    priority: P1
    repository: https://github.com/open-telemetry/opentelemetry-specification
    commit: 4b225f0f443d2800276f3907e54a7bce9b3c59a9
    sourcePath: specification/trace/api.md
    licensePath: LICENSE
    license: Apache-2.0 repository terms
    disposition: external-reference
    verification: static
  - name: Playwright
    priority: P1
    repository: https://github.com/microsoft/playwright
    commit: 031ea3ec9c405e52849267055b08b612bc456483
    sourcePath: docs/src/browser-contexts.md
    licensePath: LICENSE
    license: Apache-2.0
    disposition: external-reference
    verification: static
  - name: Apache Arrow
    priority: P2
    repository: https://github.com/apache/arrow
    commit: b46313940c4160f5c088cbcd2ae4518ab6ce9ab5
    sourcePath: docs/source/format/Columnar.rst
    licensePath: LICENSE.txt
    license: Apache-2.0 with NOTICE
    disposition: external-reference
    verification: static
  - name: OWASP ASVS
    priority: P2
    repository: https://github.com/OWASP/ASVS
    commit: 621f8e2cce5c2eabaf626d4f3608585938fa1831
    sourcePath: 5.0/docs_en/OWASP_Application_Security_Verification_Standard_5.0.0_en.json
    licensePath: LICENSE.md
    license: CC-BY-SA-4.0
    disposition: external-reference
    verification: static
catalog:
  kind: knowledge
  description: Choose pinned event-ingestion, schema, trace timeline, SQLite, UI, analytics and
    product verification resources for TestGrid.
  capabilities:
    - trace timeline
    - event storage
    - API validation
    - trace processor
    - local analytics
    - regression verification
    - FastAPI
    - Pydantic
    - Perfetto
    - SQLite
    - React
    - Apache ECharts
    - Plotly
    - DuckDB
    - OpenTelemetry
    - Playwright
    - Apache Arrow
    - OWASP ASVS
  compatibility:
    - Python
    - JavaScript
    - SQLite
    - offline
  entryPoints:
    - README.md
  verification: static
  resources:
    README.md:
      type: documentation
      description: Choose pinned event-ingestion, schema, trace timeline, SQLite, UI, analytics and
        product verification resources for TestGrid.
      capabilities:
        - trace timeline
        - event storage
        - API validation
        - trace processor
        - local analytics
        - regression verification
        - FastAPI
        - Pydantic
        - Perfetto
        - SQLite
        - React
        - Apache ECharts
        - Plotly
        - DuckDB
        - OpenTelemetry
        - Playwright
        - Apache Arrow
        - OWASP ASVS
    scripts/event-store.mjs:
      type: example
      description: In-memory SQLite transaction, retry and stable ordering checks.
      capabilities:
        - SQLite idempotence and rollback
        - replay
---

# Upstream references

Individual paths, compatibility, and verification boundaries are documented in the [selection guide](README.md).
