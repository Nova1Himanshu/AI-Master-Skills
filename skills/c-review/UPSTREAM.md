---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/c-review/skills/c-review
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies:
  - Claude Workflow harness for optional orchestration; Python helper
    dependencies in scripts/pyproject.toml and uv.lock
changes: Relocated workflow, worker instructions, report helpers and dependency
  lockfile into the local skill; adapted entry links for the archived plugin
  layout.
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
    - c review
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources:
    - sourcePath: plugins/c-review/README.md
      reason: Linked auxiliary resource remains upstream if present at the pin.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
  references/plugin/upstream-agent-guide.md:
    sourcePath: plugins/c-review/AGENTS.md
    mode: "100644"
    sha256: 92e9e1d8765494b65efebccbb4b5c8468ba2790eef14fd6e85e855502bf301c6
  agents/c-review-worker.md:
    sourcePath: plugins/c-review/agents/c-review-worker.md
    mode: "100644"
    sha256: b8ec27017b4ca2d58b295fde42172ed073460d698b6cbe1b95cd0e258ea53a20
  scripts/assemble_findings.py:
    sourcePath: plugins/c-review/scripts/assemble_findings.py
    mode: "100644"
    sha256: bd34c140891db01b8009c20e61c204ddd6dcc5062634c1ee2db5c35bf5d4e21c
  scripts/check_ledger.py:
    sourcePath: plugins/c-review/scripts/check_ledger.py
    mode: "100644"
    sha256: a24898bd9cac8e0c74b0934a676a1332275a676bd5e26b3ffec0d74c0e31ca86
  scripts/enumerate_units.py:
    sourcePath: plugins/c-review/scripts/enumerate_units.py
    mode: "100644"
    sha256: 13bbfbfcce11d07b44534754b430580de329c5964e1795d80405749ab975723b
  scripts/findings_model.py:
    sourcePath: plugins/c-review/scripts/findings_model.py
    mode: "100644"
    sha256: 64c25a8535eb0abca19b1dfc93ab73f56616efd5892ce2dc9018306f99a60b62
  scripts/generate_sarif.py:
    sourcePath: plugins/c-review/scripts/generate_sarif.py
    mode: "100755"
    sha256: c68085761b699c15a6ae80bb95f18867b2181374b8f5033fe38278a1f5ec9d9e
  scripts/pyproject.toml:
    sourcePath: plugins/c-review/scripts/pyproject.toml
    mode: "100644"
    sha256: 48bc425e9f9469107d693f3a35007e12416c89e2ffaaecea4d0390c778634025
  scripts/render_report.py:
    sourcePath: plugins/c-review/scripts/render_report.py
    mode: "100644"
    sha256: f219ac95feccf36cc30dec5059f700686d0da3e1cf561fccbb0765a882907d00
  scripts/uv.lock:
    sourcePath: plugins/c-review/scripts/uv.lock
    mode: "100644"
    sha256: c620be7c9dcc4a8484f442fc05e5236b0a19b58bea53aab9f55ace7732088b47
  references/upstream-instructions.md:
    sourcePath: plugins/c-review/skills/c-review/SKILL.md
    mode: "100644"
    sha256: a58ba8a68c109a915fb243dca21edb11cf0cdb69c0004500cb8571eb775de246
  workflows/c-review.js:
    sourcePath: plugins/c-review/workflows/c-review.js
    mode: "100644"
    sha256: b943d67343730854d43b495016c2e6ac03e0d5ef384591a02e6a2ed3a2cd889f
---

# Upstream
