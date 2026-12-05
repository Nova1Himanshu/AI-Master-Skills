---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/yara-authoring/skills/yara-rule-authoring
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
    - yara rule authoring
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources:
    - sourcePath: plugins/yara-authoring/README.md
      reason: Linked auxiliary resource remains upstream if present at the pin.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
  SKILL.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/SKILL.md
    mode: "100644"
    sha256: ab54de171d618927b39c351e0e297496bf3306a86b63a84a53441f67b261455c
  agents/openai.yaml:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/agents/openai.yaml
    mode: "100644"
    sha256: e7ff4b330eb344c0805a27b6980f57b11e59e43322bbfa0116fc66d4632a9251
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  examples/MAL_Mac_ProtonRAT_Jan25.yar:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/examples/MAL_Mac_ProtonRAT_Jan25.yar
    mode: "100644"
    sha256: 3c44693a5f48e3aaf93856f80d13a21c517aec59c8e860923271b7e986cf87ae
  examples/MAL_NPM_SupplyChain_Jan25.yar:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/examples/MAL_NPM_SupplyChain_Jan25.yar
    mode: "100644"
    sha256: e3d96e3bb2154e337f9621fcd101ffaa1041f6541d2c2dc8fb925daa53940481
  examples/MAL_Win_Remcos_Jan25.yar:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/examples/MAL_Win_Remcos_Jan25.yar
    mode: "100644"
    sha256: 83fc5365924fd816f6f7b7951f64414c88792a555f33b9de9d12b0c3e4849cca
  examples/SUSP_CRX_SuspiciousPermissions.yar:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/examples/SUSP_CRX_SuspiciousPermissions.yar
    mode: "100644"
    sha256: 3dc69d6cc2614b19ad87fe1ad540d26c9ad02d2092641668579b189855c2f953
  examples/SUSP_JS_Obfuscation_Jan25.yar:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/examples/SUSP_JS_Obfuscation_Jan25.yar
    mode: "100644"
    sha256: 126e69eb062a71fd932299b6e0f9dce71835f3e0ae932980a87dc12618c0fc60
  references/crx-module.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/references/crx-module.md
    mode: "100644"
    sha256: ed75d8d5942f3d4ac23b172f52af59ff85ddaec167c5df16dfdd6aad653ee8ad
  references/dex-module.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/references/dex-module.md
    mode: "100644"
    sha256: 1fa7fb3f3d66155fd5f07f0a8f2c4d53d67c6cbd9202ad16a15e89965c9c3568
  references/performance.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/references/performance.md
    mode: "100644"
    sha256: 1a2af39a39c354d7f5db6664f74bb0d938f2a054c61de1821643b94c47388f7e
  references/strings.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/references/strings.md
    mode: "100644"
    sha256: 1a631faa2c8902182cd061818632e670b9a64c3182ea778b6f2870b7393fc5d5
  references/style-guide.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/references/style-guide.md
    mode: "100644"
    sha256: 8bbd5f52d7a66c44c78a7e941f6c8d9ebc2b3605abcdbc394b9080764f542811
  references/testing.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/references/testing.md
    mode: "100644"
    sha256: 00355d8dd53c6c55ab9ee0ab462bdfd2f5ae441121883775fcb3bdbaef8f97e5
  scripts/atom_analyzer.py:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/atom_analyzer.py
    mode: "100644"
    sha256: 4623b742f618ae5df9b47f79454b9506296784a6d49c39f403c30ae68ac1923c
  scripts/pyproject.toml:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/pyproject.toml
    mode: "100644"
    sha256: 086b6b265a2eed185c30b7e068b67b4cb1afc8f49f2d5770e21093bdb44b2245
  scripts/review.sh:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/review.sh
    mode: "100755"
    sha256: 172b842ce50c28b5c0f80953c22819bae5e667a82ac69df6273fc6771769b2c6
  scripts/test_yara_rules.py:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/test_yara_rules.py
    mode: "100644"
    sha256: 05ba6635b7eae8ce415faf829fd9143091565e4d0458ef46acdf84994deb9191
  scripts/uv.lock:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/uv.lock
    mode: "100644"
    sha256: 8b8ee0d4a90cea306a737c628333c06c0ff3240ea99bdee4c0a3cf11badcc18c
  scripts/yara_lint.py:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/yara_lint.py
    mode: "100644"
    sha256: aab811af7d690ed4a39117a2520b414a4958752fc82b7719dd951ac5a40586c3
  scripts/yara_rules.py:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/scripts/yara_rules.py
    mode: "100644"
    sha256: 59eca803ddecc9f12ce4f7bdeef40af8568e566604c93319df8630279f84f38c
  workflows/rule-development.md:
    sourcePath: plugins/yara-authoring/skills/yara-rule-authoring/workflows/rule-development.md
    mode: "100644"
    sha256: 2b562b3389cd4b33c0990322eb051dd7efda16202a6d7228fd6ec5afcc8a36b1
---

# Upstream
