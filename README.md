# AI-Master-Skills

AI-Master-Skills is a reviewed, metadata-first developer toolkit for AI coding agents. It combines reusable instructions, technical references, workflows, evaluations and passive portability across Codex, Claude Code, Cursor, Gemini CLI, Antigravity and local LLM harnesses.

The catalog is deliberately conservative: `manual` entries are eligible for native or explicit activation, while `reference` entries remain passive unless they receive separate activation review. The project does not install hooks, credentials, MCP servers, memory synchronization or executable workflows by itself.

## Quick start

Requirements: Node.js 22 or newer.

```powers
npm ci --ignore-scripts
npm run validate
npm run --silent skill:discover -- debugging testing --limit 5
npm run --silent skill:inspect -- systematic-debugging
```

For an agent using this repository, start with [START-HERE.md](START-HERE.md) and the [operating guide](docs/operating-guide.md). Ask the agent to discover one relevant entry, inspect it, and use only the returned entry point and declared dependencies.

## Supported agents

| Host | Passive setup | Native activation |
| --- | --- | --- |
| Codex | Explicit prompt or passive reference pack | Existing `npm run skill:sync` for reviewed `manual` entries |
| Claude Code | Explicit prompt or passive reference pack | Separate host-managed `.claude/skills/<id>/SKILL.md` setup |
| Cursor | Explicit prompt or passive reference pack | Separate version-dependent host setup |
| Gemini CLI | Explicit prompt or passive reference pack | Separate `.gemini/skills/<id>/SKILL.md` setup |
| Antigravity | Explicit prompt or passive reference pack | Separate `.agents/skills/<id>/SKILL.md` progressive disclosure |
| Local LLM | Markdown resource context | Harness supplied |

Host documentation and the profile boundaries are recorded in [portability/profiles.json](portability/profiles.json). Live native activation is host-verification evidence, not something this installer performs.

## Installation

Preview a passive pack before installing anything:

```powers
npm run setup -- profiles
npm run setup -- discover --profile codex debugging --limit 5
npm run setup -- install --profile codex --id engineering-core --target <workspace> brainstorming writing-plans systematic-debugging verification-before-completion
npm run setup -- install --profile codex --id engineering-core --target <workspace> brainstorming writing-plans systematic-debugging verification-before-completion --apply <PREVIEW_SHA256>
```

Replace `<workspace>` with an existing target workspace. The installer stages Markdown, text, JSON and license resources only. It will not copy scripts, hooks, credentials or host configuration.

Verify, update or roll back an installed pack:

```powers
npm run setup -- verify --profile codex --id engineering-core --target <workspace> --apply <INSTALLED_SHA256>
npm run setup -- update --profile codex --id engineering-core --target <workspace> <updated-selections>
npm run setup -- update --profile codex --id engineering-core --target <workspace> <updated-selections> --apply <CANDIDATE_SHA256> --previous <INSTALLED_SHA256>
npm run setup -- rollback --profile codex --id engineering-core --target <workspace> --apply <INSTALLED_SHA256>
npm run setup -- recover --profile codex --id engineering-core --target <workspace>
```

For an update, use the candidate SHA-256 from its preview with `--apply` and the exact currently installed SHA-256 from verification with `--previous`. Roll back using the SHA-256 of the current installed version. An update keeps the prior pack in a rollback archive.

See [Phase 005 portability](docs/phase-005.md) for the complete trust boundary and [troubleshooting](docs/troubleshooting.md) for recovery.

## Core capabilities

- **Engineering workflow:** requirements, worktrees, implementation plans, TDD, debugging and completion verification.
- **Code review:** request/receive review, security review, maturity assessment and systematic issue triage.
- **Testing and quality:** unit/E2E fixtures, property-based tests, replay, coverage, acceptance and regression evidence.
- **Documentation:** maintainers, diagrams, lean docs, changelogs and structured research.
- **Agent operations:** selective discovery, passive portability, catalog provenance, evidence contracts and bounded orchestration references.
- **Domain specialties:** game development, 3D, Unity, Godot, Unreal, web, mobile, cloud, hardware and local media.

The categorized core recommendation is in [the capability gap matrix](docs/capability-gap-matrix.md). The complete machine-readable catalog remains at [SKILL_INDEX.json](SKILL_INDEX.json); the readable catalog is [docs/catalog.md](docs/catalog.md).

## Capability benchmarks

[CAP-3D-001](docs/cap-3d-001.md) compares procedural and skill-assisted mesh generation and records the evidence for reviewed recipe updates.

## AIES v2.0 (optional experimental capability)

[AIES.md](AIES.md) is retained as an optional instruction set; it is not automatically injected and does not activate by default. The pre-AIES operating behavior remains the verified default. [`AIES-ROUTER.md`](AIES-ROUTER.md) is the minimal optional router, and [`frameworks/`](frameworks/) contains independently retrievable modules derived from AIES.md.

## Practical usage

```text
Before fixing this failing test, use systematic-debugging.
First reproduce it and report the root cause before changing code.
```

```text
Use brainstorming and writing-plans to turn this feature request into
an approved design and bite-sized implementation plan.
```

```text
Discover reviewed entries for "regression verification",
inspect the top result, and add only the smallest relevant fixture.
```

```text
Prepare this branch for review using the GitHub PR workflow.
Check tests and report exactly what passed, failed or was not run.
```

Native hosts may also use `npm run skill:sync -- <manual-entry>` for Codex. By default, sync previews; pass `--apply` only after reviewing the target.

## Security and limitations

- Passive packs contain no executable resources.
- Installation, update and rollback verify exact payload and manifest digests.
- Review `UPSTREAM.md` and licenses before redistribution.
- ECC sources are pinned passive references at commit `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`; ECC hooks, memory, native execution and learning promotion are not activated.
- Experience/learning behavior remains opt-in and local unless the user approves public sanitized feedback.
- Live providers, credentials, MCP servers, browser automation and host adapters require separate authorization and verification.

## Importing a skill

Maintainers should use the pinned manifest workflow in [AGENTS.md](AGENTS.md#importing-a-batch). It verifies upstream identity and licenses, stages exact Git blobs and keeps host side effects outside the catalog entry. See [Contributing](docs/contributing.md) for the repository checks and review boundary.

## Find and load resources

```powers
npm run --silent skill:discover -- subtitles --limit 3
npm run --silent skill:discover -- --kind workflow --type template
npm run --silent skill:inspect -- yt-dlp
```

`skill:discover` searches names, descriptions, capabilities, dependencies, compatibility tags and resource metadata. `skill:inspect` returns one entry's metadata, resource dependencies, provenance and omissions. Open only the returned entry point or resources that fit the task.

## Repository commands

Run these commands from the repository root with Node.js 22 or newer, npm and Git:

```powers
npm ci --ignore-scripts
npm run validate
npm run index:generate
npm run index:check
npm run docs:check
npm test
```

The regression suite needs a writable test volume that permits NTFS junctions on Windows or directory symlinks on Linux. See [Contributing](docs/contributing.md) for import and review guidance.

## Documentation

- [Start here](START-HERE.md)
- [Universal operating guide](docs/operating-guide.md)
- [Architecture](docs/architecture.md)
- [Catalog](docs/catalog.md)
- [Capability gap matrix](docs/capability-gap-matrix.md)
- [Portability](docs/phase-005.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Contributing](docs/contributing.md)
- [Phase 008 stability and deployment](docs/phase-008.md)
