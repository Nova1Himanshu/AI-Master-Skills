# AI Master Skills

Each skill lives under `skills/<name>/` and has a `SKILL.md` entry point. Its `UPSTREAM.md` records provenance, licenses, dependencies, local changes, and review results.

## Skill index

<!-- skill-index:start -->
| Skill | Use it for | Upstream pin | Licenses | Validation |
| --- | --- | --- | --- | --- |
| [yt-dlp](skills/yt-dlp/SKILL.md) | Inspect available formats and save authorized video, audio, or subtitles from a supported media URL using the yt-dlp CLI. Use for individual items the user owns, has permission to download, or can download under an applicable license. | [6f73a8d1664a](https://github.com/yt-dlp/yt-dlp/commit/6f73a8d1664a58cdef8c25f01ffb5ab9cf730408) | Unlicense (source and base PyPI distributions), GPLv3+ (PyInstaller binaries), ISC and MIT notices (some bundled releases) | Registry metadata and local references checked. Media operations were outside the initialization scope. |
<!-- skill-index:end -->

The machine-readable index is [SKILL_INDEX.json](SKILL_INDEX.json).

## Repository commands

Run these commands from the repository root with Node.js 22 or newer, npm, and Git.

```sh
npm ci --ignore-scripts
npm run validate
npm run index:generate
npm run index:check
npm test
```

Validation checks YAML metadata, provenance fields, listed license files, relative Markdown links, regular file types, and portable paths. It detects duplicate skill names, normalized instruction bodies, and canonical vendored repository paths. It reads skill files as data. Behavioral tests and license and security decisions belong in the recorded review.

## Importing a skill

Use a trusted local clone of the verified upstream GitHub repository with the exact commit available. Keep the manifest outside the registry. The `files` object maps explicitly selected upstream paths to paths inside the new skill. Include required license, copyright, and attribution files, including notices for bundled resources. When upstream has no compatible entry point, supply an `instructions` string containing the complete local `SKILL.md` and describe the adaptation in `changes`.

```json
{
  "name": "example-skill",
  "files": {
    "skills/example-skill/SKILL.md": "SKILL.md",
    "LICENSE": "LICENSE"
  },
  "upstream": {
    "kind": "vendored",
    "repository": "https://github.com/example-owner/example-repo",
    "commit": "0123456789abcdef0123456789abcdef01234567",
    "sourcePath": "skills/example-skill",
    "licenses": ["MIT"],
    "licenseFiles": ["LICENSE"],
    "dependencies": [],
    "changes": "Copied the skill and the repository license.",
    "validation": "<checks, results, and remaining limitations>",
    "review": "<license scope and security review findings>"
  }
}
```

```sh
npm run skill:import -- path/to/manifest.json path/to/upstream
npm run skill:import -- path/to/manifest.json path/to/upstream --apply REVIEWED_FINGERPRINT
npm run validate
```

The preview prints the exact commit, selected paths, Git modes, SHA-256 hashes, and a fingerprint. Inspect those files at the pinned commit before applying. Review instructions, dependencies, external calls, sensitive data access, and filesystem side effects. Run applicable behavioral checks in isolation and record the results before integration. Re-run the preview after any manifest change. The importer reads committed blobs from the local clone, rejects symlinks, submodules, and nested agent instructions, and writes the selected files to a new skill directory without running them. Stage the import with `git -c core.autocrlf=false add -- skills/<name>/` to preserve source bytes. On Windows, use `git update-index --chmod=+x -- <file>` to preserve the reviewed executable bits.

## Parallel imports

The coordinator records the assignments and starts two worktrees at the same revision of `main`. Use a unique branch and worktree path for each batch.

```sh
git rev-parse main
git worktree add -b codex/import-a ../skills-import-a BASE_SHA
git worktree add -b codex/import-b ../skills-import-b BASE_SHA
```

Give each worker disjoint skill directories. Each worker installs dependencies in their worktree, validates the registry, and commits only assigned paths. The coordinator reviews and cherry-picks the skill commits, regenerates both indexes once, runs all checks, and pushes the integrated branch. See [AGENTS.md](AGENTS.md) for the full review workflow.

## Sync to Codex

```sh
npm run skill:sync -- yt-dlp
npm run skill:sync -- yt-dlp --apply
```

Use `--all` to select every skill or `--target <directory>` to test a different destination. The default destination is `$CODEX_HOME/skills` when set and `~/.codex/skills` otherwise. Preview is the default. Applying copies complete skills, skips byte-identical installations, and reports conflicts with existing global skills for manual resolution.
