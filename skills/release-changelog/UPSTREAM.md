---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: .agents/skills/release-changelog
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Paperclip source or matching instance at the pinned revision
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds repository-specific operating or
  development guidance beyond the prior Batch 001-A entries.
validation: Verified pinned Git blobs, portable paths, local references and
  license notices. App commands, authenticated services and model execution were
  not run.
review: Inspected the pinned entry and mapped resource types, external calls,
  access to credentials and potential workspace side effects. Use reviewed
  upstream checkout dependencies for app commands. Source license does not cover
  model weights or separately licensed assets.
catalog:
  kind: skill
  capabilities:
    - release changelog
    - Generate the stable Paperclip release changelog at releases/vYYYY.MDD.P.md
      by reading commits, changesets, and merged PR context since the last
      stable tag.
  compatibility:
    - Codex
    - Paperclip
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/doc/RELEASING.md:
      description: RELEASING from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for release changelog.
  omittedResources:
    - sourcePath: .github/workflows/canary-finalize.yml
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .github/workflows/docker-merge-group.yml
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .github/workflows/docker.yml
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .github/workflows/merge-queue-checks.yml
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .github/workflows/release-smoke.yml
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: .github/workflows/release.yml
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/CHANNELS.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/PUBLISHING.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/RELEASE-AUTOMATION-SETUP.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: doc/RELEASE-CHECKLIST.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: package.json
      reason: Paperclip package manifest is retained with paperclip-evals and
        create-agent-adapter.
    - sourcePath: scripts/cloud-readiness-runner-loss.mjs
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: scripts/confirm-canary-publication.sh
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: scripts/create-github-release.sh
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: scripts/release-package-map.mjs
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: scripts/release.sh
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: scripts/rollback-latest.sh
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: scripts/verify-canary-provenance.mjs
      reason: Linked repository material is accessible from the pinned source checkout.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: .agents/skills/release-changelog/SKILL.md
    mode: "100644"
    sha256: 5ddaea5641746f3b1bc49547327c42a6be9ca293b3c809fda916c8d7d4469446
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  references/upstream/doc/RELEASING.md:
    sourcePath: doc/RELEASING.md
    mode: "100644"
    sha256: 20c69b38d4c5cddf2ed2323467c3c79ea031acaeceb03691ab7a223d147fcef9
---

# Upstream
