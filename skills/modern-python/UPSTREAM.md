---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/modern-python/skills/modern-python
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
    - modern python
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
  SKILL.md:
    sourcePath: plugins/modern-python/skills/modern-python/SKILL.md
    mode: "100644"
    sha256: ef774b925eb1d1fc12e4f5ddc3f5ad925ecd795315827447228c70cc44c6170c
  agents/openai.yaml:
    sourcePath: plugins/modern-python/skills/modern-python/agents/openai.yaml
    mode: "100644"
    sha256: f56c544187af5bd3c76f1cd082619644090ab7b6d8abe77d4d3115d39dced5c1
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/modern-python/skills/modern-python/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  references/dependabot.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/dependabot.md
    mode: "100644"
    sha256: d3678e32472305c0ef136bca99b26c3f75554d63675930e396f26a91a97451ad
  references/migration-checklist.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/migration-checklist.md
    mode: "100644"
    sha256: 58c947e6200a91f350c9adc898af7fc6263fda41d36ae81ffd4dd923b3a1015e
  references/pep723-scripts.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/pep723-scripts.md
    mode: "100644"
    sha256: c348b136613a4fed8f623d6013c0c6413d2c24f2973b2e5f85b80ecc68646045
  references/prek.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/prek.md
    mode: "100644"
    sha256: 4be1c181c71aab64ba58573242a1c451d576a5c61ceeb400bb5827f4e1f9532a
  references/pyproject.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/pyproject.md
    mode: "100644"
    sha256: aec906835ec687024700d31e5c146baaabc9524129384304857b3aa81809401b
  references/ruff-config.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/ruff-config.md
    mode: "100644"
    sha256: 8d247862f1beaf76816ed6775f5a0c8dc96d74c7f2b71bbf1aaedc4937373b17
  references/security-setup.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/security-setup.md
    mode: "100644"
    sha256: 32d6754a87d5006f923706d10446cc617cb22d36cfc30b55d39bd7f4c61d864c
  references/testing.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/testing.md
    mode: "100644"
    sha256: 82e36068fbf28a9615d3c96e5d946e304ce8f89ae1ba7475d20934501d55b0d9
  references/uv-commands.md:
    sourcePath: plugins/modern-python/skills/modern-python/references/uv-commands.md
    mode: "100644"
    sha256: 348cd69e8c780a0c7d54a2fac3c2956c7efe5630229782753da1685416672cdc
  templates/dependabot.yml:
    sourcePath: plugins/modern-python/skills/modern-python/templates/dependabot.yml
    mode: "100644"
    sha256: a85ede8ff9cc3a2f63cb1fba24e65c36a5885ecc95722af15157dc5258f28a12
  templates/pre-commit-config.yaml:
    sourcePath: plugins/modern-python/skills/modern-python/templates/pre-commit-config.yaml
    mode: "100644"
    sha256: 18efd067e75cba5fc71705c2f90c548a03c3cded4cd2a7f9b4a1d617e115db0d
---

# Upstream
