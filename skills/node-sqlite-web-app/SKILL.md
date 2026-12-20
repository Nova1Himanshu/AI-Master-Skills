---
name: node-sqlite-web-app
description: Build zero-dependency Node.js web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, salted scrypt/HMAC/CSRF auth, CSP headers, and accessible HTML/CSS structure. Use when creating self-contained single-node web portals with persistent state.
---

# Node.js + SQLite Accessible Web App

1. **Runtime Support:** Verified on **Node.js 24.19.0**, **22.16.0**, and CI **22.x** (`node:sqlite` unflagged on 22.13+; 22.5–22.12 requires `--experimental-sqlite`). Verify on your target runtime before deployment.
2. **Persistence & Transactions (`node:sqlite`):** Use `DatabaseSync` with `PRAGMA foreign_keys = ON` and `STRICT` tables. Wrap capacity-checked or multi-table writes in `BEGIN IMMEDIATE` / `COMMIT` / `ROLLBACK`; check `result.changes` before dependent writes and `ROLLBACK` on any error so zero partial rows persist. Suitable for single-node portals, not multi-writer scaling.
3. **Auth, Session Invalidation & Privacy:**
   - Hash passwords with `crypto.scryptSync` + per-user `crypto.randomBytes(16)` salt; verify with `crypto.timingSafeEqual`.
   - Sign HMAC-SHA256 session tokens with `exp` and a DB-checked `token_version` (`HttpOnly; SameSite=Lax`, `Secure` over HTTPS). Clear cookies on logout.
   - **Revoke server-side** (clearing cookies does not invalidate copied HMAC tokens): on password, role/authorization, or account status changes, increment `token_version` (or delete session rows) within the same `BEGIN IMMEDIATE` transaction and reject mismatched tokens.
   - Require `X-CSRF-Token` (`timingSafeEqual`) on mutating authenticated routes. Enforce per-IP/account rate limiting with expired-entry pruning.
   - Never use low-entropy fields (DOB/email alone) as production auth; gate PII behind sessions or high-entropy tokens and mask public responses. Set `Content-Security-Policy` (`default-src 'self'`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and bound JSON body sizes.
4. **Safe Backup & Restoration (WAL-Safe, Atomic, No Session Resurrection):**
   - **WAL-safe backups:** Prefer `VACUUM INTO '<staged-path>'` for a race-free, self-contained snapshot (no `-wal`/`-shm` sidecars, safe with concurrent readers). If copying the main `.sqlite` file instead, hold an exclusive lock / quiesce all writers and readers, run `PRAGMA wal_checkpoint(TRUNCATE)`, **inspect `{ busy, log, checkpointed }`**, and **abort** unless `busy === 0 && checkpointed === log`.
   - **Complete staged restore:** Stage on the same filesystem, verify `PRAGMA integrity_check`, `PRAGMA foreign_key_check`, and required tables before touching live files. Quiesce/close all connections, retain a rollback copy, remove stale `-wal`/`-shm` sidecars (preventing replay onto restored data), `fsync` the staged file, and swap via atomic `rename`.
   - **Prevent session resurrection:** Older snapshots restore revoked `token_version`/`active` states; always rotate the HMAC signing secret (or advance an external session epoch outside the DB) on every restore so pre-restore tokens cannot replay.
5. **Accessibility Structure vs. Full Conformance:** Use semantic landmarks (`<header>`, `<nav role="tablist">`, `<main>`), `<label for="...">`, `aria-live="polite"`, `>= 44px` targets, `:focus-visible`, and `ArrowLeft`/`ArrowRight` tablist keys; avoid `innerHTML` with user data. Automated checks do **not** establish full WCAG 2.2 AA conformance (requires manual screen-reader, keyboard, contrast, and cognitive audits).
6. **Verification:** Test validation, `BEGIN IMMEDIATE` bounds/rollback, salted auth, session revocation on change, WAL-safe restore, post-restore session rotation, CSRF/rate-limit rejections, and structural invariants in `node --test`. Run [transfer.test.mjs](examples/transfer.test.mjs) separately (`node --test examples/transfer.test.mjs`); passive packs exclude `.mjs`.
