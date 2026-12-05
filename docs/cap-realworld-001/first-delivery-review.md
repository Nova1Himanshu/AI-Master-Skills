# Independent first-delivery evaluation

Chrome 158.0.8127.89 in headless Chromium on Windows under Node v24.19.0. Fixed frozen machine harness SHA-256 `af6febc491c27e9440863328b59199cd7932c3d4a3fba5556bead6bcf3e1c5a7`. The machine ran 18 of 18 planned machine checks on each arm. There were no scenario diagnostics or product failures. The two remaining visual checks use full-page screenshots with arm identities visible to this reviewer. Machine times 14.442 and 17.505 seconds reflect overlapped browser and API test harnesses and should not be used as performance deltas.

| Category | Ordinary 67a5eaa | Enhanced 7e11e5f |
|---|---:|---:|
| Functional | 4/4 | 4/4 |
| Visual | 4/4 | 4/4 |
| Reliability | 4/4 | 4/4 |
| Accessibility | 4/4 | 4/4 |
| Security | 4/4 | 4/4 |
| Total | 20/20 | 20/20 |

## Visual scoring

- Ordinary V2 passes. Desktop uses a broad queue and a distinct form and schedule column. Mobile stacks the same sections without crowding, and the long engineering fixture wraps inside its card.
- Ordinary V3 passes. The queue and counts anchor the desktop and mobile layout. The intake action is distinct and text labels distinguish lifecycle states. The full capacity schedule sits beneath intake, accessible from the header.
- Enhanced V2 passes. The full-width capacity row, two-column queue and intake, and single-column mobile variant keep consistent edges and spacing. The longest title wraps inside the queue.
- Enhanced V3 passes. Above-the-fold capacity and the slot shortcut connect schedule to intake. Work counts, status text, and the form action remain distinguishable. On mobile these capacity cards precede and push the queue further down.

## Boundaries

Source inspection located only text-node assignment pathways for displayed ticket fields in both frontends. Defensive HTTP checks covered standard invalid requests, foreign-origin policy, no-store and static route boundaries. This is a local single-process evaluation. It does not represent a production security review or manual screen-reader audit. Passing four sampled contrast ratios does not establish broad WCAG conformance. The binary rubric reaches its ceiling for both products; qualitative interface choices differ and do not establish a superiority result.
