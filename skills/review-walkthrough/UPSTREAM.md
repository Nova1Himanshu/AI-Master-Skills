---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/review-walkthrough/skills/review-walkthrough
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies: []
changes: Adapted the entry point for local defensive or data-sharing scope.
  Selected source resources retain exact bytes.
review: Credit Trail of Bits and contributors. The exact original source is
  identified above and in the file map. Retained material and adapted
  instructions are distributed under CC BY-SA 4.0
  (https://creativecommons.org/licenses/by-sa/4.0/). Retained host and runner
  resources require scoped review before execution.
validation: Reviewed metadata, source pin, regular file modes, bytes, local
  references, and common secret signatures. External services, install hooks and
  target environments were not run.
catalog:
  kind: skill
  capabilities:
    - review walkthrough
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources: []
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
  references/upstream-instructions.md:
    sourcePath: plugins/review-walkthrough/skills/review-walkthrough/SKILL.md
    mode: "100644"
    sha256: af098bc743979e8130ac5e98db908aec08a13ed5bda1c2288e4e5483c4a108c5
  agents/openai.yaml:
    sourcePath: plugins/review-walkthrough/skills/review-walkthrough/agents/openai.yaml
    mode: "100644"
    sha256: a992334645ef3124fcb7e71380655f472ab666a63f5fe50899b27fe4da683877
  scripts/pyproject.toml:
    sourcePath: plugins/review-walkthrough/skills/review-walkthrough/scripts/pyproject.toml
    mode: "100644"
    sha256: e0ba55df7ebe80df6d928b14818744e58897f5977c450f6a54f98abd549d80df
  scripts/render_walkthrough.py:
    sourcePath: plugins/review-walkthrough/skills/review-walkthrough/scripts/render_walkthrough.py
    mode: "100644"
    sha256: 4880c7b6da00867c1a813da727e4c6d8b10e0e3f49fa973126c02649f010cdb6
  template.html:
    sourcePath: plugins/review-walkthrough/skills/review-walkthrough/template.html
    mode: "100644"
    sha256: 1f7e456ddc34ea8331c6e9879ad667919a279c180734bdbcc8815cc3deb41742
---

# Upstream
