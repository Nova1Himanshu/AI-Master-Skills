# Orchestration run brief

For new runs, keep authoritative assignment, checkpoint, verification and integration state in the [project task registry](task-state.md). Use this template for the run brief or for reading historical ledgers. Keep filled briefs private and omit credentials and tokens.

## Run

| Field | Record |
| --- | --- |
| Run ID and coordinator task ID | |
| Objective and completion criteria | |
| Verified base commit SHA and how it was verified | |
| Intended repository and target branch or ref | |
| Integration worktree path, local branch, and current commit SHA | |
| Explicitly allowed resources and actions | |

List each permitted worktree or folder, repository, tool, and external source or service in the last row. Record any restrictions on access or actions there.

## Assignments

Copy the row for each assignment. Use full commit SHAs. Leave the reviewer's owned paths cell empty.

| Assignment ID and objective | Depends on assignment IDs | Agent or task ID | Owned paths | Chosen skill paths | Base SHA | Candidate SHA | Worktree path and branch | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | queued |

| Status | When to use it |
| --- | --- |
| queued | The assignment is recorded and has yet to start. |
| running | The assignee is actively working. |
| blocked | An unmet dependency or failure prevents progress. Record the cause and the action needed. |
| ready for review | The owner returned the candidate and evidence. |
| verified | The applicable checks and independent review support the exact candidate. |
| integrated | The coordinator incorporated the verified change. Record the resulting integration SHA. |

## Owner returns and command evidence

Copy the first table per owner return and add one row to the second table per check. Record a missing result as `not run` or `unavailable` and explain it under limitations.

| Assignment ID | Returned commit SHA | Paths changed | Limitations or blocker |
| --- | --- | --- | --- |
| | | | |

| Assignment ID and checked SHA | Command and working directory | Exit code | Result | Artifact or output reference |
| --- | --- | --- | --- | --- |
| | | | | |

## Independent review

Record the review against the full candidate SHA. Record any command checks in the evidence table above. If the candidate or comparison base changes, obtain a fresh review for that pair.

| Reviewer assignment and agent or task ID | Base SHA | Candidate SHA | Findings and affected paths | Review decision and remaining limitations |
| --- | --- | --- | --- | --- |
| | | | | |

## Publish and merge decisions

Record each action separately. Verify explicit user permission against the destination, exact target base SHA, and exact candidate SHA before acting. If either SHA changes, renew the review and obtain permission for the updated pair. Record the resulting ref or commit once verified.

| Action | Destination repository and ref | Target base SHA | Candidate SHA | Permission | User decision reference | Verified result |
| --- | --- | --- | --- | --- | --- | --- |
| Publish | | | | Pending | | |
| Merge | | | | Pending | | |
