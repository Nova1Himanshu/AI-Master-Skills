# Multi-Agent Collaboration 001 Protocol

## 3-Agent Roles
- **Antigravity coordinator**: Owns run ledger, integrates skill commits, runs index/validate/test gates
- **Codex worker**: Exclusive owner of assigned skills/<skill-name>/ paths in worktree
- **Claude Code worker via FreeLLMAPI**: Executes assigned worktree tasks (via Claude Desktop Code mode or CLI when configured); coordinator falls back when an agent is rate-limited or unauthenticated

## Isolated Worktrees & Ownership
- Each worker starts from same main SHA in separate Git worktrees/branches
- Codex worker owns skills/<skill-name>/ paths
- Antigravity coordinator owns README.md, SKILL_INDEX.json, shared tooling
- Disjoint path ownership per docs/cap-orchestration-001.md

## Usage-Limit/Auth-Aware Fallback
- If Codex or Claude Code is rate-limited or unauthenticated, fall back to available agent
- Record fallback event in run ledger with timestamp and agent state
- Priority: Codex -> Claude Code -> manual review / coordinator fallback

## Protected Main Gate & Experience Engine opt-in
- Target and shared branch updates (including `main`) require project owner approval for the exact candidate and target tip
- Skill imports within CAP runs use approval gate for shared branch updates
- Experience Engine is project-scoped and opt-in (disabled by default; not required to push to main)
