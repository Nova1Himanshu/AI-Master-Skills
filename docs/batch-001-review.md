# Batch 001 branch review

| Branch | Reviewed snapshot | Scope |
| --- | --- | --- |
| `skills/agent-1` | [8e4d4d9](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/8e4d4d9960a21e8486d20593ed69f6cbe9505390) | 41 entries in 139 new files |
| `skills/agent-2` | [2bf1bef](https://github.com/Nova1Himanshu/AI-Master-Skills/tree/2bf1befa2474241e468cb210fa9e7594e533cca9) | 114 entries in 1,050 new files |

- The branch paths are disjoint, and the combined registry validates with the existing `yt-dlp` entry. Name, canonical vendored source, and normalized native-instruction checks found no exact duplicates. Functionally related skills can coexist when they cover distinct workflows.
- Both branches carry their declared license files. Four files from OpenMontage, Diagram Design and MCP Apps Builder matched the bytes at their pinned upstream paths, including the separate MCP Apps Builder notice. Preserve the exact vendored bytes, including source line endings flagged by Git's whitespace check. Licensing for other assets and live behavior still depend on the per-entry review.
- The snapshots contain no Git symlinks or submodules, and a scan for common private-key and token signatures returned no matches. Static inspection found resources with network, credential, or local process behavior, including Paperclip's task bridge and helper scripts in Agent 2's branch. The coordinator did not run them. The branch review does not certify private-data absence, remote services, or runtimes.

## Update the agent branches

In each agent's existing worktree, first check `git status --short` and preserve any local edits. With a clean worktree and the agent's own branch checked out, run:

```sh
git branch --show-current
git fetch origin
git merge --no-edit origin/main
npm ci --ignore-scripts
npm run validate
```

Agent 1 uses `skills/agent-1`. Retry previously held imports from upstream `.agents/` paths and imports that need shared scripts. Recheck overlap with existing wrappers and record where a native import adds coverage. Keep third-party rights, unverified helpers, and HeyGem inference dependencies held until their terms, runtime requirements, and container pin are verified.

Agent 2 uses `skills/agent-2`. Retry the six Microsoft course skills held because of `.agents/` paths. Keep the 18 HyperFrames holds subject to per-entry review of telemetry, asset terms, and runtime behavior. Where a course or application reference is partial, map the useful reviewed resources and record remaining omissions.

For each retry, prepare a pinned manifest with the new cross-directory mappings, inspect the preview and selected Git blobs, then apply the fingerprint and run validation. If adding to an existing entry, stage the expanded import in a scratch checkout based on `origin/main` and review the file-map diff before applying the changes to the assigned skill directory. Keep existing files and notes that still serve the workflow. Commit only assigned `skills/<name>/` paths, push the agent branch, and report the commit, retained resources, and remaining holds to the coordinator.
