---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis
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
    - dimensional analysis
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources:
    - sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/.calcifier/recipe.py
      reason: Optional asset or active testing resource not retained in the defensive
        workflow.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
  references/plugin/agents/arithmetic-scanner.md:
    sourcePath: plugins/dimensional-analysis/agents/arithmetic-scanner.md
    mode: "100644"
    sha256: 9083b95023653649d84a8a3a5e97f8016dabef7d07bc8ea46a1217872ea66145
  references/plugin/agents/dimension-annotator.md:
    sourcePath: plugins/dimensional-analysis/agents/dimension-annotator.md
    mode: "100644"
    sha256: 29ab595a4d4361062f542bffdf89d613eebe9a800f566fcc17788d3b7e2c049c
  references/plugin/agents/dimension-discoverer.md:
    sourcePath: plugins/dimensional-analysis/agents/dimension-discoverer.md
    mode: "100644"
    sha256: 520971dca1b7a9fbc3f6595732a4ab8af0f473452487c14f5ebfa97c9b3a2863
  references/plugin/agents/dimension-propagator.md:
    sourcePath: plugins/dimensional-analysis/agents/dimension-propagator.md
    mode: "100644"
    sha256: 4f4fe60e30e143ba94b2d388b8e20ee1f1730bff2c7fa285818ed3651bbf1457
  references/plugin/agents/dimension-validator.md:
    sourcePath: plugins/dimensional-analysis/agents/dimension-validator.md
    mode: "100644"
    sha256: 1235c0bc3377ff8efd272026ada7787a5cd1dca3bb38dc3d1f5f40b38a88046b
  SKILL.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/SKILL.md
    mode: "100644"
    sha256: e3a091ca6acd079a00044a74929153bd569731b08c24b4bbaba59203c734a67c
  agents/openai.yaml:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/agents/openai.yaml
    mode: "100644"
    sha256: 8eb086b9bef1931846cbd85a14f2803bc7597dcef78c7c03d7fe98756a82f412
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  references/annotate.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/annotate.md
    mode: "100644"
    sha256: c7d1a0987d4da875067ee8523c1a0f40984eae4c6e6b344df59d2bbf3b7f0cd9
  references/bug-patterns.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/bug-patterns.md
    mode: "100644"
    sha256: 36818df67fc45815ce288412fac6d0bdd93da5e856d7cf8dcbe56b1d255dd526
  references/common-dimensions.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/common-dimensions.md
    mode: "100644"
    sha256: 5743496a380719fc601b592abbe357c0d2d95273ae38b019ff6da28cac77ee2d
  references/dimension-algebra.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/dimension-algebra.md
    mode: "100644"
    sha256: e60adc2108c89cb698626a8c62fe3ed65480e434c00b44a2bc9f2e43deb2bfd7
  references/step1.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/step1.md
    mode: "100644"
    sha256: a8efef39c615993eb99f3d8739f640f283ef05ef9c092ef235b5082a455736d6
  references/step2.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/step2.md
    mode: "100644"
    sha256: 4b56acee23259c5528b28c035e61ce5d2db7720003a49d4c1bf0a84d18da8460
  references/step3.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/step3.md
    mode: "100644"
    sha256: e6a43d2fc5f7a7adf0df560627add775d2b3f3b3da6044d31212fc4d8948ff77
  references/step4.md:
    sourcePath: plugins/dimensional-analysis/skills/dimensional-analysis/references/step4.md
    mode: "100644"
    sha256: 5512f35bc4c458e0ea311b29397a92dc5ec4b788f9ddd4adbe7ef31c14a30f09
---

# Upstream
