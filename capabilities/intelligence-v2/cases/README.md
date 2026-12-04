# Independent CAP-INTELLIGENCE-002 case bank

The public JSON files define inputs, outputs and transitions. Dispatch only the public prompt, plus the trial arm context. Keep private fixtures, reference programs and mutants in the evaluator worktree until the native trials have finished. Hidden in this run means excluded from the fresh solver agents' inputs.

| Split | Case | Domain | Tested distinction |
| --- | --- | --- | --- |
| Development | dev-instrument | Instrument control | User moves focus away and deliberately returns during an asynchronous job |
| Development | dev-telemetry | Offline telemetry | Apply a contiguous checkpoint run and retain unresolved ordered data |
| Holdout | holdout-publication | Manufacturing firmware release | Commit durability, interrupted transactions, monotone releases and cleanup independence |
| Holdout | holdout-dispatch | Logistics | Later snapshots replace authority while out-of-order deltas drain without reviving selection |
| Holdout | holdout-archive | Media archive | A batch of compatibility-normalized renames preserves key ownership and stable record order |

The independent author wrote literal expected outputs before running the holdout reference controls. The reference code doesn't generate fixture expectations. The three holdout suites have 11 checks each. Generalization checks include prototype-like identifiers, cross-phase crash waves, snapshots across multiple revision gaps, large safe revision IDs, Unicode compatibility characters and rename cascades. The mutants each introduce a documented relevant defect. They each fail at least one holdout regression with core cases still passing.

The two development agents each scored 7/7 on the separate development tasks. Controls scored 6/7 and 5/7. The development ceiling led to multi-transaction traces, mixed state authority transitions and multi-record edits in the frozen holdouts. These are deterministic engineering logic tasks. They don't establish behavior on physical hardware, transport failures, or production infrastructure.

Verify a holdout reference or mutant from the repository root. The fixture-only metadata file contains `{"elapsedMs":0,"toolCalls":0}`. These placeholders satisfy the runner contract, but they are not solver telemetry.

```
node capabilities/intelligence-v2/runner.mjs capabilities/intelligence-v2/cases/holdout-publication.private.json capabilities/intelligence-v2/cases/holdout-publication.reference.js --reviewed --metadata FIXTURE_METADATA_JSON
```
