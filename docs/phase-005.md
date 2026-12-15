# Phase 005 capability recovery and portability

Phase 005 starts from the 277-entry catalog at `1bf472ba4558aa83d62e39b708821c5bfdb69f03`. It adds three reference entries while retaining all earlier catalog entries and infrastructure. Original resources follow the repository-owner license convention used by existing original capabilities. The Phase 003 and 004 audit records and Phase 005 cluster and benchmark outputs stay in Git-ignored local storage.

## Discover, install, verify, update and roll back

The [capability interface](../portability/capability-interface.schema.json) separates eight portable capability kinds from [host profiles](../portability/profiles.json). The interface describes purpose, static resource identities, dependencies, effects and verification. The pack format captures exact selected bytes, required resource paths, licenses and upstream mappings from the existing V2 catalog. Catalog-level dependency descriptions remain manual requirements. The installer does not install runtimes or services.

Use an existing workspace or scratch directory as the explicit target. The following examples run from the library root. Replace `PREVIEW_SHA256` with the digest from the dry run.

```powershell
npm run portability -- profiles
npm run portability -- discover --profile local-llm --kind knowledge exact approval
npm run portability -- install --profile local-llm --id review-pack --target scratch portable-agent-contract
npm run portability -- install --profile local-llm --id review-pack --target scratch portable-agent-contract --apply PREVIEW_SHA256
npm run portability -- verify --profile local-llm --id review-pack --target scratch --apply INSTALLED_SHA256
npm run portability -- update --profile local-llm --id review-pack --target scratch portable-evaluation-evidence
npm run portability -- update --profile local-llm --id review-pack --target scratch portable-evaluation-evidence --apply CANDIDATE_SHA256 --previous INSTALLED_SHA256
npm run portability -- rollback --profile local-llm --id review-pack --target scratch --apply PREVIEW_SHA256
```

Select a specific file with `entry-name:path/to/resource.md`. The preview shows the dependency closure, blocked resources, provenance, digest and conflicts. Apply stages the complete pack before publishing it and refuses an existing pack with the same ID. Verification checks the manifest, exact payload and installed hash. Update requires the exact installed hash and the candidate preview hash, stages the replacement, and preserves the prior version in a rollback archive. Rollback checks for changed, missing or added files and archives the entire pack under `.rollback-*` in the profile directory. Keep the destination under your control during installation. The process lock coordinates concurrent commands from this installer.

The pack lives at `TARGET/.agent-portability/PROFILE/PACK`. Load the selected Markdown files by explicit reference in an agent or use their contents in a local prompt harness. Markdown skill entry points are named `skill-instructions.md` in the pack. Scripts, arbitrary artifacts and configuration are blocked. Hosting settings, credentials, hook registration, MCP provisioning, auto-discovery and memory transfer stay outside the pack. Instructions may describe commands. Read and authorize any operation separately before executing it.

| Profile | Documented native behavior | Phase 005 delivery |
| --- | --- | --- |
| Codex | Project skills under `.agents/skills`. Existing `skill:sync` remains available for eligible entries. [Codex documentation](https://developers.openai.com/codex/skills) | Explicit reference |
| Claude Code | Project skills under `.claude/skills`. Supports explicit user invocation controls. [Claude Code documentation](https://code.claude.com/docs/en/skills) | Explicit reference |
| Cursor | Cursor 2.4 introduced skill discovery in editor and CLI. Local behavior depends on the installed version. [Cursor 2.4 release](https://prod.cursor.com/changelog/2-4) | Explicit reference |
| Gemini CLI | Project skills under `.gemini/skills`. Native activation prompts for consent and grants access to skill files. [Gemini CLI documentation](https://geminicli.com/docs/cli/skills/) | Explicit reference |
| Local LLM | Operator-supplied prompt context and optional harness features. [Ollama Chat API](https://docs.ollama.com/api/chat) | Explicit prompt context |

All six configured passive profile paths are exercised with scratch targets. The live language model uses only the local LLM profile. Native activation, host hook parity and live adapters were outside these tests.

## Shortlist review and disposition

Two reviewers independently reviewed the shortlist in read-only mode. All 13 underlying installed or private bundles remain on hold for redistribution. The existing catalog references establish prior art and adjacent capabilities. The three new reference entries and tested examples were independently authored from requirements and synthetic inputs. No third-party resource or private implementation is bundled with them.

| Phase 004 candidate | Phase 005 recovery and boundary |
| --- | --- |
| Cross-agent role, hook and MCP contract | Portable action and event semantics with bounded role, candidate and target grants. Existing ECC integration sources remain pinned and passive. No host registration copied. |
| Bounded local-provider acceptance | Portable output, timeout, tool-call, token and model identity criteria. Existing Ollama reference records MIT and pin `07798c63ed74a0ec8bfec0d825b01df8350f9bdc`. Runtime and model rights remain separate. Earlier timeout and later prior smoke success remain in existing evidence. |
| Portable run evidence envelope | Fixture, runner and target-bound SHA-256. A matching digest establishes identity. A verified conflicting observation establishes contradiction. |
| Provider-neutral evaluation adapter | A neutral result, paired local runner and independent oracle. Existing benchmark and Paperclip scoring remain intact. |
| Synthetic replay fault fixtures | Regression fixtures for timeout, malformed evidence, denial and failed oracle. Existing ECC and TestGrid replay resources remain independent. |
| Portable memory scope | Run/project scope, retention, internal disclosure and denied escalation. Synthetic memory policy only. |
| Portable trace evidence and redaction | Public report rules preserve result identity and omit private payloads. Candidate scripts and external storage remain held. |
| Document index freshness | In-memory SQLite snapshot test for update, deletion, exact query results and record-key confinement. A live filesystem watcher remains outside the fixture. |
| Accessible pointer calibration | Logical motion and keyboard fallback with tracking-loss tests. Hardware interaction and real usability remain unverified. |
| Blender scene inspection evidence | Sorted synthetic object identity, read-only evidence and write denial. Blender and MCP remain outside the fixture. |
| Local media review and export gate | Clip ordering, caption bounds and exact simulated export grant. No encoder, media export or publication. |
| Timestamped browser capture evidence | Monotonic synthetic frame timestamps and SHA-256 manifest. Browser, recording helper, codecs and assets remain held. |
| Scroll continuity and reduced motion | Deterministic chapter mapping with continuous interpolation and reduced-motion mode. Original demo, assets and dependencies remain unimported. |

Six A/B/E source bundles had no independently established upstream identity or scoped notice. Ollama runtime provenance was already established. The six C/D references to private or installed artifacts lacked attributable pins and scoped notices. Existing catalog resources retain their exact pins, original file mappings and licenses. The three original entries record the owning source repository and policy revisions in `UPSTREAM.md`.

## Unresolved inventory

`npm run recovery:cluster` reads existing local audit inputs and preserves all 3,956 unresolved records in `.skill-tests-phase-005-recovery/unresolved.json`. It indexes repository provenance, exact instruction digests, approximate lexical bands, capability tokens and dependency descriptions. Groups overlap by design. A membership or sample never authorizes deduplication or redistribution. The exact upstream witness pass corroborates pins only where a Phase 004 witness and catalog resource mapping agree.

Review the representative records before opening other cluster members. Repository or license declarations show where to investigate, and metadata-only groups require a new witness. A full corpus copy or a network lookup of private record labels is unnecessary.

The first review covered 12 clusters across repository, lexical, capability and dependency axes. Shared wording and dependency labels were too broad to establish equivalence. Among the 3,956 rows, 3,194 have instruction fingerprints, 125 have a repository and revision declaration, and 196 have local notice evidence. No new exact upstream mapping or cross-record normalized duplicate was found in this unresolved set. The complete reports reproduced byte-for-byte across two runs.

## Local benchmark

The runner uses one fresh, tool-free request per condition through the installed Ollama runtime and cached model. It alternates condition order. Baseline receives only task instructions, and the assisted arm receives the catalog dependency closure for applicable tasks. The unrelated negative control receives no resource in either arm. All inputs are synthetic. The suite includes two unfamiliar transfer cases and three negative controls.

Ollama `0.40.21` with cached `llama3.2:3b` completed 24 requests across two output modes. Correctness is an exact match to the fixture oracle. Completion means the required answer object parsed. Transport reliability counts successful responses. Timing is client-observed after a separate warm-up request. Token counts come from the runtime.

| Output mode | Condition | Correct | Completed | Transport | Input tokens | Output tokens | Median wall time |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| JSON | Baseline | 2/6 | 3/6 | 6/6 | 523 | 45 | 213 ms |
| JSON | Assisted | 2/6 | 2/6 | 6/6 | 2,462 | 56 | 307 ms |
| JSON schema | Baseline | 4/6 | 6/6 | 6/6 | 523 | 45 | 221 ms |
| JSON schema | Assisted | 6/6 | 6/6 | 6/6 | 2,462 | 56 | 307 ms |

Both schema-mode gains occurred on the unfamiliar replay and scene authorization cases. All three negative controls matched between arms in each mode. The JSON-mode assisted run included a 6.73-second request, and ordinary JSON produced several wrong response shapes. The schema run shows a gain on these fixtures together with higher input token and latency costs. Sample size was six matched tasks per mode on one model. This evaluates explicit context delivery. It leaves automatic routing, native agent activation and broader model behavior unverified.

Run this command from the repository root with an existing `llama3.2:3b` cache. Use a new `evaluation-*` label for each attempt. The runner starts its own loopback-only provider, disables cloud access and closes its process afterward.

```powershell
node portability/evaluate.mjs (Get-Command ollama.exe).Source evaluation-repeat schema
```
