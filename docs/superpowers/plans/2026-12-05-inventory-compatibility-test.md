# Inventory Compatibility Test Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive persistent inventory management app and use it as an execution trace for the AI Master Skills compatibility assessment.

**Architecture:** A dependency-free Node HTTP server exposes a JSON file-backed inventory API and serves a static responsive UI. A DOM-independent store module owns validation and stock rules; browser code renders state and calls the API. Deliberately seeded defects are reproduced by tests before the corresponding fixes.

**Tech Stack:** Node.js 24, built-in `node:http`, `node:test`, `node:assert`, HTML, CSS, JavaScript ES modules.

**Spec:** User request in this chat: planning, development, debugging, verification, agent coordination, experience consumption, deterministic engineering tool, and final compatibility matrix.

## Global Constraints

- Inventory data persists across server restarts in `compatibility-test/inventory/data/inventory.json`.
- Every item requires a trimmed non-empty name, unique case-insensitive SKU, integer quantity >= 0, and integer reorder point >= 0.
- Search matches item name or SKU case-insensitively.
- Stock adjustments accept integer deltas and cannot produce a negative quantity.
- UI must work without a build step and remain usable at desktop and mobile widths.
- No production code before a failing test.
- External dependencies are not required for the app.

## Review Focus

- Duplicate SKUs at different casing must be rejected, and test belongs in the store task.
- Adjusting stock past zero must be rejected, and test belongs in the store task.
- Corrupt or missing persistence must produce a safe empty state and test belongs in the persistence task.
- Search must match both name and SKU and remain case-insensitive, and test belongs in the API/UI task.
- Add, update, adjustment, and delete operations must preserve the JSON store and test belongs in the integration task.
- The UI must surface validation errors rather than silently accepting bad input, and test belongs in the browser task.

---

### Task 1: Inventory Store and Defect Regressions

**Files:**
- Create: `compatibility-test/inventory/lib/store.mjs`
- Create: `compatibility-test/inventory/test/store.test.mjs`

**Interfaces:**
- Consumes: `data/inventory.json` for a persistence-backed store instance.
- Produces: `createStore({filePath, seed})`; methods `list(query)`, `create(input)`, `update(id,input)`, `adjust(id,delta)`, `remove(id)`.

- [ ] **Step 1: Write failing tests for duplicate SKU, negative adjustments, search, and persistence.**

  Write tests that create a temporary JSON file, assert duplicate SKUs are rejected case-insensitively, negative final stock is rejected, search matches name and SKU, and a new store instance reloads saved items.

- [ ] **Step 2: Run the test and confirm it fails because the store module is missing.**

  Run: `node --test compatibility-test/inventory/test/store.test.mjs`
  Expected: FAIL because `lib/store.mjs` cannot be imported.

- [ ] **Step 3: Implement the minimal store module.**

  Create `compatibility-test/inventory/lib/store.mjs` with JSON persistence, normalization, validation, search, stock adjustment, update, and delete behavior.

- [ ] **Step 4: Run the store test and verify it passes.**

  Run: `node --test compatibility-test/inventory/test/store.test.mjs`
  Expected: PASS, with 0 failures.

- [ ] **Step 5: Record the task result and commit.**

  Run: `git diff --check`
  Expected: exit 0.

### Task 2: HTTP API and Integration Regression

**Files:**
- Create: `compatibility-test/inventory/lib/server.mjs`
- Create: `compatibility-test/inventory/test/server.test.mjs`
- Create: `compatibility-test/inventory/server.mjs`

**Interfaces:**
- Consumes: `createStore`.
- Produces: `createServer(store)` and `/api/items` plus `/api/items/:id/adjust` routes.

- [ ] **Step 1: Write failing integration tests for list, create, adjust, update, delete, validation, and static serving.**

  Use an ephemeral port and temporary store file. Assert all API responses and persistence.

- [ ] **Step 2: Run the test and confirm it fails because the server module is missing.**

  Run: `node --test compatibility-test/inventory/test/server.test.mjs`
  Expected: FAIL because `lib/server.mjs` cannot be imported.

- [ ] **Step 3: Implement the server and entrypoint.**

  Create API routing, JSON parsing, static file serving, and process startup.

- [ ] **Step 4: Run integration tests and verify they pass.**

  Run: `node --test compatibility-test/inventory/test/server.test.mjs`
  Expected: PASS, with 0 failures.

### Task 3: Responsive Inventory UI

**Files:**
- Create: `compatibility-test/inventory/public/index.html`
- Create: `compatibility-test/inventory/public/styles.css`
- Create: `compatibility-test/inventory/public/app.js`
- Create: `compatibility-test/inventory/test/ui.test.mjs`

**Interfaces:**
- Consumes: `/api/items` and adjustment route.
- Produces: add/edit/delete controls, search, stock adjustment controls, low-stock indicators, and inline validation.

- [ ] **Step 1: Write a failing UI contract test against the static HTML and JavaScript.**

  Assert required form fields, search input, inventory table, mobile CSS hook, and API calls are present.

- [ ] **Step 2: Run the test and confirm it fails because UI files are missing.**

  Run: `node --test compatibility-test/inventory/test/ui.test.mjs`
  Expected: FAIL because `public/index.html` cannot be read.

- [ ] **Step 3: Implement the static responsive UI.**

  Create semantic HTML, responsive CSS, and ES module browser code with local JSON API calls and validation.

- [ ] **Step 4: Run UI contract tests and verify they pass.**

  Run: `node --test compatibility-test/inventory/test/ui.test.mjs`
  Expected: PASS, with 0 failures.

### Task 4: Debugging and Browser Smoke Evidence

**Files:**
- Modify: files identified by regression failures
- Create: `compatibility-test/inventory/test/browser-smoke.mjs`
- Create: `compatibility-test/inventory/COMPATIBILITY_REPORT.md`

**Interfaces:**
- Consumes: running app on loopback.
- Produces: HTTP smoke evidence and the final compatibility matrix.

- [ ] **Step 1: Introduce then reproduce one stock-adjustment defect through a failing negative test.**

  Add a regression assertion that rejects an adjustment making quantity negative and run it against the store.
  Expected: test fails only if a pre-fix defect is present.

- [ ] **Step 2: Apply the root-cause fix and verify the regression is green.**

  Run: `node --test compatibility-test/inventory/test/*.test.mjs`
  Expected: all tests pass.

- [ ] **Step 3: Start the app and run HTTP/browser smoke evidence.**

  Run a loopback server and HTTP smoke script. Where a browser is available, open the app and verify initial rendering and input controls.

- [ ] **Step 4: Run repository verification and index checks.**

  Run: `npm run validate && npm run index:check && npm test`
  Expected: 0 failures.

- [ ] **Step 5: Complete the compatibility report with actual evidence.**

  Record native/adapted support, execution evidence, passed/failed tests, manual intervention, unsupported functions, and elapsed time where observed.
