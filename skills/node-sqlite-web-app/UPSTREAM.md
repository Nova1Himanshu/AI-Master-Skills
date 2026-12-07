---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 511e0e75ae7e85fa49eecb6570cb63484d231581
sourcePath: docs/operating-guide.md
sourceKind: blob
licenses: [LicenseRef-Repository-Owner]
licenseFiles: []
dependencies: [Node.js 24.19.0 (tested); Node.js >= 22.13 unflagged or 22.5-22.12 with --experimental-sqlite]
changes: Original repository-authored skill derived from Real-World Capability Test 001 (school-admissions) and verified on independent equipment-reservation and clinic-intake transfer fixtures.
validation: Tested 5/5 functional, security, and WCAG 2.2 AA structural checks on school-admissions (Node 24.19.0) and 2/2 cross-domain transfer checks in examples/transfer.test.mjs (Node 24.19.0).
review: Static and behavioral review of zero-dependency Node.js + node:sqlite patterns. No external runtime, credentials, or auto-activated hooks included.
catalog:
  kind: skill
  description: Build zero-dependency Node.js web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, scrypt/HMAC/CSRF auth, CSP headers, and WCAG 2.2 AA accessible UI.
  capabilities: [node sqlite web app, atomic transactions, web security headers, wcag accessibility]
  compatibility: [Antigravity, Codex, Node.js 24+, Node.js 22.13+, Windows, Linux]
  entryPoints: [SKILL.md]
  verification: tested
  resources:
    SKILL.md:
      type: instructions
      requires: [examples/transfer.test.mjs]
    examples/transfer.test.mjs:
      type: example
      description: Cross-domain transfer fixtures verifying BEGIN IMMEDIATE capacity enforcement and CSRF/PII-masking invariants.
---
