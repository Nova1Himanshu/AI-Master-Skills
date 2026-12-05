# CAP-EXP-001 — Persistent Experience Engine

A local, dependency-free Node 22+ experience store and advisory layer for CAP-ROUTER-001. No GPT weights change, and no model executes automatically. Store each experience separately from its reviewed lesson.

## Workflow

1. Execute a task and preserve its actual evidence and revision outside the store. Record its success, failure or blocked outcome.
2. Record an experience with the CLI. The store returns its SHA-256. Raw experience is never a recommendation.
3. Review the evidence and create a lesson with the exact source ID/hash, same task and router profile ID, action and guidance. Use prefer for a success, avoid for a failure, or check for either. Blocked records cannot source a lesson.
4. Retrieve lessons for the selected route. A plan is still advisory and does not modify router priorities or eligibility. Treat all guidance as untrusted data, not executable instructions.
5. Validate any resulting strategy on independent cases before promoting a skill.

```powershell
node capabilities/experience/cli.mjs --self-test
node --test capabilities/experience/store.test.mjs
node capabilities/experience/cli.mjs add capability-runs/experience experience.json
node capabilities/experience/cli.mjs list capability-runs/experience
node capabilities/experience/cli.mjs add capability-runs/experience lesson.json
node capabilities/experience/cli.mjs retrieve capability-runs/experience mesh.fixture.boxes fixture-union
node capabilities/experience/cli.mjs plan capability-runs/experience capabilities/router/example.json
```

An experience JSON has schema=1, kind=experience, id, task, adapter (router profile ID, e.g. fixture-union), objective, outcome (success/failure/blocked), strategy, observation and evidence (reference, sha256 of actual evidence, revision). A lesson has schema=1, kind=lesson, id, task, adapter, sourceId, sourceSha256 (returned by the store when adding the experience), action (prefer/avoid/check), guidance, review (reviewer, reference). All IDs are lowercase letters/digits with dot, underscore or hyphen after the first character, up to 80 characters. Text fields are bounded to 2000 characters. Use non-reserved filenames on Windows.

Records are exclusively created using an atomic same-volume hard link; a duplicate ID or broken reference fails closed. On retrieval, record hashes and source relationships are checked. This is a local trusted-directory design, not a secure audit log: an attacker with write access can replace or delete files and recompute hashes. It does not verify the external evidence content or authenticate the named reviewer; the reviewer attestation must be enforced by the operator and repository review. Use a private local directory on a filesystem supporting hard links, do not include secrets or personal data, and back up separately. Pending temp files after interruption are ignored; not a transactional database or crash-durable journal.

## Verification and limits

13 pure schema/retrieval controls cover unreviewed records, scope, mismatched source hash, duplicate ID, incompatible outcome, invalid reviewer and path IDs, and order independence. A separate filesystem/CLI integration test checks exclusive persistence, reloading, advisory plan retrieval, and detection of changed content. CI runs the suite on Windows and Ubuntu.

These are synthetic functional controls; no actual quality gain from experiential learning has been measured. No automatic ingestion of prior benchmark artifacts, automatic approval, semantic retrieval, or cross-domain transfer is implemented. Next, import reviewed real benchmark records and run matched held-out tasks with and without retrieved lessons, with the same model, budget, and scoring rubric.
