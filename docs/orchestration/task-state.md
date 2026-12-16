# Project task state and recovery

The CAP coordinator uses one SQLite registry per project. It is the authoritative record for task ownership, checkpoints, Git lineage, verification references, and integration decisions. The optional [resource-aware workflow](coordination.md) stores agent profiles and execution summaries in the same registry. The [CAP workflow](../cap-orchestration-001.md) owns dispatch and review. [Specialist handovers](../specialist-pilot.md) can be rendered from the registry. The legacy JSON handover helpers remain available for prior callers. The [Experience Engine](../experience-engine-beta.md) retains its separate opt-in learning data and is neither a task store nor a backup source.

## Set up and operate

Use Git and Node 22.22 or newer with built-in `node:sqlite` enabled. The registry uses `DatabaseSync`, STRICT tables, SQLite JSON functions, and partial expression indexes. No npm database driver is required. Node 22 may emit an experimental SQLite warning. Choose a private location on a local disk outside source worktrees. All agents on that machine must use the same database path. Concurrent access by local processes is supported. Synchronizing live database files across machines or using a network filesystem is outside the supported boundary.

```text
node scripts/task-state.mjs init DATABASE
node scripts/task-state.mjs create DATABASE task.json
node scripts/task-state.mjs show DATABASE TASK_ID
node scripts/task-state.mjs list DATABASE
node scripts/task-state.mjs claim DATABASE TASK_ID claim.json
node scripts/task-state.mjs checkpoint DATABASE TASK_ID checkpoint.json
node scripts/task-state.mjs verify DATABASE TASK_ID verification.json
node scripts/task-state.mjs return DATABASE TASK_ID return.json
node scripts/task-state.mjs approve DATABASE TASK_ID approval.json
node scripts/task-state.mjs doctor DATABASE TASK_ID
node scripts/specialists.mjs resume DATABASE TASK_ID
```

Commands return JSON on stdout. Invalid input, conflicting ownership, and stale revisions fail with a nonzero exit. Doctor also returns nonzero for an expired lease or an inconsistent checkout. Use its result before resuming work. Keep source files and evidence in their approved locations.

### Record fields

| Input | Shape |
| --- | --- |
| Task | `id`, short sanitized `objective`, `coordinator`, required `capability`, `dependencies` (existing IDs), local absolute `repository` and `worktree`, full local `branch` ref, full `baseline` SHA, and repo-relative owned `paths` (empty for read-only coordination). Git identities use the real common Git directory and real checkout root. |
| Claim | `revision` from show or resume, `agent`, matching `capability`, `leaseMs` (1,000–3,600,000), and `previousStopped` (normally false). |
| Checkpoint | `revision`, `agent`, `attempt`, `status` (`running`, `blocked`, or `ready-for-review`), `leaseMs` (renewal while running; use 0 otherwise), `candidate` (full SHA or null), and `checkpoint` with short string arrays `completed`, `remaining`, `blockers`, `nextAction` (string or null), and `evidence`. |
| Evidence entry | Short `check` ID, exact `commit` SHA, `exitCode`, relative `artifact` reference, and SHA-256 in `sha256`. Artifact bytes stay outside the database. Review requires passing evidence for a clean candidate checkout, no remaining work and no blockers. |
| Verify | `revision`, `coordinator`, and exact `candidate`. Perform CAP review and independently check the referenced evidence first. The registry checks the structure and Git state. |
| Return | `revision`, `coordinator`, `disposition` (`retain` or `release`), `previousStopped: true`, short `reason`, and short `nextAction`. |
| Record approval | `revision`, `coordinator`, approving `owner`, exact `candidate`, full `targetRef`, full expected `targetSha`, and an opaque `decision` reference. Null approval in a task means pending. Record approval only after the owner explicitly grants it for the exact pair. |

Use short summaries and opaque identifiers. Extra fields and common credential patterns are rejected. Plaintext task summaries can still contain sensitive material that a pattern check misses. Review task inputs and export contents before sharing. Keep transcripts, environment variables, command outputs, remote URLs, and credentials out of records. The local paths in an export may identify the machine or account.

## Interruptions and concurrency

For scheduled tasks, follow the [execution lifecycle](coordination.md#run-and-recover), including explicit attempt-bound stop confirmation. The legacy manual claim workflow below uses the existing coordinator attestation.

Save a checkpoint after each meaningful unit of work. When quota is exhausted, record the blocker and next action, stop the old execution, and checkpoint as `blocked`. A compatible agent can claim it and read the latest checkpoint. Running checkpoints renew the lease. After a crash, wait until the lease expires, use `doctor` to inspect the checkout, reconcile the old native process and any child work, and only then claim with `previousStopped: true`. This is a coordinator attestation. An expired lease cannot stop a process or fence its direct Git and filesystem access.

**One-writer invariant.** In a single local registry, at most one active writer may hold a physical checkout or a branch in a physical Git common directory. Branch comparison is case-insensitive on both hosts. Creation resolves the Git paths and queues work. Claim, reassignment and a return from verified with `retain` must acquire or revalidate the reservation in the same SQLite write transaction that records the new ownership. Running, expired, blocked and review-ready tasks keep their reservations. Verification and an explicit coordinator release end a reservation. Both require recorded termination first for scheduled tasks. Read-only tasks hold no writer reservation.

A live binding requires the recorded canonical checkout path, canonical Git common directory and exact symbolic branch to agree with Git. The registry also checks the device, directory file ID and creation timestamp on both directories. These checks detect stale Git bindings even if the directory shells survive, as well as directory replacement. Junctions and symlinks resolve to their canonical targets. Linked worktrees with distinct branches can share a common directory. Independent clones have separate physical identities even when their commits and remotes match.

An unresolved active reservation blocks new writer grants throughout the registry. The grant checks active records after staging the update and before committing it. Grant time grows with the active writer count. A contending update that exceeds SQLite’s busy timeout can re-read the task and retry. Doctor and other ownership checks use the same Git binding and directory validation. A blocker checkpoint can still be saved when the checkout is unavailable. Restore preserves unresolved holds and checks for conflicting reservations before committing records. A stored directory identity is local evidence and cannot authorize adoption of a relocated checkout or another machine’s checkout.

The trust boundary is one registry on a local filesystem, trusted Git installations and configuration, and agents and coordinators cooperating through the registry. A blocked manual checkpoint is a cooperative handoff. A blocked scheduled checkpoint preserves the capacity charge until the coordinator records termination. An expired lease keeps its reservation until the previous execution and its children are stopped and the coordinator attests to that. Registry revisions and attempts fence stale registry updates. The registry cannot revoke a process’s direct access to files or enforce the declared task paths.

SQLite serializes registry writers. Git and filesystem observations cannot join that transaction. Directory identities are sampled before and after reading the Git binding, and the grant rechecks the proposed owner immediately before commit. An out-of-band change can still occur after any observation, or disappear between samples. Equivalent Git metadata recreated in place can be indistinguishable. Stop dispatch and affected processes before moving or replacing checkout resources, and use the registry and host permissions together. For authorized integration, use CAP’s expected-tip Git operation and recheck the target at the actual write.

A coordinator can return work from review, verification, a blocked task or an expired assignment after confirming that the previous execution and its children have stopped. Use `retain` to preserve the hold. If the original binding can be restored, run `doctor` before resuming. For a permanent move or an unproven identity, use `release` and create a successor at the new location, referencing the released task in its handover. Release requires the recorded revision and coordinator, and preserves source files and task history even when paths fail to resolve. A verified task with a started dependent requires a separate correction task.

Returning work retains progress and archives the prior assignee, attempt, checkpoint, candidate, evidence, and approval in `reviewHistory`. The current candidate, evidence, and approval are cleared. Correction needs a fresh clean candidate, passing evidence, and coordinator verification. Any integration then needs a fresh owner decision. Revisions fence stale requests. When retaining an already verified task, an intervening writer can cause the transaction to fail and keep the previous records intact.

SQLite provides process-crash recovery on a local filesystem. Each task is schema-validated and checksummed on read. Export and restore check SQLite integrity and validate the full record graph. A corrupt record fails closed. The seal detects accidental damage and supplies no authentication. Treat process identities, evidence quality, and claimed approval as inputs from trusted coordinators under existing OS and host permissions.

## Schema compatibility

The current SQLite schema and export format are version 5. Open checks the application ID, schema version, and exact table and index definitions, including the charged-attempt index. Missing or changed definitions stop startup. To upgrade v1–v4, stop dispatch and close older clients. Export with the old tool, initialize an empty v5 database, and restore the export. Version 3 and 4 writer identities remain valid at their original live binding. Version 1 and 2 active writer reservations lack local identities and require explicit reconciliation.

A v4 export had no persistent stop state. Migration treats the latest scheduled attempt as unresolved, including at review or verification, unless the task was explicitly released. Previous attempts keep their historical stop attestations. Verification evidence and exact-SHA approval records are preserved. A migrated verified dependency requires stop confirmation before new dependents can start, and a migrated verified writer with no proven stop blocks new writer grants until reconciled.

Verify task counts, active bindings and unresolved attempts before switching clients. Retain the original database as a backup. Once v5 starts dispatching, rolling back to the old copy would lose newer task state.

Task checkpoints can point to approved Experience Engine guidance by scope, lesson ID and revision. Use the [reviewed learning workflow](../experience-learning-lifecycle.md) to check current applicability and approval in a fresh session.

## Backup and restoration

Redirect `node scripts/task-state.mjs export DATABASE` to a new UTF-8 file and keep it in a private backup location. Restore into a newly initialized, empty database with `node scripts/task-state.mjs restore NEW_DATABASE BACKUP.json`. Suspend dispatch and use only one registry. Check the restored task count and run `doctor` on active tasks before switching. Restore rejects conflicting reservations atomically using recorded keys, available canonical paths and local directory identities. It preserves unresolved executions, writer reservations and their recorded paths. A restored writer whose original location or identity changed blocks new writer assignments until the coordinator reconciles it. Never restore a snapshot alongside a registry that is still dispatching tasks.

The export contains task metadata, checkpoint and evidence references, and any registered agent and execution records. It captures both tables in one read transaction. Use a separate Git/source backup for commits, worktrees and uncommitted changes, and a separate evidence backup for referenced artifacts. Retain the last good export. A partial export fails the integrity check.

Run `npm run task:benchmark` for synthetic registry and concurrent checkpoint measurements. The full workload also measures catalog discovery, claim latency, lock contention and crash recovery. The regression suite runs interruption and concurrent-write fixtures on both platforms. [Benchmark commands and measured limits](scalability.md)
