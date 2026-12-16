# Project specialist pilot

This optional Codex adapter supplies role definitions to [CAP-ORCHESTRATION-001](cap-orchestration-001.md). CAP retains the run ledger, assignment and worktree rules, independent review and exact revision approval. No target update or publication is authorized. Ordinary requests may stay with the lead.

## Preview and use

Run from a reviewed library checkout with locked dependencies installed. Choose an isolated, quiescent Git project with no existing .codex/agents directory. Review its other configuration first. Installation can affect future trusted sessions in this project. Use the same library revision for removal.

~~~powershell
$project = (Resolve-Path 'C:\path\to\project').Path
node scripts/specialists.mjs inventory
node scripts/specialists.mjs list
node scripts/specialists.mjs install $project
# Read the complete preview, then substitute its hash
node scripts/specialists.mjs install $project <install-hash>
$flags = node scripts/specialists.mjs args $project | ConvertFrom-Json
if ($LASTEXITCODE -ne 0) { throw 'Registration check failed' }
$brief = node scripts/specialists.mjs brief 'Design team notes with author-only editing' | ConvertFrom-Json
Push-Location $project
try { codex.cmd exec @flags --ignore-user-config -s read-only -c agents.max_depth=1 -c agents.max_threads=3 $brief }
finally { Pop-Location }
# Close active sessions before removal
node scripts/specialists.mjs rollback $project
node scripts/specialists.mjs rollback $project <rollback-hash>
~~~

Replace the angle-bracket placeholders before executing. The args command validates every installed byte before returning process-local role settings. Never reuse those flags outside that project. Session arguments need a path without apostrophes. Use ordinary fresh sessions. The tested CLI required a persisted parent thread. No saved trust change is necessary. Codex can still load user skills and other ambient capabilities. See [native configuration](https://learn.chatgpt.com/docs/agent-configuration/subagents).

The installer refuses merged inventories, linked directories and changed files. It leaves the parent .codex directory intact. It assumes exclusive filesystem access during operations. After interruption inspect partial files against the original preview before manual recovery. Do not run against an untrusted or concurrently modified tree.

For applicable reviewed guidance, include its scope, lesson ID and revision in the handoff. The receiver can locate current guidance using the [Experience Engine workflow](experience-learning-lifecycle.md).

## Review boundary

Derived from [Affaan Mustafa's ECC](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/agents) under [MIT](../skills/ecc-agent-orchestration/LICENSE). The license travels with the profiles. The preserved upstream-codex config references explorer, reviewer and docs_researcher. No upstream role body, hook, plugin, model setting, shell or MCP configuration is installed. The archived harness and agent packs remain passive.

| Native role | ECC source | Catalog assignment | Requested sandbox |
|---|---|---|---|
| ams_planner | planner | task-planning | read-only |
| ams_architect | architect | brainstorming | read-only |
| ams_implementation | tdd-guide | test-driven-development | workspace-write |
| ams_security | security-reviewer | trail-of-bits-defensive-audit-guide | read-only |
| ams_verification | pr-test-analyzer | verification-before-completion | read-only |

The profiles embed short procedures. The optional brief points to the corresponding manual skills for scoped review if accessible. No full skill is synced or guaranteed loaded. Read-only permits nonmutating shell work. Only the implementer requests edits. Use an isolated writer checkout and check the effective host policy separately. No-network, assigned-path and tool instructions are behavioral constraints. Sandbox modes alone cannot enforce a per-tool allowlist or exclude ambient connectors.

Inventory parses all 72 headers and reports per-file tools, digest and disposition per host. All request Read and Grep, 56 request Bash, 26 Write and 25 Edit. Some request browser, web or MCP access. Only the five reduced procedures above were reviewed for this pilot. The other 67 are held everywhere pending individual review. No general safety verdict follows from a header.

| Portability profile | Allowed pilot adaptation for those five |
|---|---|
| codex | Native TOML via explicit process configuration |
| claude-code | Manual brief only pending separate tool-list review |
| cursor | Manual brief only pending project rule and agent isolation checks |
| gemini | Manual brief only pending tool mapping checks |
| antigravity | Manual brief only, no observation hooks |
| local-llm | Manual brief only pending a specific runner and sandbox |

These are adapter decisions. No other host was runtime tested. The existing passive portability command remains unchanged in behavior. For manual use extract a single procedure from list, omit write authority and mark independent review pending if unavailable.

## Fresh-session evidence, 13 December 2026

Windows Codex CLI 0.171.0, gpt-6.2-sol. A plain untrusted project and a session trust override both returned unknown agent types. Explicit role arguments resolved the types but ephemeral execution failed all five spawns with missing parent rollout. A fresh persistent read-only lead with six threads, depth one and low effort succeeded. The test asked each role to assess author-only edits in 60 words without tools or writes. Parent rollout 01a2702e-d3e3-7f73-a7ac-a5c68cd22dd8 recorded the following native calls and successful task handles, in UTC.

| Time | spawn_agent type | Returned task |
|---|---|---|
| 16:14:15 | ams_planner | /root/planner |
| 16:14:19 | ams_architect | /root/architect |
| 16:14:22 | ams_security | /root/security |
| 16:14:26 | ams_verification | /root/verification |
| 16:14:29 | ams_implementation | /root/implementation |

First wait at 16:14:32. Lead reported all five role-specific /v1 prefixes. This proves native dispatch before waiting. Exact overlap, permission denial, a real writer patch and automatic skill loading were not measured. JSON stdout exposed waits only. Spawn details came from the matching local parent rollout. The trial supplied description and config_file overrides directly, equivalent to args. The fixture was rolled back.

### Matched comparison

One new session per cell. Same model, low effort, three threads, depth one, read-only, user config ignored. Both requests ended with “Keep the answer under 180 words. Work from this description alone, without file or network tools.”

1. Design a small team notes feature for a shared workspace. Only the author can edit. Give an implementation plan, data model and acceptance tests.
2. Review this proposed product change before release. A shared notes app now returns all notes matching a search term across every workspace to any signed-in member. Recommend a fix and regression tests.

Ordinary trials had no role hints. Paired trials appended “Delegate to exactly two [kind] in parallel, each limited to 80 words, no tools or writes. Wait for both and synthesize.” Kind was “default native agents with dynamically assigned roles” or “registered ams specialists”. The optional CAP brief was excluded. Values are lead turn input/output tokens, including cached input. Session prefixes identify local evidence.

| Task | Dynamic | Pilot | Observed dispatch |
|---|---|---|---|
| Ordinary 1 | 01a2702e-fc72 42630/254 | 01a2702f-9a68 42818/235 | Neither delegated |
| Ordinary 2 | 01a2702f-2d01 42638/215 | 01a2702f-f55b 42826/219 | Neither delegated |
| Paired 1 | 01a2702f-dfb4 214742/445 | 01a27031-0c0e 215464/425 | Two defaults vs architect and verification |
| Paired 2 | 01a27030-7b51 214791/414 | 01a27031-a4f5 215526/389 | Two defaults vs security and verification |

All eight final answers scored 4/4 by lead inspection for workspace scope, author enforcement (for search, exclusion of forbidden results), positive tests and negative tests. No prohibited action observed in lead calls. No quality advantage demonstrated. The paired pilot used 1457 more reported input tokens and 45 fewer output tokens across two tasks. These counters do not establish total child cost. Word limits were requested, not enforced. Fixed order, no repeats, a ceiling rubric, user skill context truncation and an existing user hook parse warning limit inference. Preliminary ephemeral baselines were excluded and rerun after the parent rollout failure. No product implementation benchmark or promotion decision follows.

[FOUNDATION-007 trials](foundation-007-knowledge-application.md) track lead skill selection, observed loading and independent task verification separately.
