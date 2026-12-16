# FOUNDATION-007 knowledge application

The opt-in lead policy now points agents to primary instruction files for eligible catalog skills. The native comparison ended before a complete matched set and established no improvement in task outcomes.

## Workflow

1. Describe the task and its success checks. Use the existing opt-in `npm run specialists -- policy dynamic "<task>"` or registered mode when the task benefits from routing.
2. The router reuses the Experience Engine ranker on catalog metadata. Eligible lead entries have `kind: skill`, `activation: manual`, and a `SKILL.md` entry point. Reference and held entries stay outside lead selection. A shortlist can be empty.
3. Start with the listed repository-relative instruction file that addresses a concrete need. Read another file only when a remaining need justifies it and the host permits access. Apply the instruction to an explicit action, artifact or check. Scripts and delegation still require their usual authorization.
4. Record skill selection, attempted loading, observed retrieval, observable application, the independently verified task outcome and demonstrated effectiveness separately. Use the task's acceptance checks to verify the artifact.

The lead policy is guidance. A host can deny a read and a client can abstain. Runtime access, task ownership, scheduling, recovery, specialist selection, and exact-SHA approval still use their existing components. The ranker can still suggest an irrelevant adjacent skill, such as the vulnerability-triage entry for the parcel fixture. The policy asks the agent to skip it. The experiment used a manually scoped allowlist of one primary file per assisted task.

| Routing fixture | Existing assisted shortlist | Corrected lead shortlist | Guidance bytes before / after |
| --- | --- | --- | ---: |
| Parcel boundary | `systematic-debugging`, `vulnerability-triage-brocards` | Same candidates, with explicit primary paths | 1,975 / 2,591 |
| Volunteer sign | `simplified-english`, `summarize-status` (reference) | `simplified-english` | 1,805 / 2,386 |
| Museum calendar | `content-calendar`, `para-memory-files` | Same candidates, with explicit primary paths | 1,823 / 2,439 |

The targeted regression covers eligible instruction paths and reference exclusion for both specialist routing modes, and an abstention case. The observed policy overhead is 581–616 UTF-8 bytes on these queries. This measurement excludes any instruction text read later.

## Matched trial

The [contract](../capabilities/foundation-007/contract.json) fixes task inputs, order, requested model (`gpt-6.2-sol`), low reasoning, and an 85-second per-process ceiling. A is ordinary execution, B uses the pinned baseline's adaptive policy, and C uses the corrected policy at routing commit `6df7116bf429039fe88edef9a1f7c9c39c1f3475`. The Windows CLI runs in a separate synthetic directory per cell with read-only policy and a single registry slot. There are no writer claims. Both assisted arms offer the same pre-reviewed primary file within a task. The arm order rotates by task. Model and reasoning are requested configuration values. The service does not expose an immutable model digest or exact reasoning budget.

The independent verifiers check parcel pricing and causes against executable boundary probes, the sign's operation order and language, and the calendar's goal, topic, owner, day and publication hold. Each accepts a known-good artifact and rejects deliberately wrong and absent artifacts.

| Evidence state | Required observation |
| --- | --- |
| Selection | The routing shortlist and the exact primary file staged for the fixture, if any. |
| Attempted loading | The host reports the standalone fixture reader command for that exact path. |
| Observed content retrieval | The host reports successful completion of that command and its full output matches the SHA-256 of the staged instruction bytes. Unrecognized command syntax, truncated output, and path mentions leave retrieval unverified. |
| Observable application | After confirmed retrieval and before the final answer, the parcel fixture records successful boundary commands with independently checked results for both the faulty threshold of 99 and the corrected threshold of 100. The sign and museum fixtures have no action witness and leave application unverified. |
| Verified task outcome | The independent artifact checks all pass and the host reports a normal completion. |
| Demonstrated effectiveness | The run remains `not-demonstrated`. A causal claim would require a valid matched comparison with independent evaluation. |

The reader and action witnesses rely on intact fixture files and the pinned host's trace. Trace formats or command forms outside the supported set can leave real actions unverified. These witnesses establish what the host reported. They provide no OS-level attestation or evidence that the selected instruction caused the action. The private report always marks learning promotion ineligible, and the registry receives only the independent outcome artifact for verification. The runner writes no Experience Engine events. Acceptance of an artifact therefore carries no verified learning about the skill.

| Archived run | Frozen artifact checks | Reads / observed applications | Input tokens (cached subset) | Output tokens | Child wall time |
| --- | ---: | ---: | ---: | ---: | ---: |
| Parcel A | 2/3 | 0 / 0 | 231,429 (187,264) | 322 | 21.9 s |
| Parcel B | 2/3 | 0 / 0 | 174,313 (137,728) | 310 | 18.4 s |
| Parcel C | 2/3 | 0 / 0 | 131,303 (94,592) | 360 | 18.5 s |
| Sign B | 3/4 | 0 / 0 | 86,667 (43,136) | 78 | 9.3 s |

All four archived runs had tool-denial evidence and zero successful tool commands. The ordinary arm also scanned the ambient host skill library, so its isolation failed. The four archived turns reported 623,712 input tokens, including 462,720 cached, 1,070 output tokens and 68.1 seconds of cumulative child-process wall time. No child delegation was observed. Separate child token metering and remaining provider quota were unavailable. Recorded registry admission was 340–628 ms, corrected parcel routing took 50 ms, and each archived run recorded zero retries. The operator stopped the series once the denial and context costs were established. Sign C was interrupted without a complete outcome and retains an unresolved registry attempt in the original evidence. No remaining cells were launched.

The frozen sign verifier incorrectly rejected the exact machine-label wording `Press START` and `Press STOP after the final cut.` The replay verifier now accepts that wording in a positive control. The [archived evidence](../capabilities/foundation-007/native-evidence.json) preserves the original score. Reclassification verified all four trace and all four stderr hashes. It classified each archived run as restricted and its outcome as unverified, with zero observed reads or applications. These runs cannot support the comparison or attribute the token differences to guidance.

The earlier [specialist pilot](specialist-pilot.md) found no quality advantage and reported higher input use with guidance for the paired case. CAP-ADAPTIVE-001's held pilot scored 40/40 on each of its solo, fixed and adaptive arms, with differing dispatch counts. FOUNDATION-007 makes no effectiveness promotion. The current evidence supports the narrower lead-routing contract.

## Reproduction

Run the local evidence and outcome controls plus the routing test from the candidate checkout. The controls cover path mentions, successful commands without retrieval, a real local fixture read, correct artifacts without application, structured denials with empty stderr, and ambiguous failures.

```sh
node capabilities/foundation-007/run.mjs --controls
node --test tests/specialists.test.mjs
```

To reclassify the historical archive offline, supply the private directory holding the original `.jsonl` and `.stderr` files. This command checks all pinned hashes before it emits derived JSON to stdout. It leaves the archive and frozen scores intact.

```sh
node capabilities/foundation-007/run.mjs --reclassify <private-native-directory>
```

To prepare a native replay, use an isolated, clean baseline checkout at the contract SHA and the pinned npm installation in both checkouts. Capture the baseline policy with the candidate's capture script. Use a supported host where a harmless fixture read succeeds under the read-only policy and the ordinary context is isolated. Write artifacts to a new private directory outside the checkout.

```sh
node capabilities/foundation-007/capture-baseline.mjs <baseline-checkout> <new-baseline-routes.json>
node capabilities/foundation-007/run.mjs <candidate-checkout> <baseline-routes.json> <codex-executable> <new-private-output-dir>
```

The runner recognizes explicit policy denials from stderr and from supported [Codex CLI 0.171.0 structured events](https://raw.githubusercontent.com/openai/codex/rust-v0.171.0/codex-rs/exec/src/exec_events.rs), including error messages and declined commands. It records unknown classifications for malformed, unexplained or conflicting evidence and stops the series. The registry represents an unknown failure as an interruption and retains a pointer to the private report. Ambient skill limits and the 60,000-token ceiling also stop the series. The ceiling is checked after each turn. The registry's exact-attempt stop confirmation still governs unresolved execution. The raw trace files stay local. The tracked evidence includes their hashes, task artifacts and summarized metrics.
