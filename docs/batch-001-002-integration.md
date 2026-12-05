# Batch 001 and Batch 002 integration

The integration branch starts at [fetched main](https://github.com/Nova1Himanshu/AI-Master-Skills/commit/74e45e9f851f6ff8e544a0c4be451d848a0348ed) and selects the skill directories from [agent 1](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/99c5df056ddec7f74ebd097e31fea713b84530ab) and [agent 2](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/74d05855bc1acc1d59eee7a27aefd234b59a0e0d). Their branch tips remain intact. Project-level benchmark, agent, and orchestration assets on main are retained. Unmerged intelligence, learning, and local agent research branches remain independently addressable at their existing revisions.

## Conflict decisions

The agent 1 snapshot matches all its overlapping main files. Agent 2 overlaps 12 Superpowers entries and `yt-dlp`. `yt-dlp` matches exactly. The 15 differing Superpowers files use the same upstream pin, licenses, file mappings, and catalog records. The three instruction differences retain main’s narrower brainstorming routing, private loopback companion guidance with remote branding disabled, and worktree cleanup that preserves evidence and requires authorization. The main version also retains the archival upstream final-review resource. The agent 2 snapshot preserves its original adaptation and verification wording at the exact pin above, including the [subagent shell syntax check record](https://github.com/Nova1Himanshu/AI-Master-Skills/blob/74d05855bc1acc1d59eee7a27aefd234b59a0e0d/skills/subagent-driven-development/UPSTREAM.md).

## Activation

Manual entries are eligible for explicit Codex sync. Reference entries are retained for reading and discovery. The [activation policy](../catalog-activation.json) records native packs whose executable examples, configurations, host hooks, credentials, or external actions still need separate review before sync. Both the individual sync command and `--all` enforce this distinction. ECC archives retain original logical paths, hashes and modes in provenance while storing the bytes as ordinary text. No new repository-level hooks, plugin configuration, or CI workflows are enabled by the batch integration.

The catalog has 277 unique entries, 5,460 indexed resource files, and 277 additional provenance files. Of the entries, 135 are eligible for manual sync and 142 are reference-only. There are 4,832 inert indexed resources. This includes all resources under reference-only entries and 11 archived text copies inside manual entries.

## Verification

- The combined skill tree retained all 5,737 paths from the three snapshots. Of 4,393 resource mappings, 4,380 Git blobs matched the recorded source hashes and 13 differed only at documented Superpowers adaptations. Seventy-four recorded upstream executable modes were deliberately reduced to ordinary files for text archives. No other mapped mode differences were found.
- Registry validation and the full 13-test main suite passed. The verification covered duplicate rejection, resource links, mapped dependencies, and reference-only sync refusal. Targeted discovery checked ECC, Ollama, Paperclip, defensive audit guidance, fixture meshes, and deterministic replay.
- TestGrid passed 11 Node test cases and six supplemental offline fixtures. CAP-3D-001 passed eight recipe samples, with eight expected negative-control failures and zero execution errors. Sixteen optional Blender and external-adapter samples were skipped.
- The preserved [hybrid agent branch](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/ebfc277) passed 11 agent tests and all five deterministic benchmark fixtures with zero model calls. The router and learning self-tests passed 13 and 16 checks. A separate loopback smoke test through the existing provider parsed a bounded JSON response from local Ollama using `llama3.2:3b`.
- The preserved [adaptive research branch](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/1e8cde4) passed its full 50-test suite and 30 additional evaluation, retrieval, and scoring checks at its original revision. The full-suite rerun used ordinary Windows temporary-file permissions after sandboxed file operations failed during the first attempts.

## Outstanding holds

| Resource | Outstanding review |
| --- | --- |
| ECC and job automation | Offensive security, targeted OSINT, unreviewed remote execution, excluded mirrors, and secret-shaped fixtures stay omitted. AIHawk remains a reference because its flow can transfer a résumé before its dry-run gate and includes unpinned browser code. |
| Paperclip and HeyGem | Three PR workflow candidates and core live-write helpers still need review. HeyGem inference still needs container and model-term verification. |
| HyperFrames | 18 candidates remain held for telemetry, asset rights, or runtime verification. |
| Hallmark | 50 composite previews stay upstream pending embedded photo rights review. |
| Cloudflare and Trail of Bits | Offensive workflows remain omitted. Cloudflare’s findings command is recorded as failing closed on Windows. The defensive audit guide records 72 deferred Trail of Bits entries. |
| External and hardware runtimes | Hosted services, browser workflows, and live hardware still require separate verification. See the [TestGrid report](testgrid-acquisition.md) and the individual omission logs. |
