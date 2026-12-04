# Independent agent assignment — Admissions Studio

## Objective

Independently evaluate the implementation against docs/capability-product-001.md. Act as a reviewer, not as the original implementer. Work on a separate branch based on the reviewed implementation SHA. Do not edit the coordinator branch or main. Use fictional aliases only.

## Starting point

Repository: Nova1Himanshu/AI-Master-Skills
Implementation branch: codex/cap-product-001
Review baseline: dc5595ec80f2aea18f683ff8a279bdb7d618df2a
Review branch: codex/cap-product-001-review

Read AGENTS.md and the relevant SKILL.md files for systematic-debugging, requesting-code-review, automated-regression-verification and verification-before-completion. Read the acceptance criteria and inspect the actual diff.

## Run

```
npm ci
npm test
node capabilities/product/server.mjs capability-runs/admissions-review/state.json 3070
```

Open http://127.0.0.1:3070/ in a browser on the same device. Do not expose the port publicly or use personal data.

## Browser and accessibility review

- At widths 360, 768 and 1440 pixels, check readability, overflow, focus visibility, controls and keyboard-only operation. Capture screenshots of empty, success and error states using available browser tools.
- Submit a valid demo request and verify the displayed reference, pending status and counts. Try duplicate, invalid alias and a full slot; confirm, cancel, verify filters, then restart the server to check persistence.
- Verify status announcements and accessible names, error recovery, stale-state behavior across two tabs and mobile form completion.
- Inspect state validation, file writes, route allowlist, origin/host restrictions and limits. Treat local demo security as a narrow boundary, not production authorization.
- If browser access is unavailable, report that limitation rather than claiming a visual review.

## Deliverable

Write docs/capability-product-001-review.md on the review branch only. Include exact commit, commands, environment, test results, screenshots or their locations (if safe), each defect's severity, reproduction steps and expected/actual behavior. Distinguish confirmed failures from suggestions. Do not silently modify product code. Propose fixes; the coordinator will integrate accepted changes.

No need to share conversation history. Do not merge or deploy.
