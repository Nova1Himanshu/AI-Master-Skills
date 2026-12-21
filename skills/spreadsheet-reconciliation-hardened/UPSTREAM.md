---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 2d8b12f06b914986097883bd33760fd5ff77daf4
sourcePath: "skills/engineering-benchmark-design/SKILL.md"
sourceKind: blob
licenses: ["LicenseRef-Repository-Owner"]
licenseFiles: []
dependencies: ["Python 3.10+ stdlib (zipfile, xml.etree.ElementTree)"]
changes: Original repository skill created from CAP-DOCUMENT-INTELLIGENCE-001 security and ExcelJS review. No external upstream code or assets were copied.
validation: Verified offline by tests/test_cap_document_intelligence.py (28 passed) and CAP-DOCUMENT-INTELLIGENCE-001 5-repeat paired benchmark (zero unsafe cells, 100% status and balance accuracy, stable SHA-256).
review: Passive instruction skill only. No hooks, network calls, auto-activation, or vulnerable npm dependencies added.
catalog:
  kind: skill
  capabilities: ["spreadsheet reconciliation", "ooxml xlsx", "formula injection defense", "excel security"]
  compatibility: [Codex, Claude Code, Cursor, Gemini CLI, Antigravity, Python 3.10+]
  verification: tested
  entryPoints: [SKILL.md]
---
