---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 6d8e696d797483f9c89e92284045b7abf9a15b5b
sourcePath: skills/agent-browser/SKILL.md
sourceKind: blob
licenses: ["LicenseRef-Repository-Owner"]
licenseFiles: []
dependencies: ["Node.js >=22", "Approved system Chrome or Edge", "playwright-core@1.66.1 (Apache-2.0)", "axe-core@4.14.1 (MPL-2.0)", "pngjs@7.0.0 (MIT)", "pixelmatch@8.0.0 (ISC)"]
changes: Original repository skill created for CAP-BROWSER-QA-001. Complements agent-browser, qa-acceptance, automated-regression-verification, web-design-guidelines, and design-critique without duplicating existing instructions. No external code or assets were copied.
validation: Verified locally against the synthetic Cedarbrook Community Library fixture app via capabilities/cap-browser-qa-001/cli.mjs and tests/test_cap_browser_qa.mjs (see docs/cap-browser-qa-001.md).
review: Passive instructions only. Reference runner restricts execution to loopback URLs, aborts non-loopback browser requests, installs dependencies with --ignore-scripts on D:, reuses system Chrome/Edge, and enables no hooks or automatic activation.
catalog:
  kind: skill
  capabilities: ["browser qa automation", "playwright testing", "axe-core accessibility audit", "responsive layout verification", "visual regression diffing"]
  compatibility: [Codex, Claude Code, Cursor, Gemini CLI, Antigravity, Node.js 22+]
  verification: tested
  entryPoints: [SKILL.md]
---
