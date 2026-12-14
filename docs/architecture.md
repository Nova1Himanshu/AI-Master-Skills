# Repository architecture

Use this map to find the code that owns a behavior. [AGENTS.md](../AGENTS.md) defines project ownership and import policy. [CAP-ORCHESTRATION-001](cap-orchestration-001.md) defines coordinated work and approval. The [quota-aware workflow](../QUOTA-AWARE-WORKFLOW.md) describes metadata-first retrieval and targeted checks.

## Component map

| Component | Responsibility and dependency direction | Start here |
| --- | --- | --- |
| Catalog | Validates entry metadata, provenance, activation policy and resource relationships. Import reviews pinned Git blobs before writing files. Index generation derives both indexes from source metadata. | [Registry](../scripts/registry.mjs), [import](../scripts/import.mjs), [activation overlay](../catalog-activation.json), [catalog CLI](../scripts/skills.mjs) |
| Retrieval | Reads the generated catalog and ranks metadata. Consumers get entry and resource pointers and open the selected files. Adaptive specialist routing also uses the Experience Engine's task analysis and retrieval. | [Discovery](../scripts/discover.mjs), [find and load resources](../README.md#find-and-load-resources) |
| Coordination | The CAP lead owns assignment, dispatch, review, evidence and the expected-tip Git operation. The owner authorizes the exact candidate and target. Native tooling dispatches and stops agents. | [CAP workflow](cap-orchestration-001.md), [run template](orchestration/run-template.md) |
| Specialists | Maps reviewed templates to catalog skills and prepares briefs, routing guidance, metadata-only domain composition and handovers. Codex installation and session arguments use content-bound previews. Resume opens the task registry. Passive profile inventory reads host descriptors on demand. | [Specialist CLI](../scripts/specialists.mjs), [pilot and host workflow](specialist-pilot.md), [domain profiles](multidisciplinary-profiles.md) |
| Task registry | Owns tasks, leases, writer reservations, checkpoints, Git binding, evidence references and approval records. Optional scheduling combines agent profiles, resource reports and atomic assignment admission. Cooperating local clients use one private database per project. | [Task CLI](../scripts/task-state.mjs), [transactions](../scripts/task-registry.mjs), [schema](../scripts/task-schema.mjs), [Git bindings](../scripts/task-git.mjs), [recovery](orchestration/task-state.md), [scheduling](orchestration/coordination.md) |
| Experience Engine | Owns project consent, local learning data, candidate evaluation, archival lesson history and isolated research replay. It accepts observations through host adapters and serves task analysis to the specialist router. | [Engine](../portability/experience-engine.mjs), [experience CLI](../scripts/experience.mjs), [controlled beta](experience-engine-beta.md), [reviewed learning](experience-learning-lifecycle.md) |
| Passive distribution and host adapters | Packs use catalog resources, reviewed profiles and shared filesystem guards. Codex consumes specialist configuration. The Antigravity observer translates native events for the Experience Engine. The host and OS enforce effective filesystem, process and network permissions. | [Pack CLI](../scripts/portability.mjs), [profiles](../portability/profiles.json), [filesystem guards](../scripts/portable-files.mjs), [observer](../scripts/antigravity-hook-observer.mjs), [pack workflow](phase-005.md) |
| Verification | Deterministic fixtures check offline workflows. Capability evidence has a separate verifier. Native enforcement needs evidence from the exact host and version. | [Default test entry point](../package.json), [Windows/Ubuntu CI](../.github/workflows/capability.yml), [verifier](../portability/verifier.mjs), [capability workflow](cap-3d-001.md) |

The offline path runs from the catalog to retrieval and selected consumers. The task registry uses its schema, Git and SQLite. Specialist resume projects registry records into a handover. The roster and routing can start without passive profile loading or SQLite. Experience capture and native host activity are opt-in. OpenCode native execution stays on the held branch. Approval records bind reviewed decisions to Git references. Shared Git updates still require the CAP approval gate.

## Supported interfaces and configuration

- **Commands.** Use the [repository commands](../README.md#repository-commands) and documented specialist, experience and task-state commands. Preserve established arguments and machine-readable fields or document deliberate changes. The private npm project does not publish an independently versioned module SDK.
- **Catalog and packs.** Edit source metadata and the activation overlay, then regenerate the indexes. Catalog JSON uses version 2. Regenerate stale or incompatible indexes with `npm run index:generate` at the consuming revision. Passive pack manifests and portable capability declarations each use version 1 with separate formats. Keep older pack handling or document a migration when advancing the format. Review and apply use each workflow's exact digest.
- **State.** Task schema and exports use version 3. Follow the [v1/v2 export-and-restore migration](orchestration/task-state.md#schema-compatibility) and retain the original database. The migration documents when local writer identities need reconciliation. Legacy specialist JSON handovers remain available. Experience store layouts are controlled-beta internals. Use the experience commands to manage project consent and data.
- **Runtime.** The npm manifest admits Node 22 and newer. Registry commands require Git and the documented Node 22.22 or newer runtime with built-in `node:sqlite`. Startup checks the database application ID, schema version and required definitions. CI tests the Node 22 line on Windows and Ubuntu. Use the lockfile with `npm ci --ignore-scripts`. The sole direct npm dependency is `yaml@2.9.1`. Imported tools and optional host services can have their own requirements.

## Diagnostics and failure behavior

| Outcome | How to interpret it |
| --- | --- |
| Invalid input or generated state | Correct the named input. Missing, malformed or incompatible catalog indexes report `npm run index:generate`. Routine experience CLI argument and JSON errors exit nonzero and report on stderr. |
| Rejected or missing transfer | `experience verify-transfer` exits nonzero and emits the existing JSON `status` and `reason`. An exit of zero with `artifact_checked_pending_review` means artifact inspection completed while human review is pending. Read `verified` before asserting verification. |
| Registry conflict, stale update or unavailable checkout | Read the latest revision and use `doctor` to reconcile Git and prior execution. An unresolved active writer reservation blocks new writer grants. Explicit release preserves source and history. [Recovery procedure](orchestration/task-state.md#interruptions-and-concurrency) |
| Observer no-op | A disabled or unconsented hook or unreadable event can return `{}` with exit zero so the native task can proceed. Use project status and recorded evidence to establish whether capture happened. |

## Extend a component

| Change | Procedure |
| --- | --- |
| Skill or reference | Use the [reviewed import workflow](../README.md#importing-a-skill). Supply provenance, licenses, entry points, dependencies and activation disposition. Validate metadata, regenerate indexes and check focused discovery. |
| Specialist | Add a reviewed template and catalog mapping in the [roster](../scripts/specialists.mjs). Verify inventory, preview/apply, rollback preservation, routing and handovers. Check native permissions on the named host before claiming enforcement. |
| Host adapter | Start with an explicit passive profile. Keep host schema, configuration and event translation at the integration boundary. For native side effects, check the pinned host version, effective grants, opt-in and ownership. Document a denied and an allowed control. Hold native activation while those checks are unresolved. |
| Verification | Find the existing fixture through the [test script](../package.json). Use a deterministic input with a failure control and an observable result or state assertion. Record exact candidate and artifact identities using [CAP evidence fields](orchestration/task-state.md#record-fields). Run targeted checks first, then catalog validation, index consistency and the full suite on the final candidate. |

## Open maintenance debt

- **FOUNDATION-005.** Writer grants validate active Git bindings in linear time while holding SQLite's write lock. Competing state updates can reach the five-second busy timeout. The scalability report records measured lock contention, the tested workload envelope and the remaining catalog parsing cost. [Scalability measurements](orchestration/scalability.md) [Reservation boundary](orchestration/task-state.md#interruptions-and-concurrency)
- Discovery still parses the full metadata index per command. Adaptive routing shares that parse within each call. The Experience Engine still couples local storage, redaction, retrieval and review. The observer retains its optional Arena integration. Historical measurements remain in the [token-efficiency ledger](../TOKEN-EFFICIENCY-LEDGER.md) and original research records.
- Import, bulk sync, indexes and passive packs have separate ownership and recovery guarantees. Any consolidation needs verification against each workflow's guarantees. CI runner images and action tags use moving versions.
