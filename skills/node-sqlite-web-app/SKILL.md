---
name: node-sqlite-web-app
description: Build zero-dependency Node.js web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, salted scrypt/HMAC/CSRF auth, CSP headers, and accessible HTML/CSS structure. Use when creating self-contained single-node web portals with persistent state.
---

# Node.js + SQLite Accessible Web App

1. **Runtime Support:** Verified on **Node.js 24.19.0** and **GitHub Actions Node.js 22.x** (`node:sqlite` unflagged on 22.13+). Node 22.5–22.12 requires `--experimental-sqlite`. Verify on your target runtime before deployment.
2. **Persistence (`node:sqlite`):** Use `DatabaseSync` with `PRAGMA foreign_keys = ON` and `STRICT` tables. Wrap capacity-checked or multi-table writes in `BEGIN IMMEDIATE` / `COMMIT` / `ROLLBACK`. Suitable for single-node local or low-concurrency portals; not for multi-writer horizontal scaling.
3. **Authentication, Rate Limiting & Privacy Safeguards:**
   - Hash passwords with `crypto.scryptSync` using a per-user `crypto.randomBytes(16)` salt and compare with `crypto.timingSafeEqual`.
   - Sign session tokens with HMAC-SHA256 carrying an explicit `exp` timestamp (`HttpOnly; SameSite=Lax`, plus `Secure` behind HTTPS), and clear cookies on logout.
   - Require `X-CSRF-Token` (compared with `timingSafeEqual`) on all mutating authenticated routes.
   - Enforce per-IP/account rate limiting with expired-entry pruning on auth and public lookup endpoints.
   - Do **not** treat low-entropy fields (such as DOB or email alone) as production authentication; gate sensitive PII behind authenticated sessions or high-entropy lookup tokens, and mask PII on public status responses.
   - Set `Content-Security-Policy` (`default-src 'self'`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and bound JSON body sizes.
4. **Accessibility Structure vs. Full Conformance:** Use semantic landmarks (`<header>`, `<nav role="tablist">`, `<main>`), explicit `<label for="...">`, `aria-live="polite"` status regions, `>= 44px` interactive targets, `:focus-visible` outlines, and `ArrowLeft`/`ArrowRight` tablist navigation; avoid `innerHTML` with user data. Automated HTML/CSS structural checks do **not** establish full WCAG 2.2 AA conformance (which requires manual screen-reader, keyboard-only, contrast, and cognitive audits).
5. **Verification:** Test validation, single-connection `BEGIN IMMEDIATE` capacity bounds, salted auth/session-expiry/CSRF/rate-limit rejections, and HTML/CSS/JS structural invariants in `node --test`. Inspect and run the [transfer fixture](examples/transfer.test.mjs) separately (`node --test examples/transfer.test.mjs`); passive portability packs exclude `.mjs` files by design.
