---
kind: dependency
repository: https://github.com/Nova1Himanshu/AI-Master-Skills
commit: 511e0e75ae7e85fa49eecb6570cb63484d231581
sourcePath: docs/operating-guide.md
sourceKind: blob
licenses: [LicenseRef-Repository-Owner]
licenseFiles: []
dependencies: [Node.js 24.19.0 (host-tested); Node.js 22.16.0 (verified); Node.js >= 22.13 unflagged or 22.5-22.12 with --experimental-sqlite]
changes: Original repository-authored skill derived from Real-World Capability Test 001 (school-admissions) and verified on independent equipment-reservation and clinic-intake transfer fixtures; extended with transactional rollback checks, server-side session invalidation on password/authorization/account changes, WAL-safe staged backup/restore, and session-resurrection prevention.
validation: Tested 5/5 structural, functional, and security checks on school-admissions (Node 24.19.0) and 9/9 deterministic cross-domain transfer checks in examples/transfer.test.mjs (Node 22.16.0; executed explicitly in tests/phase-008.test.mjs). Automated checks verify structural invariants only and do not establish full WCAG 2.2 AA conformance.
review: Follows the repository-owner license convention (LicenseRef-Repository-Owner) used by existing original repository capabilities; no third-party code, credentials, live databases, or auto-activated hooks included. Passive packs deliver SKILL.md only and exclude examples/transfer.test.mjs (.mjs).
catalog:
  kind: skill
  description: Build zero-dependency Node.js web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, salted scrypt/HMAC/CSRF auth, CSP headers, and accessible HTML/CSS structure.
  capabilities: [node sqlite web app, atomic transactions, web security headers, accessible html structure]
  compatibility: [Antigravity, Codex, Node.js 24+, Node.js 22.13+, Windows, Linux]
  entryPoints: [SKILL.md]
  verification: tested
  resources:
    SKILL.md:
      type: instructions
    examples/transfer.test.mjs:
      type: example
      description: Cross-domain transfer fixtures verifying sequential BEGIN IMMEDIATE capacity bounds, rollback atomicity, salted scrypt auth, HMAC session expiry, server-side revocation on account changes, WAL-safe backup integrity (held-reader busy-checkpoint abort + VACUUM INTO snapshot), incomplete-restore rejection, account deletion/recreation isolation, failed account-update rollback, failed-restore session preservation, session-resurrection prevention, rate limiting, and CSRF checks.
---
