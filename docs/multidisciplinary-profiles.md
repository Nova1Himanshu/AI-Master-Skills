# Multidisciplinary capability composition

Baseline 12562712de30d111964d738b427cf8feff2527ba has 284 catalog entries. Of 261 skills, 139 are manually eligible and 122 are reference-only. The other 23 are reference knowledge, examples and projects. These counts describe catalog metadata. The [specialist inventory](specialist-pilot.md) records 72 ECC sources. Five reduced roles have Codex dispatch evidence and 67 remain held. Other hosts can use the plan as a brief. The dispatch trial leaves actual skill loading, write access and quality unverified.

| Domain and capability ID | Eligible knowledge | Execution evidence and required task checks |
| --- | --- | --- |
| Software engineering · regression-testing | [Test-driven development](../skills/test-driven-development/SKILL.md) | Repository Node suite. Check the failure before the fix and run affected integration tests. Other projects need their own reviewed runner. |
| Business · content-planning | [Content calendar](../skills/content-calendar/SKILL.md) | Guidance. Check audience, cadence, dates and channel constraints. Forecasting and campaign delivery remain unsupported. |
| Research · paired-benchmark-design | [Engineering benchmark design](../skills/engineering-benchmark-design/SKILL.md) | Node fixture checks matched observations and signed units. Audit workload parity and uncertainty. Literature review stays outside this profile. |
| Design · design-critique | [Design critique](../skills/design-critique/SKILL.md) | Guidance. Tie observations to an artifact and a criterion. Use separate evidence for accessibility claims. |
| Data science · persistent-shift-diagnosis | [Time-series fault diagnosis](../skills/time-series-fault-diagnosis/SKILL.md) | Node fixture checks synthetic shifts and negative cases. Require independent labeled cases, units and missing-value handling. Production monitoring and general modeling remain unsupported. |
| Media production · caption-planning | [Captions overlay](../skills/captions-overlay/SKILL.md) | Guidance. Check timestamps and readability on supplied media. Rendering and publishing require separate tooling. |
| Education · learner-text-revision | [Simplified English](../skills/simplified-english/SKILL.md) | Guidance. Check meaning, technical terms and reading level. Curriculum and learner outcomes are unverified. |
| Operations · issue-triage | [Issue triage](../skills/issue-triage/SKILL.md) | Guidance. Validate severity, reproducibility and ownership against source reports. Service access and ticket mutation remain unsupported. |

The [profile declarations](../scripts/domain-profiles.mjs) record scopes, exact skill identities, optional executable pointers, verification methods and gaps. Composition runs offline with the existing Node and npm requirements. The output copies each skill catalog compatibility declaration. An empty list means the catalog supplies no declaration. Tool pointers refer to local commands. Verify their inputs, availability, permissions and task-specific evidence before use.

## Plan and assign

```text
npm run specialists -- domains
npm run specialists -- compose needs.json
```

```json
{
  "task": "Compare parser versions with paired inputs and obtain an independent review.",
  "needs": [
    {"capability": "regression-testing"},
    {"capability": "paired-benchmark-design", "tool": "paired-deltas-fixture"}
  ],
  "independentReview": true
}
```

1. The existing task analyzer extracts intent, primary domain, capability signals and verification surfaces. Confirm requirements against the domain scopes. Multiple needs can cross domains. An exact tool ID expresses an executable requirement. Use an empty list when no profile fits.
2. Composition reads the index once and returns exact manual instruction paths. It abstains for empty requirements or any unavailable required capability or tool. Partial guidance is visible for revising the plan. Review roles are omitted on abstention. Open the smallest useful set of primary instructions and load supporting resources selectively.
3. The lead handles ordinary work solo, including combinations of domain guidance. Explicit review proposes one read-only verification role. The shared security signal proposes separate security and verification reviews. These roles have distinct checks and must be eligible on the actual host.
4. For separable work, use the [task registry and scheduler](orchestration/coordination.md). Create tasks for the required capability with an explicitly approved executor, dependencies, exact source, allowed scope and verification requirements. Assign read-only review scope to review tasks. Dispatch only after the registry grants ownership and capacity. Missing eligible executors stay unassigned.
5. Use existing checkpoints and handovers to record selected instructions, observed loading, application and independently verified outcomes. Operational learning promotion stays disabled. OpenCode native execution stays held.

Domain guidance complements workflow roles. Design adds visual criteria to a software change. Verification independently checks the criteria. Research benchmark design and data diagnosis address different questions about the same observations. One reviewed roster can serve these combinations without registering domain agents.

## Extend and verify

Add a narrow profile when a distinct task need has a reviewed manual entry, an independent check and documented gaps. Identify tool pointers and fixture limits explicitly. Keep host registration, approvals, dispatch and execution state with their existing components. The planner performs no tool execution, assignment, writes or learning promotion.

The deterministic matrix covers eight exact paths, cross-domain composition, solo routing, independent and security reviews, abstention, metadata-only access and two local tool fixtures. No live models were used. Arbitrary task requirements still need coordinator confirmation. Native cross-domain collaboration, broader workflow execution and efficiency or quality gains need separate evidence. See [prior native fixture limitations](foundation-007-knowledge-application.md).
