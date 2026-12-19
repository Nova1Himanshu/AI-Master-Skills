---
kind: vendored
repository: https://github.com/paperclipai/paperclip
commit: 6678554a5acc0ff9a0c4b412acbab1c5586afec5
sourcePath: skills/paperclip
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Paperclip checkout at the pinned revision
  - Node.js 24.11+
  - pnpm 9.15.4
  - Application runner and services specified by the chosen workflow
changes: Preserved the original runtime instructions and reference documents as
  a knowledge entry. Preserved the pinned dependency lock and selected workflow
  definitions outside .github. Original live helper entry remains held.
validation: Pinned object identity, Windows paths, resource links, catalog
  schema and license reviewed. Workflow definitions were inspected as data. The
  app, hosted CI and live helper paths were not run.
review: Source files carry the upstream MIT license. Workflow definitions can
  create jobs, read injected secrets or use hosted services in their original
  location. This catalog stores them as inert references. Use the full pinned
  checkout for operational execution.
catalog:
  kind: knowledge
  description: Read the pinned Paperclip runtime, task API and workflow reference,
    with exact dependency manifests and representative Linux and Windows runner
    CI definitions.
  capabilities:
    - Paperclip task API
    - Paperclip runner and Windows CI
    - Paperclip issue documents
    - Paperclip agent control plane
  compatibility:
    - Paperclip
    - GitHub Actions
  entryPoints:
    - runtime-guide.md.txt
    - references/api-reference.md
  verification: static
  resources:
    runtime-guide.md.txt:
      type: documentation
      description: Original Paperclip runtime instructions. Read the section for the
        task and resolve the relevant reference or full upstream checkout.
      requires:
        - references/api-reference.md
    workflows/runner-protocol-live-evals.yml:
      type: workflow
      description: Original CI workflow definition for inspection. Execute only in the
        complete matching checkout with reviewed permissions and provider
        access.
      requires:
        - dependencies/package.json.reference.txt
        - dependencies/pnpm-lock.yaml.reference.txt
        - dependencies/pnpm-workspace.yaml.reference.txt
    workflows/runner-full-stack-e2e.yml:
      type: workflow
      description: Original CI workflow definition for inspection. Execute only in the
        complete matching checkout with reviewed permissions and provider
        access.
      requires:
        - dependencies/package.json.reference.txt
        - dependencies/pnpm-lock.yaml.reference.txt
        - dependencies/pnpm-workspace.yaml.reference.txt
    dependencies/package.json.reference.txt:
      type: dependency
      description: Exact pinned Paperclip dependency manifest or lockfile.
    workflows/runner-windows.yml:
      type: workflow
      description: Original CI workflow definition for inspection. Execute only in the
        complete matching checkout with reviewed permissions and provider
        access.
      requires:
        - dependencies/package.json.reference.txt
        - dependencies/pnpm-lock.yaml.reference.txt
        - dependencies/pnpm-workspace.yaml.reference.txt
    workflows/storybook-visual.yml:
      type: workflow
      description: Original CI workflow definition for inspection. Execute only in the
        complete matching checkout with reviewed permissions and provider
        access.
      requires:
        - dependencies/package.json.reference.txt
        - dependencies/pnpm-lock.yaml.reference.txt
        - dependencies/pnpm-workspace.yaml.reference.txt
        - workflows/storybook-deploy.yml
    dependencies/pnpm-lock.yaml.reference.txt:
      type: dependency
      description: Exact pinned Paperclip dependency manifest or lockfile.
    workflows/storybook-deploy.yml:
      type: workflow
      description: Original CI workflow definition for inspection. Execute only in the
        complete matching checkout with reviewed permissions and provider
        access.
      requires:
        - dependencies/package.json.reference.txt
        - dependencies/pnpm-lock.yaml.reference.txt
        - dependencies/pnpm-workspace.yaml.reference.txt
    dependencies/pnpm-workspace.yaml.reference.txt:
      type: dependency
      description: Exact pinned Paperclip dependency manifest or lockfile.
  omittedResources:
    - sourcePath: skills/paperclip/scripts/paperclip-issue-update.sh
      reason: Helper remains held pending an isolated behavioral check of live write
        and recovery paths.
    - sourcePath: skills/paperclip/scripts/paperclip-upload-artifact.sh
      reason: Helper remains held pending an isolated behavioral check of live write
        and recovery paths.
    - sourcePath: skills/paperclip/scripts/submit-agent-commentary.mjs
      reason: Helper remains held pending an isolated behavioral check of live write
        and recovery paths.
sourceKind: tree
fileMap:
  workflows/runner-full-stack-e2e.yml:
    sourcePath: .github/workflows/runner-full-stack-e2e.yml
    mode: "100644"
    sha256: 3e559ddf69ab5a580d93529d37c134e27251e9e93d193c6eb6ac0b4465fcf793
  workflows/runner-protocol-live-evals.yml:
    sourcePath: .github/workflows/runner-protocol-live-evals.yml
    mode: "100644"
    sha256: 7985476ea416889f9ba3fe3e59a54009dcaba9e03d94d2a39bd1445f84419d50
  workflows/runner-windows.yml:
    sourcePath: .github/workflows/runner-windows.yml
    mode: "100644"
    sha256: 660882ce10490822db72818b9d04faf2aaaf21be00fc516b2de7638d70ff3b8f
  workflows/storybook-deploy.yml:
    sourcePath: .github/workflows/storybook-deploy.yml
    mode: "100644"
    sha256: 0da3a8a457946ef093aeadfeffb71019b5681898115dc0c9a31b66ce0d22387e
  workflows/storybook-visual.yml:
    sourcePath: .github/workflows/storybook-visual.yml
    mode: "100644"
    sha256: 6e9eb32c2f942fb1570a712e7cba81e1d04ea4145c56fb2bfe5044fa67d89c40
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7f8a27f0979bded50e240caa8c8c29f3088ddf87032cb83e5a9732bff91d18b4
  dependencies/package.json.reference.txt:
    sourcePath: package.json
    mode: "100644"
    sha256: ae5477c60152b25b91961ca36ba9006f729d250bf70476a0c09d974f8ecbfdab
  dependencies/pnpm-lock.yaml.reference.txt:
    sourcePath: pnpm-lock.yaml
    mode: "100644"
    sha256: d44e2238d0db22352b3fc884c409a47cd769b83ecec2ac5288ac1bc9ddea5eb3
  dependencies/pnpm-workspace.yaml.reference.txt:
    sourcePath: pnpm-workspace.yaml
    mode: "100644"
    sha256: 0037fcf2027577d662505981d4df5a6acb5a16c8830da04511c542154862012f
  runtime-guide.md.txt:
    sourcePath: skills/paperclip/SKILL.md
    mode: "100644"
    sha256: 6a06f4636e2c7bb40ae73dd84be8f4c59c35ebfd36b56d49facaea27d8d15ca6
  references/api-reference.md:
    sourcePath: skills/paperclip/references/api-reference.md
    mode: "100644"
    sha256: 6f93e0cbd58bfc64982fc35885edc1f7f62e0684d35b917e01b62bcb5018c7b6
  references/artifacts.md:
    sourcePath: skills/paperclip/references/artifacts.md
    mode: "100644"
    sha256: feb691e0c7ccb1f12bd9a2e4a9bf9c516c0d270b944b5f1e8ec3c2c2f7cad5d2
  references/cases.md:
    sourcePath: skills/paperclip/references/cases.md
    mode: "100644"
    sha256: d5c23494a5611efa3cbf0cbb833d0ac042d73cff96770659ab34fffc956bc77e
  references/company-skills.md:
    sourcePath: skills/paperclip/references/company-skills.md
    mode: "100644"
    sha256: 2503ea1e48416f3fe770871b3e4a192fa1a4f1cccfa6fcb322fd31654371ff17
  references/issue-documents.md:
    sourcePath: skills/paperclip/references/issue-documents.md
    mode: "100644"
    sha256: 4514fe49d45a77fa865f5f35afd6a5cd7465108363bc8cbd7c5b41eacf744189
  references/issue-workspaces.md:
    sourcePath: skills/paperclip/references/issue-workspaces.md
    mode: "100644"
    sha256: 5ea2aecb3c2b0169a3f4e5cda0ffc6843c3dfa82e285893c32f9c5c7583e4b46
  references/routines.md:
    sourcePath: skills/paperclip/references/routines.md
    mode: "100644"
    sha256: 4a4151dac6af2bed9aa9be045118bb95f7d7b3ceff8610b91e3f1f9c1d7bf6e4
  references/run-diagnostics.md:
    sourcePath: skills/paperclip/references/run-diagnostics.md
    mode: "100644"
    sha256: 4885f3be1356eca3c5c952a7773935438606651fd67aa38c1fd6293aa6b331a3
  references/workflows.md:
    sourcePath: skills/paperclip/references/workflows.md
    mode: "100644"
    sha256: b3d9f86ed9e59048957d65b528ef173bd3c629dff4229e319498e0a5b6bf54f2
---

# Upstream
