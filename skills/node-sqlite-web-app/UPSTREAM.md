---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 511e0e75ae7e85fa49eecb6570cb63484d231581
sourcePath: docs/operating-guide.md
sourceKind: blob
licenses: [LicenseRef-Repository-Owner]
licenseFiles: []
dependencies: [Node.js >= 22]
changes: Original repository-authored skill derived from Real-World Capability Test 001 (school-admissions) and verified on an equipment-reservation transfer fixture.
validation: Tested 5/5 functional, security, and WCAG 2.2 AA structural checks on school-admissions and 1/1 concurrency/rollback check on examples/transfer.test.mjs.
review: Static and behavioral review of zero-dependency Node.js + node:sqlite patterns. No external runtime, credentials, or auto-activated hooks included.
catalog:
  kind: skill
  description: Build zero-dependency Node.js 22+ web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, scrypt/HMAC/CSRF auth, CSP headers, and WCAG 2.2 AA accessible UI.
  capabilities: [node sqlite web app, atomic transactions, web security headers, wcag accessibility]
  compatibility: [Antigravity, Codex, Node.js 22+, Windows, Linux]
  entryPoints: [SKILL.md]
  verification: tested
  resources:
    SKILL.md:
      type: instructions
      requires: [examples/transfer.test.mjs]
    examples/transfer.test.mjs:
      type: example
      description: Equipment reservation transfer fixture verifying BEGIN IMMEDIATE capacity enforcement.
---
