---
name: node-sqlite-web-app
description: Build zero-dependency Node.js web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, scrypt/HMAC/CSRF auth, CSP headers, and WCAG 2.2 AA accessible UI. Use when creating self-contained single-node web portals with persistent state.
---

# Node.js + SQLite Accessible Web App

1. **Runtime Support:** Verified on **Node.js 24.19.0** (`node:sqlite` unflagged). Based on Node.js release conventions, Node 22.13+ supports `node:sqlite` unflagged while Node 22.5–22.12 requires `--experimental-sqlite`; test on your target runtime before deployment.
2. **Persistence (`node:sqlite`):** Use `DatabaseSync` with `PRAGMA foreign_keys = ON` and `STRICT` tables. Wrap capacity-checked or multi-table writes in `BEGIN IMMEDIATE` / `COMMIT` / `ROLLBACK`. Suitable for single-node local or low-concurrency portals; not for multi-writer horizontal scaling.
3. **Security & Privacy:** Hash passwords with `crypto.scryptSync` + `timingSafeEqual`, sign sessions with HMAC-SHA256 (`HttpOnly; SameSite=Lax`, plus `Secure` behind HTTPS), require `X-CSRF-Token` on mutating authenticated routes, set `Content-Security-Policy` (`default-src 'self'`), `X-Frame-Options: DENY`, and `X-Content-Type-Options: nosniff`, bound JSON body sizes, and require a secondary verifier before returning masked PII.
4. **Accessibility (WCAG 2.2 AA):** Use semantic landmarks (`<header>`, `<nav role="tablist">`, `<main>`), explicit `<label for="...">`, `aria-live="polite"` status regions, `>= 44px` interactive targets, `:focus-visible` outlines, and `ArrowLeft`/`ArrowRight` tablist navigation. Avoid `innerHTML` with user data.
5. **Verification:** Test validation, concurrency/capacity limits, auth/CSRF/path-traversal rejections, and HTML/CSS/JS invariants in `node --test`. Verify the [transfer fixture](examples/transfer.test.mjs) with `node --test examples/transfer.test.mjs`.
