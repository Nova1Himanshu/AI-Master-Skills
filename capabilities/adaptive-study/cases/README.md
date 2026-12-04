# CAP-ADAPTIVE-001 fixture bank

Each case has a solver specification, a starter implementation, public probes, and a private acceptance set. The case author wrote the expected outputs directly from the specification. The independent reference and targeted mutant are separate code artifacts. Supply only the specification, starter, and permitted public diagnostics to solvers. Keep the private acceptance set, reference, and mutant in the evaluator worktree until final selections are frozen.

| Case | Domain | Reviewed concern | Starter public probes | Starter private checks | Reference private checks | Mutant private checks |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Settlement journal | Commercial settlement simulation | Commit boundary | 1/3 | 8/10 | 10/10 | 9/10 |
| Telemetry handoff | Lab sensor synchronization | Stale state | 1/3 | 5/10 | 10/10 | 9/10 |
| Catalog aliases | Multilingual heritage catalog | Normalization | 3/3 | 7/10 | 10/10 | 9/10 |
| Review focus | Keyboard-driven inspection UI | Focus continuity | 3/3 | 10/10 | 10/10 | 9/10 |

The settlement starter misclassifies a cleanup error after commit and can over-reserve an account. The telemetry starter merges an authoritative snapshot and leaks pending patches across an epoch boundary. The catalog starter passes the public probes while retaining old aliases after a move or rename. The focus starter passes all checks. These last two cases test missed escalation and unnecessary escalation separately.

The distinct development pilots finished before this bank was frozen. A native self-repair lifted the instrument focus pilot from 6/7 to 7/7 and the offline telemetry pilot from 5/7 to 7/7. This demonstrated that both starter faults were repairable and that the development checks detected them. The holdouts add interacting state transitions, preserve two public failure triggers with different mechanisms, and include both the hidden-failure and clean boundary controls. No development task is part of the holdout.

All four references and mutants pass the three public probes in their respective cases. Each mutant fails one private fixture. Settlement tests a commit without a reserve, telemetry tests repeated patch delivery, catalog tests Unicode whitespace handling before compatibility folding, and focus tests preservation of deliberate focus when a user returns before completion.

Run the existing runner in Node.js 22 or later from the repository root. The fixture and JavaScript paths can be swapped to replay a different case, probe set, starter, or mutant.

```powershell
$case = 'capabilities/adaptive-study/cases/telemetry-handoff'
node capabilities/intelligence-v2/runner.mjs "$case.private.json" "$case.starter.js" --reviewed
node capabilities/intelligence-v2/runner.mjs "$case.private.json" "$case.reference.js" --reviewed
node capabilities/intelligence-v2/runner.mjs "$case.private.json" "$case.mutant.js" --reviewed
```

The settlement case uses synthetic balances. The telemetry and focus cases are pure reducers over event traces. They do not contact real systems or validate live hardware, transport concurrency, or physical keyboard behavior.
