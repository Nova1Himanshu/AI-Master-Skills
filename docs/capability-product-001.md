# CAP-PRODUCT-001 — Admissions Desk implementation plan

## Scope

A working local school admissions demonstration: create a fictional enquiry, choose an appointment slot, receive a unique reference, and manage the request through confirmation or cancellation. This is a standalone product slice, not a school ERP, production release, or comparative model experiment. No actual student names, phone numbers, payments, external messaging, or school data. Use sample aliases only.

## Acceptance criteria

1. Form accepts a 2–40-character fictional alias (letters, digits, spaces, hyphens), a supported grade and demo slot. Invalid input is rejected on the server and does not persist.
2. New enquiry receives a unique reference and Pending status. Duplicate active alias/grade requests are rejected without creating a new record.
3. Each slot has capacity three active requests. Cancelling releases capacity. Only Pending → Confirmed/Cancelled and Confirmed → Cancelled are permitted.
4. State survives a server restart. Write failures do not report success. Corrupt saved data fails closed.
5. Parent and simulated staff views are usable on mobile and desktop, with clear form labels, keyboard focus, status announcements and readable error messages. No remote assets.
6. Server listens only on loopback by default, no cross-origin writes, no actual messaging, no authentication claims. Local demo is not safe for actual admissions data or public deployment.

## Implementation plan

- Write acceptance/API tests first in capabilities/product/admissions.test.mjs. Test with real HTTP and temporary state, not mock business logic.
- Implement server.mjs using Node built-ins and atomic JSON replacement, fixed routes and bounded input.
- Implement index.html, styles.css and app.mjs with accessible controls and text-only rendering of user input.
- Integrate offline suite into brain/verify.mjs; retain prior benchmark commands.
- Request independent browser, accessibility and code review against these criteria. Record browser screenshots, viewport, reproducible findings, severity and test output in an isolated review branch. No merge until blockers are resolved.

## Selected skills

writing-plans, test-driven-development, requesting-code-review, verification-before-completion, using-git-worktrees and engineering-benchmark-design. They guide the workflow rather than being blindly injected into the local model. Source revision: bed225acd7a689b4d6614ff4200c433e910e0764.

## Evidence boundaries

Coordinator implements the initial draft. Independent review is a distinct task for another agent/device, not automatically dispatched. No claim of capability gain over a no-skill baseline, or of actual browser quality until reviewed. Tests committed first; strict red/green evidence requires execution. No new dependencies, no cloud deployment or credentials.
