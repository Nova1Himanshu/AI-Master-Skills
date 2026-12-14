# Experience Engine reviewed learning

## Reviewed learning lifecycle

This workflow uses the existing project Experience Engine store and opt-in. It runs locally and requires neither native hooks nor a provider call. Use `npm run experience -- enable --project <checkout> --actor <id>` only with project consent.

| State | Entry and effect |
| --- | --- |
| Captured | A bounded observation with an outcome, scope, topic, proposed instructions and limitations. |
| Candidate | Nominated for review. Normalized duplicate instructions in an active record are rejected. |
| Validated | An independent human attests that pinned history and a passing regression support the lesson within its stated conditions. |
| Approved | An independent human explicitly approves the validated record. The engine checks the evidence again and requires a UTC review date within one year. |
| Superseded | An explicitly named predecessor and exact revision are replaced atomically. Its evidence and history remain available. |
| Rejected or withdrawn | Rejection ends a pending record. Independent withdrawal removes approved guidance from retrieval. Neither action revives another record. |

Use a JSON request file with `npm run experience -- learning-update --project <checkout> --actor <id> --input <request.json>`. Capture contains `action:"capture"`, `revision:null`, a new `id`, `topic`, `scope`, `outcome` (success, failure, partial or blocked), `title`, `summary`, `instructions` and `limitations`. IDs, topics and scopes are lowercase slugs. Every later request supplies `id`, the current integer `revision`, an `action` from `candidate/validated/approved/rejected/withdrawn`, and a `reason`.

Validation, approval and withdrawal require `confirmedHumanReview:true` and an actor distinct from the author. Validation requires `finding:"supported-engineering-lesson"`, `regressionPassed:true`, and an `evidence` array containing a `history` then a `regression` reference. Each reference has `role`, full `commit`, Git-relative `path`, and `sha256` of its exact Git blob. Use distinct regular source or evidence paths. The reviewer must inspect the history, reproduce or independently check the regression, and judge whether it supports the proposed guidance. A checksum detects changed bytes. The reviewer attestation supplies the semantic judgment. Self-report, inconclusive trials, unsupported application and artifact correctness alone are insufficient. The engine never executes evidence files. Historical traces stay at their original locations.

Approval adds `reviewBy:"YYYY-MM-DD"`. Within a project, scope and topic, only one approved record may exist. Potential contradictions under other topics require reviewer judgment. Revalidate by capturing a new ID. For identical guidance, pass `supersedes:{id,revision}` at nomination to identify the approved version being revalidated. At approval supply the current predecessor ID and revision whenever an approved predecessor exists. Expiry hides guidance from normal retrieval and leaves history and the supersession requirement intact. After a withdrawal, rollback requires a fresh review and approval.

```sh
npm run experience -- learning-find --project <checkout> --scope task-registry --query "writer relocation"
npm run experience -- learning-show --project <checkout> --scope task-registry --candidate <id>
npm run experience -- learning-history --project <checkout> --candidate <id>
```

Find matches words from the topic and title and returns up to three metadata results. Show loads exactly one approved, unexpired record for the named scope. History can inspect an individual inactive record for audit and recovery. In a task checkpoint or specialist handoff, pass the lesson ID, scope and revision alongside the query or decision. The receiving session opens the same opted-in project store and checks the current approval and applicability. Task state and approval remain in the task registry. Curated guidance requires explicit retrieval. Existing host hooks and legacy transfer candidates retain their earlier behavior.

### Local integrity and recovery

Curated records and legacy approvals share `.experience-store/collective/approved-lessons.json`. Every curated record has a lifecycle version and checksum. Mutations use one exclusive filesystem lock, an exact revision check, and a flushed replacement in the same filesystem. Contending clients receive a busy error and must reload state before retrying. Readers see a complete previous or new snapshot. A pinned-source check occurs during validation and approval. This is a local-filesystem design with cooperating clients and trusted local writers. Actor IDs and attestations are operator-provided, and checksums are not signatures. External file writes, shared network filesystems and power-loss durability are outside the guarantee. Consent and other existing project logs have their own write paths.

An interrupted writer can leave `approved-lessons.json.lock`, including an owner PID hint and an incomplete replacement. Confirm all project Experience Engine writers have stopped, inspect the current snapshot with the CLI, then remove only that lock directory and reload the record before retrying. A PID hint alone cannot confirm termination. A corrupt snapshot blocks reads and writes. Recover from a known-good local backup after reviewing the missing revisions. Project deletion removes its lessons and follows the existing consent/deletion workflow.

Snapshot size is capped at 16 MiB. Reads verify records and scan the snapshot; mutations serialize and rewrite it. Use a local, opted-in project at bounded size. Use the synthetic benchmark below to evaluate larger workloads before relying on the store for them. There is no automatic synchronization or publishing.

```sh
node capabilities/foundation-008/replay.mjs
node capabilities/foundation-008/benchmark.mjs
```

Replay needs the pinned Git history, including the held review commit. Its simulated reviewers operate in a temporary store and check pinned provenance and retrieval from fresh processes. It runs no native trials, performs no production approvals, and measures no causal effect on agent performance.
