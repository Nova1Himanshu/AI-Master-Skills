# CAP-REALWORLD-001 · Repair Café

**Completed. No quality gain was demonstrated.** Both independently evaluated applications passed all 20 frozen requirements on first delivery. This single comparison provides no basis for strategy promotion.

| Measure | A · Ordinary native Codex | B · Enhanced system |
| --- | ---: | ---: |
| Functional | 4/4 | 4/4 |
| Visual | 4/4 | 4/4 |
| Reliability | 4/4 | 4/4 |
| Accessibility | 4/4 | 4/4 |
| Defensive local security | 4/4 | 4/4 |
| **Total** | **20/20** | **20/20** |
| First-delivery failed requirements | 0 | 0 |
| Native implementation turns | 1 | 2 |
| Human interventions | 0 | 0 |
| HTML, CSS and JavaScript response bytes, approximate | 18,640 | 24,200 |

- A · `67a5eaaa8273c63f9625028b63a30a1968d597da` on `codex/cap-realworld-001-ordinary`. One native implementer built the full application. [Product source](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/67a5eaaa8273c63f9625028b63a30a1968d597da/capabilities/realworld-product)
- B · `7e11e5f54fa58db2cba54cf82a776df74f575568` on `codex/cap-realworld-001-enhanced`. Two native implementers owned the service and interface separately. The coordinator used the existing capability router, skill library and four reviewed experience lessons. [Product source](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/7e11e5f54fa58db2cba54cf82a776df74f575568/capabilities/realworld-product)

The same public brief and four-turn cap applied to both arms. The requirements and rubric were frozen before implementation. The independent reviewer froze the automated harness before inspecting either product. Both arms used inherited model settings, the same platform and comparable local limits, with separate builds and state. Neither received acceptance feedback before first delivery.

## Evidence and observations

- The technical reviewer ran 18 automated checks and scored two visual items for each arm. The separate visual reviewer used neutral labels, Maple for A and Cedar for B, and scored each application 4/4 across 360, 768 and 1440 CSS pixels. Maple puts active tickets first. Cedar leads with capacity and links available slots directly to intake. [Technical review](first-delivery-review.md) · [Machine rows](results.json) · [Visual review and screenshots](visual/REPORT.md)
- Both apps preserved tickets and availability across restart, failed closed on corrupt state and recovered from a controlled save failure without changing capacity. Both implementation teams worked around the same Windows temporary-directory write issue with isolated writable state. A fixed a label-selection ambiguity during self-check. B restored its Chrome self-check after a launch failure and made visual refinements. B's trailing blank line in the service remains in the sealed snapshot.
- One local cold launch per arm was observed at 548 ms and 742 ms, with working sets of 70,459,392 and 70,090,752 bytes, respectively. Launch measurements include the launcher and ready check. The browser and API harness times include overlapping scenario work. Native token usage, billing and exact tool call counts were unavailable. Native turns count implementation dispatches and exclude review.
- Both arms reached the ceiling of a binary rubric. The results cover one fictional product and one Windows Chrome version. Screen-reader usability, actual volunteer preferences, production security and reliability, and generalization to other products remain unmeasured.
- The original 62-file local archive retains the working snapshots, review evidence and diagnostic artifacts. Its SHA-256 is `7c1fd7e78f588b42761f972669707cac31c16ddd8e9fefe1648593d22f71a9f2`. This publication includes synthetic screenshots and the recorded pass or fail rows. Machine-local state, launch logs and raw trial diagnostics remain in the original archive.

## Reproduce the existing checks

Check out each exact product revision in a separate Git worktree. Use Node.js, Playwright and Chrome. The original review used Node v24.19.0 and Chrome 158.0.8127.89 on Windows. Set `PLAYWRIGHT_MODULE` to the installed Playwright module directory if needed and `CHROME_PATH` to a Chrome executable when using system Chrome. From the evidence checkout, run the existing harness once for each arm with a fresh writable output directory on the project volume.

```text
node docs/cap-realworld-001/accept.mjs PRODUCT_WORKTREE NEW_OUTPUT EXACT_REVISION
```

Confirm the worktree's revision with `git -C PRODUCT_WORKTREE rev-parse HEAD` before invoking the harness. Apply the two manual visual checks in the frozen rubric separately. All inputs are fictional.

| Original frozen file | SHA-256 at freeze |
| --- | --- |
| [Public requirements](REQUIREMENTS.md) | `efec538590b00fe78c0a9a85123414d164b22d715f7b841d3a1e0f696a6ac166` |
| [Acceptance rubric](RUBRIC.md) | `415bee61e51a43e153e42e2f17428e0857d1a8d990864de79cce2793f6129298` |
| [Automated harness](accept.mjs) | `af6febc491c27e9440863328b59199cd7932c3d4a3fba5556bead6bcf3e1c5a7` |

[Consolidated capability research and audit](../capability-research-audit.md)
