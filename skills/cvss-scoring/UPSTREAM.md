---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/cvss-scoring/skills/cvss-scoring
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies: []
changes: Preserved native skill instructions and selected upstream resources.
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
    - cvss scoring
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources:
    - sourcePath: plugins/cvss-scoring/skills/cvss-scoring/.calcifier/recipe.py
      reason: Optional asset or active testing resource not retained in the defensive
        workflow.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
  SKILL.md:
    sourcePath: plugins/cvss-scoring/skills/cvss-scoring/SKILL.md
    mode: "100644"
    sha256: 404f6b4fe6c9a55fa6b0ba590d0f637b61688e3ed671c7fb3f719fab3a0ff5e0
  references/examples.md:
    sourcePath: plugins/cvss-scoring/skills/cvss-scoring/references/examples.md
    mode: "100644"
    sha256: 45738f285bdc86b0380a06924f30813a00185ec55cf747b835fd9cb6cad5ac53
  references/metrics.md:
    sourcePath: plugins/cvss-scoring/skills/cvss-scoring/references/metrics.md
    mode: "100644"
    sha256: 6c0ac5d5edb97810b819044b7d9e7c1c5f5a8a8791784e458d8463c0e4167c21
---

# Upstream
