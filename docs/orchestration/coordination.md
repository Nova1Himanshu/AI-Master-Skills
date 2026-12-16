# Resource-aware coordination

The task registry stores agent profiles and execution history. The CAP coordinator owns the inventory, confirms that native executions and their children have stopped, and dispatches selected work through the host. The scheduler returns a decision after committing the claim. A `deterministic` decision means the coordinator can run the tool locally without delegating to a model.

## Configure agents and tasks

Use a private local registry with Node 22.22 or newer. Follow the [v5 migration](task-state.md#schema-compatibility) before switching existing clients.

```text
node scripts/task-state.mjs agent-put DATABASE agent.json
node scripts/task-state.mjs agents DATABASE
node scripts/task-state.mjs create DATABASE task.json
node scripts/task-state.mjs schedule DATABASE TASK_ID schedule.json
node scripts/task-state.mjs checkpoint DATABASE TASK_ID checkpoint.json
node scripts/task-state.mjs stop DATABASE TASK_ID stop.json
node scripts/specialists.mjs resume DATABASE TASK_ID
```

An `agent-put` input is a full profile with the last read `revision`, or `null` to register a new ID. Use one lowercase ID per actual executor. The inventory has room for 128 profiles.

```json
{
  "id": "catalog-validator",
  "revision": null,
  "host": "local",
  "kind": "tool",
  "trusted": false,
  "capabilities": ["catalog-validation"],
  "permissions": ["read"],
  "verification": {"passed": 3, "failed": 0, "reference": "catalog-fixture"},
  "limitations": ["Offline metadata checks only"],
  "status": "available",
  "quota": null,
  "cost": "low",
  "slots": 1
}
```

- Supported host and kind combinations are `local/tool`, `codex/agent` and `codex/codex`. Use `codex/codex` for the trusted lead pool. An explicit permission declaration records available host access. Host controls enforce it. This workflow supports `read` and `write`.
- Status is `available`, `busy`, `unavailable`, `quota-exhausted` or `restricted`. Only available agents may receive new work. `slots` is 1–4 and counts against the registry's lower overall cap. Unresolved attempts occupy their slots until the coordinator records termination.
- `quota: null` means unknown. A real report uses `remaining`, `unit` (`requests` or `tokens`) and `reportedAt` (Unix milliseconds). A reported zero blocks assignment. A nonzero observation is point-in-time data. Refresh it after provider changes. The registry does not contact a provider or deduct tokens from a reported balance.
- `verification` records coordinator-reviewed pass/fail counts and an opaque evidence reference. Use zero counts and a null reference if there is no history. `cost` is an operator classification (`low`, `standard`, `high` or `unknown`). Keep `limitations` compact and encode hard eligibility constraints in capabilities, permissions and status.

Add `"scheduling":{"class":"routine","permissions":[]}` to the normal task specification to opt in. Supported classes are `routine`, `complex`, `critical`, `security` and `architecture`. Use the task capability to name the required skill. All scheduled work requires read access. A task with owned paths also requires write access. Opted-in tasks must use `schedule`. Existing tasks use the same direct `claim` interface and ownership checks.

The selector prefers deterministic tools for routine work, then the configured lower-cost pool. Complex work ranks eligible agents by verified reliability. Critical infrastructure, security, architecture and two recorded implementation failures route to a trusted Codex lead with passing verification history. Workload and stable IDs break ties. The decision includes the selected ID, host, route and observed quota. Ineligible work stays queued or blocked.

## Run and recover

A scheduled claim creates an `unresolved` execution attempt, identified by task ID, its one-based attempt number and a unique execution ID. The attempt occupies one global and one agent slot through checkpoint failures, lease expiration, review handoff, and coordinator crashes. Profile status changes and a restart leave the charge intact. Only the recorded coordinator can change it to `stopped`, after confirming that the exact execution and any children have exited, or that dispatch never started. If the coordinator cannot establish either fact, the charge remains.

Use `doctor` or `show` to reconcile the task. Submit `stop` with the current `revision`, the recorded `coordinator`, the exact `attempt` and `executionId` (shown as `execution.id` by `doctor`), and `previousStopped: true`. A duplicate confirmation or a confirmation for a superseded attempt fails, including when an older backup reuses the task revision and attempt number. When stopping a running task, the registry fences old checkpoints, stores a blocker while preserving progress, and records `interrupted` unless the coordinator supplies a different supported `failure`. A blocked task keeps its checkpoint, and a review-ready task keeps its passing evidence. Verification requires recorded termination. Stopping frees scheduling slots. Verification or an explicit coordinator release frees the writer reservation.

Supply the current task `revision`, coordinator, `leaseMs` and explicit `previousStopped` when scheduling. For a blocked task use `previousStopped: true` after recording `stop`. The new assignment keeps the last checkpoint and receives a new attempt number.

An optional checkpoint `report` contains `failure` and `usage`. Use a null failure while running or ready for review. A cooperative blocked checkpoint requires one of `quota-exhausted`, `provider-unavailable`, `restricted`, `interrupted`, `stalled` or `implementation-failure`. The first three outcomes update agent eligibility in the same transaction as the failure record. Re-enable the profile through a fresh `agent-put` after confirming availability. A coordinator can classify a rejected attempt that has no recorded failure through `return`, or a running attempt through `stop`, by supplying `failure`. Follow the existing rules for releasing or retaining writer ownership and refreshing candidate evidence and approval.

Report cumulative usage per attempt. Each meter uses `{"source":"measured","value":12}` or `"source":"estimated"`. An absent meter is unavailable. Meters are `inputTokens`, `outputTokens`, `childInputTokens`, `childOutputTokens`, `executionMs`, `retries` and `humanInterventions`. Keep parent and child measurements separately attributable. Repeated checkpoints update the same attempt without summing cumulative reports. Measured counters cannot be reduced or overwritten by estimates. The registry records successful SQLite retries separately as `storageRetries`. Existing checkpoints and candidate evidence record completed work and verification. At 128 attempts, reconcile and release the task before creating a successor.

## Backpressure and boundaries

Each scheduling command considers one explicitly named task. The hard limits are four charged attempts and four active writer reservations across scheduled calls. A request may tighten them with `"limits":{"running":2,"writers":1}`. Cooperating coordinators should use the same configured limits. The JSON key for the execution limit remains `running`. It counts all unresolved scheduled attempts and running manual assignments. Writer counts include blocked and review-ready holds. Manual claims remain available for unscheduled tasks and can exceed the scheduling limits, so keep those clients within the same operating budget.

The charged-attempt index bounds task reads during admission. The registry reads availability and applies backpressure under the same write transaction as the ownership grant. Git checks remain inside the existing grant path, including final revalidation. The limits are conservative given the [FOUNDATION-005 measurements](scalability.md#operating-envelope), particularly Windows contention with 50 writers. Expect serialized writes and linear Git checks over live writer reservations.

The CLI retries a refused `BEGIN IMMEDIATE` once after 50 ms for `schedule` and `checkpoint`. It keeps the original input, revision and attempt. A stale revision, ownership conflict or failure after the transaction begins requires an explicit coordinator decision. Reconcile ambiguous completion by re-reading the record. Each acquisition still has SQLite's existing five-second busy timeout.

These are local coordination guarantees for one database and cooperating clients. Registry profiles and termination confirmations are trusted operator reports within the existing OS and host permission boundary. The registry neither launches nor forcibly stops native processes. OpenCode has no eligible profile type. The regression tests use simulated agents and real local SQLite, Git and child processes for contention and termination. Native quotas, host execution and permission enforcement require separate host evidence.
