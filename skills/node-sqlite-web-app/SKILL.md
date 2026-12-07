---
name: node-sqlite-web-app
description: Build zero-dependency Node.js 22+ web applications using node:sqlite STRICT tables, atomic BEGIN IMMEDIATE transactions, scrypt/HMAC/CSRF auth, CSP headers, and WCAG 2.2 AA accessible UI. Use when creating self-contained local or small-production web portals with persistent state.
---

# Node.js + SQLite Accessible Web App

1. **Persistence (`node:sqlite`):** Use `DatabaseSync` with `PRAGMA foreign_keys = ON` and `STRICT` tables. Wrap capacity-checked or multi-table writes in `BEGIN IMMEDIATE` / `COMMIT` / `ROLLBACK`.
2. **Security & Privacy:** Hash passwords with `crypto.scryptSync` + `timingSafeEqual`, sign sessions with HMAC-SHA256 (`HttpOnly; SameSite=Lax`), require `X-CSRF-Token` on mutating admin routes, set `Content-Security-Policy` (`default-src 'self'`), `X-Frame-Options: DENY`, and `X-Content-Type-Options: nosniff`, and require a secondary verifier (e.g., email) before returning masked PII.
3. **Accessibility (WCAG 2.2 AA):** Use semantic landmarks (`<header>`, `<nav role="tablist">`, `<main>`), explicit `<label for="...">`, `aria-live="polite"` status regions, `>= 44px` interactive targets, `:focus-visible` outlines, and `ArrowLeft`/`ArrowRight` tablist navigation. Avoid `innerHTML` with user data.
4. **Verification:** Test validation, concurrency/capacity limits, auth/CSRF/path-traversal rejections, and HTML/CSS/JS invariants in `node --test`. Verify the [transfer fixture](examples/transfer.test.mjs) with `node --test examples/transfer.test.mjs`.
