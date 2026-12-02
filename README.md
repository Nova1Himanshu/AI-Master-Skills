# AI Master Skills

Each catalog entry lives under `skills/<name>/`. Native Codex skills have a `SKILL.md` entry point. Tools, technical knowledge, workflows, examples, and reusable projects can declare their own entry points. Each entry's `UPSTREAM.md` records provenance, licenses, dependencies, local changes, and review results.

## Skill index

<!-- skill-index:start -->
| Entry | Kind | Use it for | Upstream pin | Licenses | Validation |
| --- | --- | --- | --- | --- | --- |
| [yt-dlp](<skills/yt-dlp/SKILL.md>) | skill | Inspect available formats and save authorized video, audio, or subtitles from a supported media URL using the yt-dlp CLI. Use for individual items the user owns, has permission to download, or can download under an applicable license. | [6f73a8d1664a](<https://github.com/yt-dlp/yt-dlp/commit/6f73a8d1664a58cdef8c25f01ffb5ab9cf730408>) | Unlicense (source and base PyPI distributions), GPLv3+ (PyInstaller binaries), ISC and MIT notices (some bundled releases) | Registry metadata and local references checked. Media operations were outside the initialization scope. |
<!-- skill-index:end -->

The machine-readable index is [SKILL_INDEX.json](SKILL_INDEX.json).

## Find and load resources

```sh
npm run --silent skill:discover -- subtitles --limit 3
npm run --silent skill:discover -- --kind workflow --type template
npm run --silent skill:inspect -- yt-dlp
```

`skill:discover` searches the generated index using entry names, descriptions, capabilities, dependencies, compatibility tags, and resource metadata. It returns up to five matching entries by default and up to three resource paths per entry. Add `--kind`, `--type`, or an exact `--compatibility` tag to narrow the results. `skill:inspect` returns one entry's metadata, including resource dependencies, provenance and omissions. Open the returned entry point or resource only when it fits the task. Both commands read the index alone, so check it after editing the registry.

## Repository commands

Run these commands from the repository root with Node.js 22 or newer, npm, and Git.

```sh
npm ci --ignore-scripts
npm run validate
npm run index:generate
npm run index:check
npm test
```

Validation checks YAML metadata, provenance fields, listed license files, relative Markdown links, resource dependencies, regular file types, and portable paths. It detects duplicate entry names, normalized native instructions, and canonical vendored repository paths. It reads files as data. Behavioral tests and license and security decisions belong in the recorded review.

## Importing a skill

Use a trusted local clone of the verified upstream GitHub repository with the exact commit available. Keep the manifest outside the registry. The `files` object maps exact Git paths from anywhere in that commit to portable paths inside the new entry. `sourcePath` identifies the primary upstream file or directory. Include shared scripts, templates, docs, manifests and lockfiles the entry needs, alongside applicable license, copyright, and attribution files. Supply an `instructions` string with a complete local `SKILL.md` when adapting an upstream resource into a native skill. Describe the adaptation in `changes`.

```json
{
  "name": "example-skill",
  "files": {
    ".agents/skills/example-skill/SKILL.md": "SKILL.md",
    ".github/workflows/build.yml": "workflows/build.yml",
    "shared/package.sh": "scripts/package.sh",
    "LICENSE": "LICENSE"
  },
  "upstream": {
    "kind": "vendored",
    "repository": "https://github.com/example-owner/example-repo",
    "commit": "0123456789abcdef0123456789abcdef01234567",
    "sourcePath": ".agents/skills/example-skill",
    "licenses": ["MIT"],
    "licenseFiles": ["LICENSE"],
    "dependencies": ["Bash"],
    "changes": "Copied the skill and the repository license.",
    "validation": "<checks, results, and remaining limitations>",
    "review": "<license scope and security review findings>",
    "catalog": {
      "kind": "skill",
      "capabilities": ["package build artifacts"],
      "compatibility": ["Codex", "Linux"],
      "entryPoints": ["SKILL.md"],
      "verification": "static",
      "resources": {
        "workflows/build.yml": {
          "type": "workflow",
          "description": "Example CI job for packaging artifacts.",
          "requires": ["scripts/package.sh"],
          "licenses": ["MIT"]
        }
      },
      "omittedResources": [
        { "sourcePath": "examples/optional.md", "reason": "Demonstrates a separate use case." }
      ]
    }
  }
}
```

```sh
npm run skill:import -- path/to/manifest.json path/to/upstream
npm run skill:import -- path/to/manifest.json path/to/upstream --apply REVIEWED_FINGERPRINT
npm run validate
```

The preview prints the exact commit, selected paths, Git modes, SHA-256 hashes, and a fingerprint. Inspect those files at the pinned commit before applying. Review instructions, dependencies, external calls, sensitive data access, and filesystem side effects. Run applicable behavioral checks in isolation and record the results before integration. Re-run the preview after any manifest change.

Git paths under `.agents/`, `.github/`, and other control directories may be read from a pin. Store workflows and agent-instruction examples under ordinary catalog paths such as `workflows/build.yml` and `references/agent-setup.md`. The importer rejects local control directories, nested skill entry points, symlinks, and submodules. It never runs imported files. The generated file map preserves exact source paths, modes, and hashes. For relocated Markdown references, the validator can resolve the original target through that map or a recorded omission. Use the catalog to locate the relocated file, or supply a local guide with working links. Stage imported files with `git -c core.autocrlf=false add -- skills/<name>/` to preserve source bytes. On Windows, restore reviewed executable bits with `git update-index --chmod=+x -- <file>`.

`catalog.kind` accepts `skill`, `tool`, `knowledge`, `workflow`, `example`, and `project`. For kinds other than `skill`, supply a description and local entry points and use a guide, program, or project file as the primary entry point. Preserve the usable source tree and dependency manifests for a complete tool or project. Use a pinned reference and record omissions when redistribution or verification limits what you can retain. Edges in `resources.<path>.requires` point to retained local files. Put external dependencies in `upstream.dependencies`. The registry infers resource types unless an entry overrides them. Status `tested` means the reviewer recorded a behavioral check, `static` means static review, and `unverified` indicates no structured status was supplied. Explicit `omittedResources: []` records an empty omission list. Legacy manifests and entries default to native skills and keep their existing metadata and commands.

## Parallel imports

The coordinator records the assignments and starts two worktrees at the same revision of `main`. Use a unique branch and worktree path for each batch.

```sh
git rev-parse main
git worktree add -b codex/import-a ../skills-import-a BASE_SHA
git worktree add -b codex/import-b ../skills-import-b BASE_SHA
```

Give each worker disjoint skill directories. Each worker installs dependencies in their worktree, validates the registry, and commits only assigned paths. The coordinator reviews and cherry-picks the skill commits, regenerates both indexes once, runs all checks, and pushes the integrated branch. See [AGENTS.md](AGENTS.md) for the full review workflow.

See [Batch 001 branch review and retry instructions](docs/batch-001-review.md) for Agent 1 and Agent 2.

## Sync to Codex

```sh
npm run skill:sync -- yt-dlp
npm run skill:sync -- yt-dlp --apply
```

Use `--all` to select every native skill or `--target <directory>` to test a different destination. The default destination is `$CODEX_HOME/skills` when set and `~/.codex/skills` otherwise. Preview is the default. Applying copies complete native skills, skips byte-identical installations, and reports conflicts with existing global skills for manual resolution.
