# Project task state and recovery

The CAP coordinator uses one SQLite registry per project. It is the authoritative record for task ownership, checkpoints, Git lineage, verification references, and integration decisions. The [CAP workflow](../cap-orchestration-001.md) owns dispatch and review. [Specialist handovers](../specialist-pilot.md) can be rendered from the registry. The legacy JSON handover helpers remain available for prior callers. The [Experience Engine](../experience-engine-beta.md) retains its separate opt-in learning data and is neither a task store nor a backup source.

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

Save a checkpoint after each meaningful unit of work. When quota is exhausted, record the blocker and next action, stop the old execution, and checkpoint as `blocked`. A compatible agent can claim it and read the latest checkpoint. Running checkpoints renew the lease. After a crash, wait until the lease expires, use `doctor` to inspect the checkout, reconcile the old native process and any child work, and only then claim with `previousStopped: true`. This is a coordinator attestation. An expired lease cannot stop a process or fence its direct Git and filesystem access.

Every mutation checks the task revision inside a SQLite transaction. The attempt and assignee fence checkpoints from an old execution. One writer task may reserve a checkout or repository branch at a time, including while blocked, stale, or awaiting review. Separate writers need separate branches and worktrees. A blocked reservation protects unfinished files until the task is resumed. Git inspection reports missing directories, branch drift, invalid commits, and dirty worktree status. Nothing resets a branch, cleans a worktree, launches a host, or applies an integration. For an authorized integration, use CAP’s expected-tip Git operation and recheck the target at the actual write.

A coordinator can return work from review, verification, a blocked task, or an expired running assignment after confirming that the previous execution and its children have stopped. Use `retain` to keep the writer reservation while a compatible agent corrects the task. Use `release` to end the task and make the checkout available to a new task. The command works when the checkout has moved, changed branch, or become dirty. It makes no source changes. Reconcile the checkout before claiming again. A verified task with a started dependent requires a separate correction task to preserve the existing dependency record.

Returning work retains progress and archives the prior assignee, attempt, checkpoint, candidate, evidence, and approval in `reviewHistory`. The current candidate, evidence, and approval are cleared. Correction needs a fresh clean candidate, passing evidence, and coordinator verification. Any integration then needs a fresh owner decision. Revisions fence stale requests. When retaining an already verified task, an intervening writer can cause the transaction to fail and keep the previous records intact.

SQLite provides process-crash recovery on a local filesystem. Each task is schema-validated and checksummed on read. Export and restore check SQLite integrity and validate the full record graph. A corrupt record fails closed. The seal detects accidental damage and supplies no authentication. Treat process identities, evidence quality, and claimed approval as inputs from trusted coordinators under existing OS and host permissions.

## Schema compatibility

The current SQLite schema is version 2. Open checks the application ID, schema version, and exact table and writer-index definitions. Missing or changed definitions cause the registry to stop. The CLI has no in-place migration or schema repair. To upgrade a v1 database, export with the v1 tool and restore the v1 JSON into a newly initialized v2 database. Retain the original. Use a known-good export to recover from database corruption.

## Backup and restoration

Redirect `node scripts/task-state.mjs export DATABASE` to a new UTF-8 file and keep it in a private backup location. To verify and restore, initialize a new empty database and run `node scripts/task-state.mjs restore NEW_DATABASE BACKUP.json`. A restore into populated state is refused. Keep the original database until you've checked the restored task count and run `doctor` on active tasks. Reconcile running assignments before resuming. Restore resolves every recorded repository and checkout with Git and the filesystem, using the same identity resolution as creation and claim. A missing checkout or a conflicting reservation after normalization aborts the restore as a unit. Recreate unavailable checkout paths before retrying. Restore checks Git identity, while claim and doctor also check branch and commit lineage. Checkpoint, verification, and approval inspect Git as required by their transitions. Git inspection is point-in-time and the coordinator remains responsible for direct filesystem and Git writes.

The export contains task metadata and checkpoint/evidence references. Use a separate Git/source backup for commits, worktrees and uncommitted changes, and a separate evidence backup for referenced artifacts. Retain the last good export. A partial export fails the integrity check.

Run `npm run task:benchmark` for deterministic restore, list, export and concurrent checkpoint measurements. The benchmark uses synthetic task records and local worker processes without LLM calls. The CI suite runs the interruption and concurrent-write fixtures on both platforms.
