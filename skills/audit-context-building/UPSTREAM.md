---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/audit-context-building/skills/audit-context-building
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies:
  - Claude Workflow harness for the retained optional workflow; static context
    review can be done directly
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
    - audit context building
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
  references/plugin/agents/function-analyzer.md:
    sourcePath: plugins/audit-context-building/agents/function-analyzer.md
    mode: "100644"
    sha256: d450f462b63dac6858015340a2e047293851d7e3c671725792d9770dca107d29
  SKILL.md:
    sourcePath: plugins/audit-context-building/skills/audit-context-building/SKILL.md
    mode: "100644"
    sha256: 33fa693dc6e166cfa4919e4373cb6578c009d296234c2ae7cb3cd4e79b443765
  agents/openai.yaml:
    sourcePath: plugins/audit-context-building/skills/audit-context-building/agents/openai.yaml
    mode: "100644"
    sha256: 1d66ff830ff41ce751286d588a0ffeb95ed56d1b42e279fa2c8eebff10f4e59e
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/audit-context-building/skills/audit-context-building/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  resources/ANALYSIS_FORMAT.md:
    sourcePath: plugins/audit-context-building/skills/audit-context-building/resources/ANALYSIS_FORMAT.md
    mode: "100644"
    sha256: 029532945776fb0fcbc866f19cd6114fe4152cd3dea1c0f44b266ec13a2cc6e8
  resources/DOMAIN_NOTES.md:
    sourcePath: plugins/audit-context-building/skills/audit-context-building/resources/DOMAIN_NOTES.md
    mode: "100644"
    sha256: ca3090f7f8d18f7145b253b283f5d33c36b314cea231aae8466bf23f122e2ed1
  resources/FUNCTION_MICRO_ANALYSIS_EXAMPLE.md:
    sourcePath: plugins/audit-context-building/skills/audit-context-building/resources/FUNCTION_MICRO_ANALYSIS_EXAMPLE.md
    mode: "100644"
    sha256: 3351010d83b61bfb34a0359498f153817fdfa6528cead54536b06e035ff2399c
  references/plugin/workflows/audit-context.js:
    sourcePath: plugins/audit-context-building/workflows/audit-context.js
    mode: "100644"
    sha256: 71cd025216e2589fee1e1a0ffe215fb7bbeaf22751dc7417ca6ce74497e6d0b3
---

# Upstream
