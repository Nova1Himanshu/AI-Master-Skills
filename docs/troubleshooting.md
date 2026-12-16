# Troubleshooting

## Node.js or npm script fails

Use Node.js 22 or newer, then restore dependencies:

```powers
node --version
npm ci --ignore-scripts
npm run validate
```

Do not use `--ignore-scripts` to hide a dependency failure; it is a recovery choice for package setup when post-install scripts are not required.

## Catalog is stale

```powers
npm run index:generate
npm run index:check
npm run validate
```

The generated catalog table lives in `docs/catalog.md`. `SKILL_INDEX.json` is its machine-readable companion.

## A skill cannot be discovered

```powers
npm run --silent skill:discover -- <keywords> --limit 5
npm run --silent skill:inspect -- <entry-name>
```

Check `activation`: `reference` entries are not native activation candidates. Check `verification`: static or unverified entries may lack live behavior evidence.

## Installation says a pack already exists

The installer refuses to overwrite an existing pack. Preview the pack, read the conflict and choose a different `--id`, then verify or roll back the old pack explicitly.

## Update or rollback hash mismatches

- Re-run the preview to obtain the exact candidate SHA-256.
- Re-run verification to obtain the exact installed SHA-256.
- Pass the SHA-256 unchanged; do not substitute a commit, branch or digest from another target.
- If a resource or file was changed locally, restore or inspect it before rollback.

## Recover an interrupted passive update

Updates keep a checksum-bound recovery receipt and separate staging/archive directories. Run recovery explicitly after a process interruption:

```powers
npm run setup -- recover --profile <profile> --id <pack-id> --target <workspace>
```

Recovery is idempotent:

- If the old pack is still active, partial staging is removed.
- If the old pack was archived, recovery checks its manifest against the previous SHA-256 in the receipt and verifies every resource before restoring it.
- If the candidate and its SHA-256 were fully published, recovery confirms and retains that successful update.
- If the receipt or expected archive is missing, changed, incomplete, unsafe or ambiguous, recovery stops and preserves the current installation and recovery files for inspection.

Recovery never changes unmanaged files beside the pack. It requires the exact profile and pack ID and keeps the old pack available in the archive until rollback or later cleanup.

## Passive pack contains an unexpected resource

Stop before installation. Inspect `UPSTREAM.md`, licenses and `catalog-activation.json`. The passive pack may block executable resources by design. It is not a host integration installer.

## A native host does not detect a skill

The repository does not promise live host parity. Verify the host-specific skill path and version:

| Host | Documented path |
| --- | --- |
| Codex | `.agents/skills/<id>/SKILL.md` or existing `skill:sync` |
| Claude Code | `.claude/skills/<id>/SKILL.md` |
| Cursor | `.cursor/skills/<id>/SKILL.md` |
| Gemini CLI | `.gemini/skills/<id>/SKILL.md` |
| Antigravity | `.agents/skills/<id>/SKILL.md` |

## Permission or symlink refusal

Passive setup requires a real target directory without a symlink or junction at the management root or its ancestors. Create the workspace first, preserve existing files and retry with an ordinary directory.
