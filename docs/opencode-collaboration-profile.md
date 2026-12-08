# OpenCode Collaboration Profile

Automatic dispatch profile for MULTI-AGENT-COLLABORATION-001 workers.

## Dispatch

- CLI: OpenCode 1.18.18.
- Send the full assignment brief on piped stdin; do not rely on interactive chat.
- Command: `opencode run --pure --dir <worktree> -m <model>` with the brief piped to stdin.
- `--pure` keeps the run non-interactive; `--dir` pins execution to the worker worktree.

## Model selection

- Primary: `opencode/hy4-flash-free` (verified free).
- Bounded fallback order on failure: `opencode/mimo-v2.6-flash-free` -> `opencode/deepseek-v4.1-flash-free` -> coordinator fallback.
- Maximum 2 retries per failure; do not loop beyond the fallback chain.
- Only verified free models are used for automatic dispatch.

## Worktree ownership and handoff

- Each writer owns only its assigned paths in an isolated worktree at the pinned base SHA.
- Verify `git rev-parse --show-toplevel` and `git rev-parse HEAD` before editing.
- Commit only owned paths; shared index files and tooling stay with the coordinator.
- Hand off by committing to the worker branch, then report base SHA, commit SHA, and changed paths.
- Coordinator verifies the diff and integrates into a candidate branch.
- Project-owner approval of the exact candidate SHA and target tip is required before any target or shared branch update (including `main`).
