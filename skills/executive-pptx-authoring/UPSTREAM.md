---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 6d8e696d797483f9c89e92284045b7abf9a15b5b
sourcePath: skills/spreadsheet-reconciliation-hardened/SKILL.md
sourceKind: blob
licenses: ["LicenseRef-Repository-Owner"]
licenseFiles: []
dependencies: ["Python 3.10+", "python-pptx>=1.0.2", "lxml>=5", "Pillow>=10", "XlsxWriter>=3.0"]
changes: Original repository skill created for CAP-PROFESSIONAL-DOCUMENTS-001. Covers editable widescreen PPTX generation, native OOXML charts, and layout/security verification without duplicating existing skills. No external code or assets were copied.
validation: Verified offline with capabilities/cap-professional-documents-001/verify.py, focused pytest acceptance tests, and local Microsoft PowerPoint PNG slide exports inspected visually (see docs/cap-professional-documents-001.md).
review: Passive instructions only. No hooks, network calls, cloud services, macros, or auto-activation.
catalog:
  kind: skill
  capabilities: ["pptx generation", "pitch deck authoring", "native powerpoint charts", "slide layout verification"]
  compatibility: [Codex, Claude Code, Cursor, Gemini CLI, Antigravity, Python 3.10+]
  verification: tested
  entryPoints: [SKILL.md]
---
