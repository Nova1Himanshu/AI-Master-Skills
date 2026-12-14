# CAP-ORCHESTRATION-001

Open a Codex chat for the repository and give it one prompt.

> Run CAP-ORCHESTRATION-001 to achieve [goal]. Use native Codex subagents and isolated worktrees for independent changes. Coordinate the assignments, tests, and review here. Return the verified local candidate and stop for my approval before integrating it into the target.

The lead agent owns the run from assignment through verification. Workers send results to the lead through native subagent tools. The project owner sees one summary and makes the integration decision in the same chat.

## 1. Pin the starting point

- Read [AGENTS.md](../AGENTS.md) and applicable nested instructions. Identify the intended target branch, its full SHA, and any draft work to protect. Check `git status --short --branch` and `git worktree list`. Confirm a remote target through Git or an authorized GitHub read if freshness matters. If the target cannot be verified, report the last known SHA and request a decision only if the uncertainty prevents safe work.
- Prepare an isolated integration worktree at the pinned SHA. Use the Codex worktree feature when it is available and usable. Managed worktrees can start detached. Create a new local branch in the isolated checkout before committing. Leave the original checkout and unrelated branches in place. [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees)
- Initialize or open the [project task registry](orchestration/task-state.md) in its approved private location. Keep task IDs, ownership, checkpoints, candidate evidence and integration decisions there across interruptions. Use the [run template](orchestration/run-template.md) for briefing context. On resume, reconcile the registry with native agent state and local Git before dispatching again.

## 2. Assign and dispatch

- Split the goal into independently testable tasks with disjoint file ownership. Give each writer its own checkout and unique branch at the same pinned base. Keep dependent tasks sequential and record each handoff SHA. The lead owns shared files and the integration branch. Assign a read-only reviewer with an empty write list.
- Choose the smallest set of relevant skills for each assignment. Search this repository with `npm run --silent skill:discover -- <keywords>` and inspect each chosen entry before dispatching. Use an applicable installed skill if the catalog has no match. Include the selected `SKILL.md` paths, objective, acceptance checks, approved worktree, allowed resources, owned paths, and result format in each brief.
- For resource-aware assignments, register a verified local or Codex inventory and use [registry scheduling](orchestration/coordination.md) before dispatch. Reconcile the native process and children on interruption.
- Use native subagents where the host supports them. Pass the full worktree path to each writer and have them verify `git rev-parse --show-toplevel` and `git rev-parse HEAD` before editing. Creating a subagent and creating a worktree are separate operations. When using Git as a fallback, run the following from the source checkout with unique branch names and a worker directory approved for writes. Set `$base` to the full verified assignment SHA first.

```powershell
git worktree add -b codex/my-task-worker-a 'C:/approved/project-worktrees/my-task-a' $base
```

- Dispatch independent assignments together, collect their native results, and checkpoint the tasks in the registry. If worktree writes are unavailable, keep read-only tasks parallel and perform edits sequentially in one authorized isolated checkout. If subagents are unavailable, the lead can execute sequentially and mark independent review pending. Stop at the permission boundary if no authorized checkout is writable. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## 3. Verify handoffs and prepare the candidate

If review finds defects or the checkout drifts, use the registry's `return` command after confirming the prior execution stopped. Retain the reservation for correction, or release it when a new task should take over. Reconcile Git before assigning a writer and verify the corrected candidate with fresh evidence.

Each writer returns its base SHA, local commit SHA, changed paths, check commands and outcomes, and any remaining blockers. Use one ordinary commit per assignment for this workflow. Keep tests and evidence in the assigned scope, and send evidence through the subagent result or reference it by an allowed local path. A missing commit or failed check remains blocked until resolved.

From the coordinator checkout, inspect each reported commit. The sample uses PowerShell. Set `$assignmentBase` and `$workerCommit` to the full SHAs recorded for that assignment. Resolve both in Git before using them.

```powershell
git rev-parse --verify "$assignmentBase^{commit}"
git rev-parse --verify "$workerCommit^{commit}"
git rev-list --parents -n 1 $workerCommit
git diff --name-status --no-renames $assignmentBase $workerCommit
git diff --check $assignmentBase $workerCommit
```

Require exit code 0 for every command. The parent line must contain exactly the worker SHA followed by the assignment base SHA. Confirm each changed path, including deletes, falls inside that worker's assignment. Hold the handoff if it violates ownership, overlaps another workstream, or comes from an unexpected base. If a worker used a separate clone, import only its explicitly named local branch into a scratch ref in the integration checkout before verifying its SHA.

Apply verified changes only to the isolated integration branch to prepare a candidate. Rerun the relevant checks on the combined candidate. For this repository, run `npm ci --ignore-scripts`, `npm run validate`, `npm run index:check`, and `npm test` where dependencies are available. Record the exact integration SHA, check exit codes, and any unverified behavior. Ask an independent reviewer to inspect that SHA and its diff from the starting SHA. After fixes, repeat the relevant checks and review on the new SHA. Keep the run blocked while any required checks or independent review are pending.

## 4. Request integration approval

Present the target branch and expected tip, candidate SHA, independently reviewed findings, verification results, and blockers. Keep the candidate on its isolated local branch while approval is pending. For target integration, record the owner's explicit approval for the action, target tip, and candidate SHA. Re-check these values immediately before any authorized change. Use an integration method that checks the approved target tip as part of the update when the mechanism supports it. If the target tip or candidate changes, stop, rerun affected checks, and obtain fresh approval. If the destination cannot safely enforce the approved revision, leave integration for the owner. Keep GitHub publication, PR creation, and merging limited to the actions the owner specifically authorizes.

## Access for this run

Use the project root and designated worktrees for terminal and file operations. Read selected skill files as guidance. Use an authorized browser only for explicitly assigned project URLs such as a loopback preview. Repository access, network, and browser permissions come from the host. File ownership in this workflow is a coordination rule, and Git worktrees share Git metadata. Use the host's project-scoped permissions for enforcement and keep credentials, unrelated files, and deployment tools outside the assignments. [Codex permissions](https://learn.chatgpt.com/docs/agent-approvals-security)

See the [optional project specialist pilot](specialist-pilot.md) for reviewed Codex role profiles and trial results.
