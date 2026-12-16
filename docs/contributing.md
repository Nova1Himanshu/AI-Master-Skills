# Contributing

## Before changing the catalog

1. Work on a clean feature branch or an isolated worktree.
2. Inspect the relevant `SKILL.md`, `UPSTREAM.md`, license and declared resources.
3. Confirm that the change adds distinct instructions or a tested workflow.
4. Preserve exact upstream bytes and notices when vendoring.
5. Keep executable hooks, credentials and service configuration outside passive resources unless the repository has separately reviewed and documented activation.

## Repository checks

```powers
npm ci --ignore-scripts
npm run validate
npm run index:generate
npm run index:check
npm test
```

Catalog table changes belong in `docs/catalog.md` through `npm run index:generate`; do not edit generated rows manually.

## Adding or updating a skill

- Use lowercase, hyphenated entry names.
- Preserve an entry point as `SKILL.md` for native skill imports.
- Add `UPSTREAM.md` with repository, exact 40/64-character commit, source path, license, dependencies, changes, validation and review boundary.
- Declare resource types and dependencies accurately.
- Add focused tests for behavior the code changes introduce.
- Do not add a live provider, account, network call or hook as an import side effect.

## Import and review rules

Use the manifest workflow in [README.md](../README.md#importing-a-skill). Pinned imports must be reviewed for file modes, symlinks, secrets, network effects and external dependencies. Hold unclear redistribution rights or unresolved security concerns.

The batch import requirements and coordinator workflow are in [AGENTS.md](../AGENTS.md). A shared-branch integration requires the owner’s approval of the exact candidate and target tip.

## Documentation

Use descriptive headings, short examples and links that work from the repository. Run `npm run docs:check`, and verify every setup command against a scratch target. Generated catalogs must remain machine-readable and consistent.
