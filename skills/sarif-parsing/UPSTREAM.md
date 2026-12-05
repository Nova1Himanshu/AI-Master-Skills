---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/static-analysis/skills/sarif-parsing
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
    - sarif parsing
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources:
    - sourcePath: plugins/static-analysis/skills/sarif-parsing/{baseDir}/resources/fixtures
      reason: Linked auxiliary resource remains upstream if present at the pin.
    - sourcePath: plugins/static-analysis/skills/sarif-parsing/{baseDir}/resources/jq-queries.md
      reason: Linked auxiliary resource remains upstream if present at the pin.
    - sourcePath: plugins/static-analysis/skills/sarif-parsing/{baseDir}/resources/sarif_helpers.py
      reason: Linked auxiliary resource remains upstream if present at the pin.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
  SKILL.md:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/SKILL.md
    mode: "100644"
    sha256: cc5f008f40ffb8a1ae03ebd32d7234de43e828293955a0bc251b76ba249554fa
  agents/openai.yaml:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/agents/openai.yaml
    mode: "100644"
    sha256: 6385b46a44aad5b114744dbc2055ce3f6456c0e822b92a7a6c6870f2a248014e
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  resources/fixtures/codeql-no-level.sarif:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/resources/fixtures/codeql-no-level.sarif
    mode: "100644"
    sha256: edc92b09e4d8b1247ec87f081c68caa1843d8407063508ad33aab13327ba386a
  resources/fixtures/levels-on-results.sarif:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/resources/fixtures/levels-on-results.sarif
    mode: "100644"
    sha256: 625e8175a3c68d0d11f7e4c14095dddff5056d52a539e3153180cdb37ce50c6b
  resources/jq-queries.md:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/resources/jq-queries.md
    mode: "100644"
    sha256: f44ec4e219c93504ec69fdeb2c60668ee3934585e5565fffdaa43f6b224b5d6a
  resources/sarif_helpers.py:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/resources/sarif_helpers.py
    mode: "100644"
    sha256: 06d8e63849bd2b93baf31b23a33550447eed2ac457c2687f173933039e5ad247
  resources/test_sarif_helpers.py:
    sourcePath: plugins/static-analysis/skills/sarif-parsing/resources/test_sarif_helpers.py
    mode: "100644"
    sha256: 5efc4e50f3dbd81ea223049b1892653a46bce0c273904d0b04e43e449343fe17
---

# Upstream
