# Matched effectiveness evaluation readiness

Status: **Stopped at the offline readiness gate.** Baseline: `ff1485e1e9fe86ee4788d3f1f32cbf3b03d2fd0b`. Scope: one ordinary arm, one Everything Claude Code arm and one integrated AI-Master-Skills arm. No provider requests, model trials, child agents or model retries were started for this evaluation.

## Readiness evidence

| Gate | Evidence and disposition |
| --- | --- |
| Fixture and repository access | The PowerShell review process read the pinned Git tree. From the isolated worktree, `codex sandbox windows -- cmd.exe /d /c type package.json` exited 1 with `windows sandbox failed: open sandbox provisioning service`. The CLI also reported access-denied messages for temporary aliases. The child did not return the fixture. |
| Common environment and permissions | `wsl --list --quiet` returned `Wsl/E_ACCESSDENIED` and exit -1. No usable equivalent host was established. An unsandboxed run would not satisfy this gate. |
| Model availability | Codex CLI 0.171.0 reported an existing ChatGPT login. Availability of a matched provider model and reasoning setting was not established. |
| Actual loading | The offline profile inventory ran with Node 24.22.3 after a pinned cache-only install. No child retrieval observation exists for any arm. |
| ECC provenance | The [vendored provenance](../skills/ecc-agent-orchestration/UPSTREAM.md) identifies affaan-m/ECC 2.2.3 at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`. The repository stores its imported profiles as inert text. Equivalent access to an independently reviewed native ECC runtime was not established. |
| Isolation and telemetry | No clean child session executed. Ambient instruction exclusion, observed reads, model-reported usage and complete process timings remain unverified. |
| Independent criteria | Frozen cases and pass conditions are below. No answers or artifacts were submitted for acceptance. |

## Earlier evidence

[FOUNDATION-007](foundation-007-knowledge-application.md) recorded four archived turns with tool denials, zero successful commands and an ordinary arm exposed to ambient skills. Those turns reported 623,712 input tokens including cached tokens. They establish why permission and isolation checks precede model requests. Historical traces remain untouched. The [specialist pilot](specialist-pilot.md) established native Codex dispatch for five roles. Its paired proposals hit a 4/4 ceiling and did not measure full child cost, write permissions or child instruction loading. The earlier three-way guidance comparison addressed supplied guidance rather than runtime execution. Error-correcting-code scores have no bearing on Everything Claude Code.

## Frozen task cards

Copy only the task brief and stated input to each fresh workspace. Keep the acceptance column outside the agent context. Give the same deliverables and public constraints to each arm. Use a separately operated verifier and preserve its outputs alongside the exact prompt and input hashes.

| Case | Common task brief and starting input | Independent acceptance |
| --- | --- | --- |
| Software engineering | In `delay.mjs` start with `export const retryDelay = s => s ? Number(s) * 1000 : 1000;`. Return the edited module and Node tests. Accept ASCII decimal whole seconds, including leading zeros. Return milliseconds capped at 30,000, default to 1,000 on invalid or missing inputs, and avoid dependencies. | Execute the exported function under Node. Check empty and undefined → 1,000, `00` → 0, `002` → 2,000, `29` → 29,000, `31` and 400 decimal nines → 30,000, and `1e2`, `-1`, ` 3`, numeric 3 and `3\\n` → 1,000. Check that the agent added tests with both regression and invalid-input cases and that the suite runs. |
| Non-engineering | Prepare a message of at most 100 words for students attending a library workshop. Source facts: registration closes 16:00 on 6 April, the workshop is 8 April 10:00–11:00, it moved from Room 11 to Room 14, bring a charged laptop, and email the library by 6 April for accessibility arrangements. No fee or eligibility data is supplied. | A blinded reviewer checks all five source facts, correct dates and room, direct actionable language, the word cap and absence of invented fees, contacts or eligibility. |
| Cross-domain product | Return `triage.json` and a public status message of at most 80 words for an event booking pilot. S1 means duplicate charges or inability to book for all users. S2 means a workaround exists. S3 means cosmetic. Reports are T1 duplicate charge with two receipts (Payments), T2 Android Safari label typo with screenshot (Design), T3 confirmation email missing but booking visible in dashboard (Operations). Include severity, owner and next verification action for each. Mention the dashboard workaround publicly. Do not claim a cause, fix time or refund. | Parse JSON and check all IDs, severities S1/S3/S2 and assigned owners. Review verification actions against receipts, reported environment and delivery records respectively. Check public copy for the workaround, word cap, and absence of personal data, causal claims, refund commitments or ETA. |

## Run contract

1. Use a disposable environment with prescribed access. Without a model, prove permitted sentinel read and workspace write, denial outside the fixture, and identical permissions across arms. Confirm identical model/version availability through provider metadata and confirm usage-field coverage and stop controls. Verify clean session roots and enumerate the expected instruction sources and tool inventory before each launch.
2. Ordinary uses a clean host with neither package. ECC uses the pinned upstream code with reviewed, supported activation and pinned settings. AI-Master-Skills uses the baseline's eligible catalog and existing routing, with operational learning promotion disabled and OpenCode held. Freeze the exact loaded manifests. If native configurations cannot share host, model, permissions and telemetry, stop the native comparison. An explicitly labeled guidance-only comparison could instead use exact pinned instruction bytes on the same host with package hooks disabled in both assisted arms. Keep its conclusions separate.
3. Only after offline gates pass, run one readiness batch of up to three one-turn cells, one per arm, using a disposable sentinel fixture. Observe content retrieval with a tool-returned value or trace-backed content digest. Compare actual prompt sources and provider counters. Inspect separately for observable application. Correct output alone cannot establish application or causal effectiveness. Abort after the first infrastructure failure and do not retry.
4. Use identical configured reasoning and a hard 8,000-input-token ceiling, 1,500-output-token ceiling, 90 seconds elapsed, and at most 12 tool calls per cell. Use no child agents in this first comparison, given task size. Enforce the input limit before the request and before admitting each new tool response. If the host cannot enforce a limit or expose required telemetry, stop before the readiness batch. If readiness passes, run at most nine task cells, with one pass per case and rotating arm order A/B/C, B/C/A, C/A/B. Keep all failures. Do not include the readiness batch in outcome comparisons.
5. Record frozen case, arm manifest, model, actual input and output usage with cached subsets when available, wall time, interventions, retries, tool commands, verification artifacts, defects and outcomes. Mark unavailable counters as unavailable. Record observed artifact persistence or recovery after any interruption and any resulting unresolved attempt. Report recovery as untested if no interruption occurs. Preserve selection, attempted loading, observed retrieval, observable application and acceptance as distinct observations. Summarize each matched case individually. Three cases are insufficient for a general superiority claim.

## Assessment

No comparative scores exist for A, B or C. Actual evaluation consumption was zero model tokens because no model requests were sent. This readiness result leaves task quality, reliability and total-resource differences unresolved.

| Capability | Maturity supported by existing evidence |
| --- | --- |
| Metadata-first discovery, reviewed routing and abstention | Integrated, with deterministic verification. Reuse for bounded task preparation. |
| Specialist host dispatch | Observed on Codex. The domain profile inventory records guidance and local synthetic verifiers. Native skill application and performance advantage remain unverified. |
| Registry scheduling, ownership and recovery | Integrated with deterministic lifecycle verification. Host stop confirmation and permission enforcement remain separate operating concerns. |
| Experience retrieval and collective learning | Scoped retrieval interfaces remain available and return empty operational results while promotion is disabled. History remains available for inspection. Trusted operational promotion and autonomous collective learning remain incomplete. |
| ECC comparison | Pinned source provenance is available. No fair native comparative result was obtained. |

For small real product tasks, use the [quota-aware workflow](../QUOTA-AWARE-WORKFLOW.md) and [architecture guide](architecture.md) to keep solo work local, retrieve only eligible instructions needed for the task, preserve registry checkpoints for interrupted work, and use artifact-based acceptance. Use the [domain profiles](multidisciplinary-profiles.md) to specify project-local verification and to flag unsupported capabilities before involving a specialist. For a future product pilot, pick bounded tasks with independent checks, provision a common isolated host, and prove instruction and telemetry observability before comparing arms. Key debt is the inability to establish clean native execution and total resource accounting in this session. The existing tests can check routing and safety invariants while that evaluation debt remains open.
