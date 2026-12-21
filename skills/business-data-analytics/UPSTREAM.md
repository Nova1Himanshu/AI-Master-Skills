---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 6d8e696d797483f9c89e92284045b7abf9a15b5b
sourcePath: skills/document-extraction-validation/SKILL.md
sourceKind: blob
licenses: ["LicenseRef-Repository-Owner"]
licenseFiles: []
dependencies: ["Python 3.10+ stdlib with SQLite 3.37+"]
changes: Original repository skill created for CAP-BUSINESS-ANALYTICS-001. The pinned path is an existing dependency for normalization and exact minor-unit parsing. No external code or assets were copied.
validation: Independent synthetic SQLite probes passed for exact KPIs and overflow handling, row-level quarantine, anomaly detection, and formula-safe reporting. DuckDB remains experimental and runtime unverified.
review: Passive instructions. The reference prototype runs locally on SQLite without adding runtime dependencies.
catalog:
  kind: skill
  capabilities: ["business data cleaning", "exact minor-unit KPI calculation", "transaction anomaly detection", "formula-safe reporting"]
  compatibility: [Codex, Claude Code, Cursor, Gemini CLI, Antigravity, Python 3.10+]
  verification: tested
  entryPoints: [SKILL.md]
---
