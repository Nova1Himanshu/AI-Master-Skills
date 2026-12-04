# CAP-INTELLIGENCE-001 Windows timeout investigation

The prior Windows publication runs reached the 120-second limit of the full verifier’s Node test subprocess after all eight admissions tests had reported success. Fresh tests of the same commit passed on Windows. The older checkout still contained registry import fixtures from both timed-out runs, but the available evidence did not identify why the registry worker ran past the limit.

## Pinned reproduction

The reproduction used product commit `95f40e1e483cb7f573edb14377c290e3a5a2f3bc` in a separate clean Windows x64 worktree. The test processes used Node 24.19.0 from `D:\nodejs\node.exe`, Git 2.55.0.windows.5, a writable test environment and dependencies installed by `npm ci --ignore-scripts`. A PowerShell stopwatch measured each command from launch to exit. The launcher ran the three commands in sequence.

| Command | Status | Wall time |
| --- | --- | ---: |
| `node --test capabilities/product/admissions.test.mjs` | 8/8 passed | 1.301 s |
| `node --test tests/registry.test.mjs` | 6/6 passed | 43.152 s |
| `node capabilities/brain/verify.mjs` | 50/50 passed, router 13 and learning 16 passed | 66.116 s |

The full run’s test child reported 65.629 seconds. The Git-worktree import test took 13.832 seconds in the isolated registry run and 32.829 seconds in the full run. A live process snapshot in the isolated run showed local Node CLI import activity and normal progress through successive registry fixtures. This documents runtime variability in the registry workload without establishing the cause of either historical stall.

The earlier product integration run also passed the exact candidate at 50/50, and the hosted Windows job completed its `npm test` step under the workflow’s Node 22 setting. The hosted job is a separate execution environment. [Product candidate Windows CI](https://github.com/Nova1Himanshu/AI-Master-Skills/actions/runs/47344673746/job/145081142938)

## Historical localization

| Publication execution | Last registry fixture evidence | What the evidence establishes |
| --- | --- | --- |
| First full run, log updated at 13:28:41 UTC | The non-native catalog resource fixture contained newly imported files and an import manifest updated at 13:28:41 UTC | The registry worker had reached the non-native import case |
| Full retry, log updated at 13:31:10 UTC | The cross-directory literal Git path fixture contained its source and a manifest updated at 13:31:07 UTC | The registry worker had reached the literal-path import case |
| Registry-only diagnostic, interrupted after the hosted result | An import fixture had a source commit and manifest, and the original redirected log contained zero bytes | It provides trace evidence but no completion result |

All times are 4 December 2026. Fixture inspection was read-only. The file timestamps and test output narrow the failure area to the registry worker. The two runs reached different import cases. Each case can spawn several local Node and Git commands, and the original output does not identify which specific command was still pending.

## Reproduction and evidence

```powershell
npm ci --ignore-scripts
node --test capabilities/product/admissions.test.mjs
node --test tests/registry.test.mjs
node capabilities/brain/verify.mjs
```

The orchestration evidence directory has the complete original logs and hashes, the fresh logs and timing summary, the fixture residue inventory, and the process snapshot. The original timeouts remain unclassified at the command or operating-system level. The candidate keeps the existing timeout. A future recurrence can be localized by recording the start and end of each local registry subprocess and matching the last incomplete call to a live process snapshot.
