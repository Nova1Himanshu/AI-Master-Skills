# Experience Engine learning lifecycle

## Trust boundary and promotion invariant

Operational promotion is disabled. The Experience CLI and the earlier collective approval API can neither validate nor approve operational guidance. The task registry's exact-SHA gate binds coordinator-attested owner approval to a Git candidate and target. Its actor strings are supplied by clients and do not authenticate a reviewer or authorize a lesson. Experience actor names are similarly unverified labels, even when hashed. A process can present several names. A boolean confirmation or a matching hash cannot establish independence.

Operational promotion would require an authorization boundary that can establish reviewer authority and independence from the author. A review must bind the exact project, applicability scope, lesson ID and revision, full lesson digest, and digest of the complete evidence package. That package must identify the actual verification procedure and version, its execution and subject, the outcome, and relevant pinned inputs and outputs. The reviewer must establish that the procedure ran successfully and supports the particular lesson within its stated scope. Changed bindings, stale revisions, and reused authorizations must fail before any state change. Content hashes establish which bytes were reviewed. They cannot establish that a regression ran, passed, or tested the stated claim. Missing, unrelated, failed, inconclusive and simulated evidence is ineligible.

## Capture, history and experimental replay

With project consent, the CLI accepts capture, nomination and rejection. Capture includes a new slug ID, null revision, topic, scope, outcome, title, summary, instructions and limitations. Later updates require the exact revision, ID, action and a reason. Normalized duplicate pending instructions within a scope are rejected. Existing history, evidence, revision seals and terminal states remain readable by ID under the opted-in project. Previously approved records are archival. Existing hook and specialist project observations still use their project-local paths. The task registry retains ownership, checkpoints and Git-integration approvals.

```sh
npm run experience -- learning-update --project <checkout> --actor <label> --input <request.json>
npm run experience -- learning-history --project <checkout> --candidate <id>
npm run experience -- learning-find --project <checkout> --scope task-registry --query "writer relocation"
npm run experience -- learning-show --project <checkout> --scope task-registry --candidate <id>
```

Find and show retain their scoped interfaces and return empty results while operational promotion is disabled. History is for inspection and can be cited as historical evidence in handoffs. It conveys no operational approval. The previous collective hook path excludes archived guidance.

The research harness calls a separate replay interface with a separate snapshot. Replay records label the historical procedure and simulated result explicitly and bind validation to the candidate seal. Simulated approvals require the exact validation seal, mutually exclusive topic/scope approvals, and a UTC review date. Supersession retains the predecessor's history, and withdrawal and expiry remove it from research retrieval. Replay returns up to three scoped metadata records, with full instructions obtained separately. Copying a replay snapshot to the operational path or restoring pre-upgrade data cannot make either eligible. Replaying pinned files checks integrity and transfer mechanics. It does not run those files or establish semantic relevance, reviewer identity, or effectiveness.

## Local recovery and migration

The existing JSON snapshots hold all lesson data. The separate `writer.sqlite` file uses the same built-in Node SQLite facility as the task registry and adds no data schema or dependency. It holds an OS-managed write reservation around the whole read, validation, revision check and replacement. A transaction on the same lock serializes operational and research writers. Closing the handle, including at process termination, releases the lock. An interrupted temporary file is replaced by the next cooperating writer under the lock. Readers see a complete previous or new snapshot. A corrupt snapshot blocks writes and history reads. Use Node 22.13 or later for unflagged SQLite, with 22.22 and 24.22 as verification runtimes.

Stop all earlier Engine versions before upgrading. Earlier versions use a separate directory lock and would bypass the new writer protocol. If `approved-lessons.json.lock` exists, new writers fail closed. There is no Engine command to remove it. A trusted local administrator must establish that the earlier writer and any clients running the older protocol have stopped before handling an orphaned lock offline. A stored PID alone is insufficient. Existing JSON is read in place, so there is no conversion and the original evidence remains untouched. Avoid concurrently running versions that use different writer protocols.

The lock applies to cooperating clients on local Windows and Linux filesystems. It does not fence external processes that replace paths, ignore the lock, run older code, or modify evidence. Network filesystems and power-loss durability are outside the verified envelope. For backup or restoration, quiesce all writers, validate the snapshots and their provenance, then restore the applicable JSON files. Leave the live lock database alone. A missing or corrupt backup cannot authorize operational promotion. Consent and other project logs retain their own maintenance boundaries.

## Scalability

Each snapshot retains the 16 MiB cap. Reads verify and linearly scan records. Each update serializes and rewrites the entire affected snapshot while holding the shared writer lock. The prior benchmark measured the same JSON scanning and replacement model with the original lock protocol; its timings do not measure the SQLite reservation or the extra verification metadata. The replay and benchmark are available for deterministic, local investigation.

```sh
node capabilities/foundation-008/replay.mjs
node capabilities/foundation-008/benchmark.mjs
```
