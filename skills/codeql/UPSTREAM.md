---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/static-analysis/skills/codeql
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies:
  - CodeQL CLI and user-selected local build environment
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
    - codeql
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
    sourcePath: plugins/static-analysis/skills/codeql/SKILL.md
    mode: "100644"
    sha256: 1a6d919ff80f83b262daf650552af6eb6d2c32b19d0c529b70efe0c116b675cf
  agents/openai.yaml:
    sourcePath: plugins/static-analysis/skills/codeql/agents/openai.yaml
    mode: "100644"
    sha256: c6efac43fae29e05e5ae324212fab758247aae62701c45e906ea03d7c3eef8ef
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/static-analysis/skills/codeql/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  references/build-fixes.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/build-fixes.md
    mode: "100644"
    sha256: e4af17ecbe5a6784e3c011fec1f093ce25e5c852cd92be97caaeaea0be10ca1a
  references/diagnostic-query-templates.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/diagnostic-query-templates.md
    mode: "100644"
    sha256: c27a979094f8de6d1d341a838de52952a98385ff75c9439a7e76ba3bb3fbe662
  references/extension-yaml-format.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/extension-yaml-format.md
    mode: "100644"
    sha256: c98903da4f21fd94816c520f6fdaba8d12e08b4bd55f85233c487e3baf39a1a6
  references/important-only-suite.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/important-only-suite.md
    mode: "100644"
    sha256: 9f2fbb57b0e02fe964ad268b11ad88c9598b38314fc008016caa615cf303b3a5
  references/language-details.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/language-details.md
    mode: "100644"
    sha256: f0857914eeabfb96929c2d1a8f086e92c0a3973cc2ac8460f371fedc2d023818
  references/macos-arm64e-workaround.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/macos-arm64e-workaround.md
    mode: "100644"
    sha256: 72d7c9fc2be8368968516857fe4e32211473b92cc8bc3ef1d28530aaf744d1fe
  references/performance-tuning.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/performance-tuning.md
    mode: "100644"
    sha256: 536473b91e8574c18a3a943df2e4328615bbabbd899c76827d345ff7be986b7d
  references/quality-assessment.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/quality-assessment.md
    mode: "100644"
    sha256: 2acbb61d487211a0d6342ef86f774de3d4e05496185d337e09cb39810bcae08a
  references/ruleset-catalog.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/ruleset-catalog.md
    mode: "100644"
    sha256: 2b139ae593865548a596fb5b78694cb09d4a1959beb5225a5d8a914155a72165
  references/run-all-suite.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/run-all-suite.md
    mode: "100644"
    sha256: bbac653d6e8ea115fa7df47307729745157bb60868939a71167c30cc18dcffb6
  references/sarif-processing.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/sarif-processing.md
    mode: "100644"
    sha256: abde04ca479a372ed134150cd9cd1fd2b45cd7b4b45386034a2b3f4d415f6f9b
  references/threat-models.md:
    sourcePath: plugins/static-analysis/skills/codeql/references/threat-models.md
    mode: "100644"
    sha256: fd4252f0fc71734ab756ff51bead1b894397bf67382b2337cbe0b0de4672cefd
  scripts/build_log.sh:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/build_log.sh
    mode: "100644"
    sha256: 83c98d08c85a96b0b46246c14f3ffbe61370f5d184338455c6c288ddcf8df5de
  scripts/check_db_quality.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/check_db_quality.py
    mode: "100644"
    sha256: fca99a149eb4689730b7d3a3314527a5716823fb5f19b6b79114f4949b726c36
  scripts/find_databases.sh:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/find_databases.sh
    mode: "100755"
    sha256: a56995c048b322bce45baf4482388a3cdf78dd59d562eca39e169c065f7f9b18
  scripts/generate_suite.sh:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/generate_suite.sh
    mode: "100755"
    sha256: 489516c52155c2061ec2a53d8190ebe474f4bdcb53ddc53b1216dc72ff7b1d9f
  scripts/pyproject.toml:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/pyproject.toml
    mode: "100644"
    sha256: c78fce8eeb7d91895dfc44296bdf547bcf77a156c8c057ae5238032883dfa41b
  scripts/test_build_log.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_build_log.py
    mode: "100644"
    sha256: 3d58186d066d0ebf8117f89dfb03d49a8db8907e43cb013bd51b7669aa478f2d
  scripts/test_build_mode_claims.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_build_mode_claims.py
    mode: "100644"
    sha256: eeddedd49a2aa33790425f828c808a0504fab66a635c7902878cac2a292db89e
  scripts/test_check_db_quality.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_check_db_quality.py
    mode: "100644"
    sha256: 842c78079bb0a033f7e3ec0d2608ac5913906c87e96132e85fb38577eb170c29
  scripts/test_find_databases.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_find_databases.py
    mode: "100644"
    sha256: eb9895c35f94ccb334997b296774dc36c5997ce520acb606bfd83b0934d4982a
  scripts/test_generation_scripts.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_generation_scripts.py
    mode: "100644"
    sha256: 9b092f2c0ebf630f21276214dc05b72b681a5c3e5e26816621e028d880cf2feb
  scripts/test_script_flags.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_script_flags.py
    mode: "100644"
    sha256: 7aa9ca403051f4bd7690ee4ce46b3d9e16050119a24b4eb2858653e489c7edeb
  scripts/test_section_pointers.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_section_pointers.py
    mode: "100644"
    sha256: 46aa000803005d5e3328b4c028b3431f67c7105997bddd15aa361a3e2511695c
  scripts/test_shell_blocks.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_shell_blocks.py
    mode: "100644"
    sha256: bf800714b9bee72292d74ac0c80acd47c00e6bb7e2624731e8b30a82c840358e
  scripts/test_suite_templates.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_suite_templates.py
    mode: "100644"
    sha256: 94028929d16a3bbcdcc4b92b5f32bda396360cbbb34198c4f2405b3397957d5d
  scripts/test_verify_query_suite.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/test_verify_query_suite.py
    mode: "100644"
    sha256: 21089b2b06407c6dcf43ff2bf44644b64ad4fd028713eadeafb92e8db8d5732d
  scripts/verify_query_suite.py:
    sourcePath: plugins/static-analysis/skills/codeql/scripts/verify_query_suite.py
    mode: "100644"
    sha256: ad1bb120201c9af5ae199d3d36a727ba12d897162f817045e8a8006e691154f8
  workflows/build-database.md:
    sourcePath: plugins/static-analysis/skills/codeql/workflows/build-database.md
    mode: "100644"
    sha256: 06794bb67182303b0c81d30b3772531537d9f986b7b2cbe2a9ffa4b4f3e230ba
  workflows/create-data-extensions.md:
    sourcePath: plugins/static-analysis/skills/codeql/workflows/create-data-extensions.md
    mode: "100644"
    sha256: f3643e4916e7586c7738c14f781e3919bce35129d75beb00812b963efbbc4673
  workflows/run-analysis.md:
    sourcePath: plugins/static-analysis/skills/codeql/workflows/run-analysis.md
    mode: "100644"
    sha256: 83b0e0bccdb7f9f3962022b4477bcc888a6728eebcd25495378a860da72930c6
---

# Upstream
