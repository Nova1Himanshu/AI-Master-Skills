---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance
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
    - spec to code compliance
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
  references/plugin/agents/spec-compliance-checker.md:
    sourcePath: plugins/spec-to-code-compliance/agents/spec-compliance-checker.md
    mode: "100644"
    sha256: 20dbf4d9b8013e8c42691dab08bd4df1ac0250eb715f3a02b2270be78bc287c4
  SKILL.md:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/SKILL.md
    mode: "100644"
    sha256: eb0d91b50a9c06f50baf8763d1e23566897b9fa3e7ffcf13134eee4e1ccaefe5
  agents/openai.yaml:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/agents/openai.yaml
    mode: "100644"
    sha256: 419472a4c1f12fc061081e3ea1cb2f525776d17d0dc05e7a3c4a26d6a98099f0
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  resources/ANALYSIS_FORMAT.md:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/resources/ANALYSIS_FORMAT.md
    mode: "100644"
    sha256: 802674d5a0622fba7c32d1e480fd236f4bddcd2435841fcf48b17044d5d4d273
  resources/DIVERGENCE_RUBRIC.md:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/resources/DIVERGENCE_RUBRIC.md
    mode: "100644"
    sha256: c7192803ae5c489501788ae5be56a5dd36b3f0b64f88982bf41f69a4245303f1
  resources/DOMAIN_NOTES.md:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/resources/DOMAIN_NOTES.md
    mode: "100644"
    sha256: 435459c75d21208ea73a6cda7dfc6910efc468a903f62e20f4837d5bd8b92c4a
  resources/WORKED_EXAMPLE.md:
    sourcePath: plugins/spec-to-code-compliance/skills/spec-to-code-compliance/resources/WORKED_EXAMPLE.md
    mode: "100644"
    sha256: 7b9ff43b20ba83e1ce934bc9161b14ce58617b65a9ae9c4583026dbf0299e927
---

# Upstream
