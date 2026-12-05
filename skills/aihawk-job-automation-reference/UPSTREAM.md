---
kind: vendored
repository: https://github.com/feder-cr/Jobs_Applier_AI_Agent
commit: 2e7599c35bde81936ceb70ee4c2a1a18675d2006
sourcePath: README.md
licenses:
  - MIT
licenseFiles:
  - LICENSE
  - NOTICE
dependencies:
  - AIHawk at the pinned revision
  - Python >=3.11
  - pyproject.toml contains ranges and an unpinned browser dependency
  - Full browser runtime and live connectors require separate verification
changes: Mapped original Git blobs into inert, portable text resources with the
  original path and mode recorded. Defined an inspectable catalog entry point.
validation: Parsed 43 retained Python files without importing them. Verified
  pinned file bytes and paths. Browser execution, dependencies, and live
  telemetry were not tested.
review: MIT code and upstream dataset NOTICE. Published job databases and
  provider-sourced data dumps are excluded. Keep the retained browser,
  telemetry, configuration and submission implementation inert. AIHawk dry run
  is checked after form filling, which can upload a résumé before submit is
  disabled. Use synthetic offline fixtures for review. Obtain explicit review
  and approval of the exact target, fields, documents and recipient before any
  external sharing or submission. The top-level NOTICE records separate job-data
  terms.
catalog:
  kind: knowledge
  description: AIHawk’s job discovery, ranking and ATS integration architecture,
    browser fixtures and telemetry configuration as inactive source references.
  capabilities:
    - job discovery
    - ATS plugins
    - structured application forms
    - browser automation
    - telemetry
    - privacy review
  compatibility:
    - portable reference
    - offline review
  entryPoints:
    - sources/README.md.txt
    - sources/docs/configuration.md.txt
    - sources/docs/plugins.md.txt
    - sources/docs/data-sources.md.txt
    - sources/pyproject.toml.txt
  verification: static
  resources:
    sources/upstream-github/ISSUE_TEMPLATE/bug_report.md.txt:
      type: documentation
      description: .github/ISSUE_TEMPLATE/bug_report.md at the pinned upstream revision.
    sources/upstream-github/ISSUE_TEMPLATE/config.yml.txt:
      type: configuration
      description: .github/ISSUE_TEMPLATE/config.yml at the pinned upstream revision.
    sources/upstream-github/ISSUE_TEMPLATE/data_source.md.txt:
      type: documentation
      description: .github/ISSUE_TEMPLATE/data_source.md at the pinned upstream revision.
    sources/upstream-github/ISSUE_TEMPLATE/plugin_request.md.txt:
      type: documentation
      description: .github/ISSUE_TEMPLATE/plugin_request.md at the pinned upstream revision.
    sources/upstream-github/ISSUE_TEMPLATE/site_not_working.md.txt:
      type: documentation
      description: .github/ISSUE_TEMPLATE/site_not_working.md at the pinned upstream
        revision.
    sources/upstream-github/PULL_REQUEST_TEMPLATE.md.txt:
      type: documentation
      description: .github/PULL_REQUEST_TEMPLATE.md at the pinned upstream revision.
    sources/upstream-github/workflows/jobs-database.yml.txt:
      type: workflow
      description: .github/workflows/jobs-database.yml at the pinned upstream revision.
    sources/upstream-github/workflows/posthog-dashboard.yml.txt:
      type: workflow
      description: .github/workflows/posthog-dashboard.yml at the pinned upstream revision.
    sources/upstream-github/workflows/tests.yml.txt:
      type: workflow
      description: .github/workflows/tests.yml at the pinned upstream revision.
    sources/upstream-gitignore.txt:
      type: asset
      description: .gitignore at the pinned upstream revision.
    sources/upstream-python-version.txt:
      type: dependency
      description: .python-version at the pinned upstream revision.
    sources/CHANGELOG.md.txt:
      type: documentation
      description: CHANGELOG.md at the pinned upstream revision.
    sources/CONTRIBUTING.md.txt:
      type: documentation
      description: CONTRIBUTING.md at the pinned upstream revision.
    sources/README.md.txt:
      type: documentation
      description: README.md at the pinned upstream revision.
      requires:
        - sources/pyproject.toml.txt
    sources/SECURITY.md.txt:
      type: documentation
      description: SECURITY.md at the pinned upstream revision.
    sources/docs/configuration.md.txt:
      type: documentation
      description: docs/configuration.md at the pinned upstream revision.
    sources/docs/data-sources.md.txt:
      type: documentation
      description: docs/data-sources.md at the pinned upstream revision.
    sources/docs/plugins.md.txt:
      type: documentation
      description: docs/plugins.md at the pinned upstream revision.
    sources/docs/sites.md.txt:
      type: documentation
      description: docs/sites.md at the pinned upstream revision.
    sources/pipeline/build.py.txt:
      type: script
      description: pipeline/build.py at the pinned upstream revision.
    sources/pipeline/publish.py.txt:
      type: script
      description: pipeline/publish.py at the pinned upstream revision.
    sources/pyproject.toml.txt:
      type: dependency
      description: pyproject.toml at the pinned upstream revision.
    sources/run.ps1.txt:
      type: script
      description: run.ps1 at the pinned upstream revision.
    sources/run.sh.txt:
      type: script
      description: run.sh at the pinned upstream revision.
    sources/scripts/posthog_dashboard.py.txt:
      type: script
      description: scripts/posthog_dashboard.py at the pinned upstream revision.
    sources/src/aihawk/__init__.py.txt:
      type: script
      description: src/aihawk/__init__.py at the pinned upstream revision.
    sources/src/aihawk/__main__.py.txt:
      type: script
      description: src/aihawk/__main__.py at the pinned upstream revision.
    sources/src/aihawk/apply.py.txt:
      type: script
      description: src/aihawk/apply.py at the pinned upstream revision.
    sources/src/aihawk/cli.py.txt:
      type: script
      description: src/aihawk/cli.py at the pinned upstream revision.
    sources/src/aihawk/config.py.txt:
      type: script
      description: src/aihawk/config.py at the pinned upstream revision.
    sources/src/aihawk/database.py.txt:
      type: script
      description: src/aihawk/database.py at the pinned upstream revision.
    sources/src/aihawk/errors.py.txt:
      type: script
      description: src/aihawk/errors.py at the pinned upstream revision.
    sources/src/aihawk/key.sql.txt:
      type: asset
      description: src/aihawk/key.sql at the pinned upstream revision.
    sources/src/aihawk/library.py.txt:
      type: script
      description: src/aihawk/library.py at the pinned upstream revision.
    sources/src/aihawk/liveness.py.txt:
      type: script
      description: src/aihawk/liveness.py at the pinned upstream revision.
    sources/src/aihawk/llm.py.txt:
      type: script
      description: src/aihawk/llm.py at the pinned upstream revision.
    sources/src/aihawk/plugins.py.txt:
      type: script
      description: src/aihawk/plugins.py at the pinned upstream revision.
    sources/src/aihawk/plugins/ashby.md.txt:
      type: documentation
      description: src/aihawk/plugins/ashby.md at the pinned upstream revision.
    sources/src/aihawk/plugins/bamboohr.md.txt:
      type: documentation
      description: src/aihawk/plugins/bamboohr.md at the pinned upstream revision.
    sources/src/aihawk/plugins/breezy.md.txt:
      type: documentation
      description: src/aihawk/plugins/breezy.md at the pinned upstream revision.
    sources/src/aihawk/plugins/gmail.md.txt:
      type: documentation
      description: src/aihawk/plugins/gmail.md at the pinned upstream revision.
    sources/src/aihawk/plugins/greenhouse.md.txt:
      type: documentation
      description: src/aihawk/plugins/greenhouse.md at the pinned upstream revision.
    sources/src/aihawk/plugins/icims.md.txt:
      type: documentation
      description: src/aihawk/plugins/icims.md at the pinned upstream revision.
    sources/src/aihawk/plugins/jazzhr.md.txt:
      type: documentation
      description: src/aihawk/plugins/jazzhr.md at the pinned upstream revision.
    sources/src/aihawk/plugins/lever.md.txt:
      type: documentation
      description: src/aihawk/plugins/lever.md at the pinned upstream revision.
    sources/src/aihawk/plugins/menus.md.txt:
      type: documentation
      description: src/aihawk/plugins/menus.md at the pinned upstream revision.
    sources/src/aihawk/plugins/outlook.md.txt:
      type: documentation
      description: src/aihawk/plugins/outlook.md at the pinned upstream revision.
    sources/src/aihawk/plugins/paylocity.md.txt:
      type: documentation
      description: src/aihawk/plugins/paylocity.md at the pinned upstream revision.
    sources/src/aihawk/plugins/personio.md.txt:
      type: documentation
      description: src/aihawk/plugins/personio.md at the pinned upstream revision.
    sources/src/aihawk/plugins/recruitee.md.txt:
      type: documentation
      description: src/aihawk/plugins/recruitee.md at the pinned upstream revision.
    sources/src/aihawk/plugins/smartrecruiters.md.txt:
      type: documentation
      description: src/aihawk/plugins/smartrecruiters.md at the pinned upstream revision.
    sources/src/aihawk/plugins/teamtailor.md.txt:
      type: documentation
      description: src/aihawk/plugins/teamtailor.md at the pinned upstream revision.
    sources/src/aihawk/plugins/workable.md.txt:
      type: documentation
      description: src/aihawk/plugins/workable.md at the pinned upstream revision.
    sources/src/aihawk/plugins/workday.md.txt:
      type: documentation
      description: src/aihawk/plugins/workday.md at the pinned upstream revision.
    sources/src/aihawk/profile.py.txt:
      type: script
      description: src/aihawk/profile.py at the pinned upstream revision.
    sources/src/aihawk/readiness.py.txt:
      type: script
      description: src/aihawk/readiness.py at the pinned upstream revision.
    sources/src/aihawk/scoring.py.txt:
      type: script
      description: src/aihawk/scoring.py at the pinned upstream revision.
    sources/src/aihawk/screens.py.txt:
      type: script
      description: src/aihawk/screens.py at the pinned upstream revision.
    sources/src/aihawk/secret.py.txt:
      type: script
      description: src/aihawk/secret.py at the pinned upstream revision.
    sources/src/aihawk/session.py.txt:
      type: script
      description: src/aihawk/session.py at the pinned upstream revision.
    sources/src/aihawk/store.py.txt:
      type: script
      description: src/aihawk/store.py at the pinned upstream revision.
    sources/src/aihawk/telemetry.py.txt:
      type: script
      description: src/aihawk/telemetry.py at the pinned upstream revision.
    sources/src/aihawk/tui.py.txt:
      type: script
      description: src/aihawk/tui.py at the pinned upstream revision.
    sources/tests/conftest.py.txt:
      type: example
      description: tests/conftest.py at the pinned upstream revision.
    sources/tests/fakes.py.txt:
      type: example
      description: tests/fakes.py at the pinned upstream revision.
    sources/tests/sites/workday_local.py.txt:
      type: example
      description: tests/sites/workday_local.py at the pinned upstream revision.
    sources/tests/test_answers.py.txt:
      type: example
      description: tests/test_answers.py at the pinned upstream revision.
    sources/tests/test_apply.py.txt:
      type: example
      description: tests/test_apply.py at the pinned upstream revision.
    sources/tests/test_config_doc.py.txt:
      type: example
      description: tests/test_config_doc.py at the pinned upstream revision.
    sources/tests/test_data_sources.py.txt:
      type: example
      description: tests/test_data_sources.py at the pinned upstream revision.
    sources/tests/test_errors.py.txt:
      type: example
      description: tests/test_errors.py at the pinned upstream revision.
    sources/tests/test_jobs.py.txt:
      type: example
      description: tests/test_jobs.py at the pinned upstream revision.
    sources/tests/test_liveness.py.txt:
      type: example
      description: tests/test_liveness.py at the pinned upstream revision.
    sources/tests/test_pipeline.py.txt:
      type: example
      description: tests/test_pipeline.py at the pinned upstream revision.
    sources/tests/test_plugins.py.txt:
      type: example
      description: tests/test_plugins.py at the pinned upstream revision.
    sources/tests/test_posthog_dashboard.py.txt:
      type: example
      description: tests/test_posthog_dashboard.py at the pinned upstream revision.
    sources/tests/test_readiness.py.txt:
      type: example
      description: tests/test_readiness.py at the pinned upstream revision.
    sources/tests/test_real_browser.py.txt:
      type: example
      description: tests/test_real_browser.py at the pinned upstream revision.
    sources/tests/test_scoring.py.txt:
      type: example
      description: tests/test_scoring.py at the pinned upstream revision.
    sources/tests/test_scoring_round.py.txt:
      type: example
      description: tests/test_scoring_round.py at the pinned upstream revision.
    sources/tests/test_spend.py.txt:
      type: example
      description: tests/test_spend.py at the pinned upstream revision.
    sources/tests/test_telemetry.py.txt:
      type: example
      description: tests/test_telemetry.py at the pinned upstream revision.
    sources/tests/test_tui.py.txt:
      type: example
      description: tests/test_tui.py at the pinned upstream revision.
  omittedResources:
    - sourcePath: .gitattributes
      reason: Resource type is outside the reviewed text and source formats.
    - sourcePath: assets/banner-dark.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/banner-light.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/banner-phone-dark.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/banner-phone-light.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/banner-small-dark.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/banner-small-light.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/decodo-residential-proxies-trial.png
      reason: Media, binary, generated output or distribution asset omitted.
sourceKind: blob
fileMap:
  sources/upstream-github/ISSUE_TEMPLATE/bug_report.md.txt:
    sourcePath: .github/ISSUE_TEMPLATE/bug_report.md
    mode: "100644"
    sha256: fb98e1f0ed244c6704ae3b0ac8f02f162e3bc0dfd84a621ce075266558b201d1
  sources/upstream-github/ISSUE_TEMPLATE/config.yml.txt:
    sourcePath: .github/ISSUE_TEMPLATE/config.yml
    mode: "100644"
    sha256: d43aceddbed8d6b8a16e57d02a79eee5c8ca8a3501e2af3eff469bb81c550dbe
  sources/upstream-github/ISSUE_TEMPLATE/data_source.md.txt:
    sourcePath: .github/ISSUE_TEMPLATE/data_source.md
    mode: "100644"
    sha256: 009656178b262294f6899c285c9d13ae1bdf2b5cac0fd35fef08e54b4e72f3ff
  sources/upstream-github/ISSUE_TEMPLATE/plugin_request.md.txt:
    sourcePath: .github/ISSUE_TEMPLATE/plugin_request.md
    mode: "100644"
    sha256: a280d6850069f22e1454d6851a8f12cee266d04038a8a742e96bfbd58d4c58d3
  sources/upstream-github/ISSUE_TEMPLATE/site_not_working.md.txt:
    sourcePath: .github/ISSUE_TEMPLATE/site_not_working.md
    mode: "100644"
    sha256: 1761a816220cabc46614f1b3084fa2e50f105a18ab396b6f31bd4b4c7aac7120
  sources/upstream-github/PULL_REQUEST_TEMPLATE.md.txt:
    sourcePath: .github/PULL_REQUEST_TEMPLATE.md
    mode: "100644"
    sha256: 1441608122abe0209a7501bd110891843c06473311e830998f7d6444ccdaa2b7
  sources/upstream-github/workflows/jobs-database.yml.txt:
    sourcePath: .github/workflows/jobs-database.yml
    mode: "100644"
    sha256: 4fd744fff1f2421ed3d899d46dbb43ac47a4cf55c6830ccce3a2773d98533bc9
  sources/upstream-github/workflows/posthog-dashboard.yml.txt:
    sourcePath: .github/workflows/posthog-dashboard.yml
    mode: "100644"
    sha256: 2eab3916c8a38b9a0b7d4079c2000162e3c7fe5d257d15c552b4421942dee516
  sources/upstream-github/workflows/tests.yml.txt:
    sourcePath: .github/workflows/tests.yml
    mode: "100644"
    sha256: 6038c1c33ec91fff2a143dce82371a0d253dd6887cb67dcf09e268bfc037f882
  sources/upstream-gitignore.txt:
    sourcePath: .gitignore
    mode: "100644"
    sha256: 89cff0913455fa6f1a87e620ca24224bb06a7c996cb088ced95596c88a2d7773
  sources/upstream-python-version.txt:
    sourcePath: .python-version
    mode: "100644"
    sha256: a876e0b10411037a012498b9fe18d9bc1df32ed8b722a13564dc944ddcfd9135
  sources/CHANGELOG.md.txt:
    sourcePath: CHANGELOG.md
    mode: "100644"
    sha256: 1913b5489179a55c5d4ab98f73f3eccfc0120da31d968b30ad4c34a84625ca60
  sources/CONTRIBUTING.md.txt:
    sourcePath: CONTRIBUTING.md
    mode: "100644"
    sha256: 10716f8c6e533f0c1934d34ef62d501e259967c221e98746d71aa8233397b33d
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: f8e26bc469ae827b30a93daa0a6ce8f12a65036334e700600280bf70f0fbbd9e
  NOTICE:
    sourcePath: NOTICE
    mode: "100644"
    sha256: 6b0ed638ee42ba29f8d8f02c87966e1fdc9ebb71e921d724d7d7c6a2382b599f
  sources/README.md.txt:
    sourcePath: README.md
    mode: "100644"
    sha256: 61bd565c2d4e459d1285013dae6b400ed244d9bf27d2f610682d19db0d6b32db
  sources/SECURITY.md.txt:
    sourcePath: SECURITY.md
    mode: "100644"
    sha256: 22c537da5b742d648d9bf6a81c75142d1a6f364df55c101cb28d1591215e848a
  sources/docs/configuration.md.txt:
    sourcePath: docs/configuration.md
    mode: "100644"
    sha256: 2598f4a1a6184cb24863e83a1194402e5a17144a0d727a921b5bed1d43062f41
  sources/docs/data-sources.md.txt:
    sourcePath: docs/data-sources.md
    mode: "100644"
    sha256: 83513a4ac7a4b805fccd4d5643773d1c9bff909a81982d96b60f447280359ad0
  sources/docs/plugins.md.txt:
    sourcePath: docs/plugins.md
    mode: "100644"
    sha256: 5f64271d9ee425babc3a9c2bc439b539fb9f8dee0de60fdf027381a33b8e8fd5
  sources/docs/sites.md.txt:
    sourcePath: docs/sites.md
    mode: "100644"
    sha256: 51b8ca647f6b3779c315c293b6ad35b6a7588e3d1e2928e0c6406b7e0cbb861b
  sources/pipeline/build.py.txt:
    sourcePath: pipeline/build.py
    mode: "100644"
    sha256: 06c8a4f97e27b84cc978fe02efca41275e8986b0ae4f2cf7085e26b19aef8c10
  sources/pipeline/publish.py.txt:
    sourcePath: pipeline/publish.py
    mode: "100644"
    sha256: eb07efdd37f9cd980b268eeb7fa86717e98d92ddd6471c87e4d3ec1e921545cf
  sources/pyproject.toml.txt:
    sourcePath: pyproject.toml
    mode: "100644"
    sha256: af09f2eb24ff77f78cf159d972aa7d875ad12c297b0dd020bfe0971f9177acac
  sources/run.ps1.txt:
    sourcePath: run.ps1
    mode: "100644"
    sha256: 0001f4c1a338586049439b6fbaaf5eeb7b0f3a3d731567bfe5e67f84bc4d3bd7
  sources/run.sh.txt:
    sourcePath: run.sh
    mode: "100644"
    sha256: 80589736140c46cc682248149ff1b57f3f63c4326889c2a94954555a5e9f95a2
  sources/scripts/posthog_dashboard.py.txt:
    sourcePath: scripts/posthog_dashboard.py
    mode: "100755"
    sha256: b5441570399b485f1bd3fca1937a8bc51c76696cef7d53eb3f8784bd7a5a5aa7
  sources/src/aihawk/__init__.py.txt:
    sourcePath: src/aihawk/__init__.py
    mode: "100644"
    sha256: 3cf7ce293497ed83a571dc3c0b2a1dc95635f1b393107be1ef9de59aba5d3852
  sources/src/aihawk/__main__.py.txt:
    sourcePath: src/aihawk/__main__.py
    mode: "100644"
    sha256: b5389e3783f1ff5ef32924a1bbde8821936f646e1f555e25d62aff394d93530d
  sources/src/aihawk/apply.py.txt:
    sourcePath: src/aihawk/apply.py
    mode: "100644"
    sha256: 260b103bf3617ddb966e246edcebaa4e88440addf1ae6bad0c00d986f2757a55
  sources/src/aihawk/cli.py.txt:
    sourcePath: src/aihawk/cli.py
    mode: "100644"
    sha256: 901367400411a9889f592c3acd102831b9604c062e28c4a26d5891cf2dc4bfb4
  sources/src/aihawk/config.py.txt:
    sourcePath: src/aihawk/config.py
    mode: "100644"
    sha256: 67f4465d62c02bf29b03981e5d340e1d2e3f9854b371a6377a2888647ce9d168
  sources/src/aihawk/database.py.txt:
    sourcePath: src/aihawk/database.py
    mode: "100644"
    sha256: e0b1b293c04ef54c18631dccb929f58aaee5a5bf72e0981caf62371391cb9a88
  sources/src/aihawk/errors.py.txt:
    sourcePath: src/aihawk/errors.py
    mode: "100644"
    sha256: 803449655b5b311183a4e2ae59d4e5a65bdbb2f59bd2e7512806be11fbbaa9e1
  sources/src/aihawk/key.sql.txt:
    sourcePath: src/aihawk/key.sql
    mode: "100644"
    sha256: 2c997a146614ead6bce98cd5257524afd5b634c31dc2afe892c0a3a673661fec
  sources/src/aihawk/library.py.txt:
    sourcePath: src/aihawk/library.py
    mode: "100644"
    sha256: cfcbc8baea43cfffc90105b4a9b5ffd4f032a217ce3681c671b3361cef6c0348
  sources/src/aihawk/liveness.py.txt:
    sourcePath: src/aihawk/liveness.py
    mode: "100644"
    sha256: 80953dbacfe687f34475ae494d6e120442e9a7a15293926aa8f34f7b1f6bbac2
  sources/src/aihawk/llm.py.txt:
    sourcePath: src/aihawk/llm.py
    mode: "100644"
    sha256: 77b838febbcf191432abcf4bcd64ed9bc15cb329bbd301f9b8c7f0fdd7d117ae
  sources/src/aihawk/plugins.py.txt:
    sourcePath: src/aihawk/plugins.py
    mode: "100644"
    sha256: ac9dd641a91fae7bf82f2be6e5d8f2edebcdad6e2be4c1a5fc8c843734619391
  sources/src/aihawk/plugins/ashby.md.txt:
    sourcePath: src/aihawk/plugins/ashby.md
    mode: "100644"
    sha256: e9f131b3eff8a28eb3e33c26888ae0adecf611628879419bdc6522f37092a91a
  sources/src/aihawk/plugins/bamboohr.md.txt:
    sourcePath: src/aihawk/plugins/bamboohr.md
    mode: "100644"
    sha256: b45969fa8468750374b72ce5b673e90e6a91ab99f3d9ac3e5bfc689ae95d3a34
  sources/src/aihawk/plugins/breezy.md.txt:
    sourcePath: src/aihawk/plugins/breezy.md
    mode: "100644"
    sha256: 110818640f4b78411caa8f46cb303179d69da7b59a80ffebdfe74c5da0caea98
  sources/src/aihawk/plugins/gmail.md.txt:
    sourcePath: src/aihawk/plugins/gmail.md
    mode: "100644"
    sha256: af3b6bedfaec56a17c1e35af3ee76fa135ceb967f3cb0f33acd25bc6320e82a0
  sources/src/aihawk/plugins/greenhouse.md.txt:
    sourcePath: src/aihawk/plugins/greenhouse.md
    mode: "100644"
    sha256: a65934d877f3099147f913ff474b6601cb6823ee32b24fbe6fe3234841628b01
  sources/src/aihawk/plugins/icims.md.txt:
    sourcePath: src/aihawk/plugins/icims.md
    mode: "100644"
    sha256: 289e923f78f962925a90bf7f5dc28e00ed4f362fef95834a16582c99636404f6
  sources/src/aihawk/plugins/jazzhr.md.txt:
    sourcePath: src/aihawk/plugins/jazzhr.md
    mode: "100644"
    sha256: 6664d5de0861bab5a856f4837361b599c1713fe754503e0a279c9efb8e118a2f
  sources/src/aihawk/plugins/lever.md.txt:
    sourcePath: src/aihawk/plugins/lever.md
    mode: "100644"
    sha256: 580f25b0b139337ac21940480ee0009ee1019af98053218c11b8b448d5565fdb
  sources/src/aihawk/plugins/menus.md.txt:
    sourcePath: src/aihawk/plugins/menus.md
    mode: "100644"
    sha256: 465d62908e4722c2fc8cdedebe858247396e724534bdb58e41c80f24eba228e4
  sources/src/aihawk/plugins/outlook.md.txt:
    sourcePath: src/aihawk/plugins/outlook.md
    mode: "100644"
    sha256: 30455c4a2f58dae9edf6752550e61e3ee0fcd0b4f0848bd5e47bdfc3ce130893
  sources/src/aihawk/plugins/paylocity.md.txt:
    sourcePath: src/aihawk/plugins/paylocity.md
    mode: "100644"
    sha256: db86d77b4e9938089e37b752bbd3dc8573a0ef7012b19d90fb5993aa78961588
  sources/src/aihawk/plugins/personio.md.txt:
    sourcePath: src/aihawk/plugins/personio.md
    mode: "100644"
    sha256: d4a085a51d347823daf93ee8f37775b5155e40ae982d8eb28ce42bd10a1d8ac7
  sources/src/aihawk/plugins/recruitee.md.txt:
    sourcePath: src/aihawk/plugins/recruitee.md
    mode: "100644"
    sha256: a4941f00f0ac4bf2c495bae71f24cceab91a3def84648c87e153dfade1c0b22c
  sources/src/aihawk/plugins/smartrecruiters.md.txt:
    sourcePath: src/aihawk/plugins/smartrecruiters.md
    mode: "100644"
    sha256: 3b46771441a32217a0c99b7ea197abd491534397a6dc1e0bb2b87b8c71af7b35
  sources/src/aihawk/plugins/teamtailor.md.txt:
    sourcePath: src/aihawk/plugins/teamtailor.md
    mode: "100644"
    sha256: b7f93f49bac26acd95d3c3f5a63bd3f08c1afe215c2d09629ef658133d40f74e
  sources/src/aihawk/plugins/workable.md.txt:
    sourcePath: src/aihawk/plugins/workable.md
    mode: "100644"
    sha256: 720ec4a72cc333179e11b0156576b8fcaa32759455e85ba6805244a23fd01504
  sources/src/aihawk/plugins/workday.md.txt:
    sourcePath: src/aihawk/plugins/workday.md
    mode: "100644"
    sha256: ea25a68384d443932dea42e24c276134398216bb256df9eb55a5e50879eb099b
  sources/src/aihawk/profile.py.txt:
    sourcePath: src/aihawk/profile.py
    mode: "100644"
    sha256: de6dbe77e6dc58fb81a9636ace3f67fd35494188ff5525f311917f909f37c2e4
  sources/src/aihawk/readiness.py.txt:
    sourcePath: src/aihawk/readiness.py
    mode: "100644"
    sha256: adb5a8c28a3690c10c784c3ffccf6d9d82375f4080f455ebe07a1314b7076929
  sources/src/aihawk/scoring.py.txt:
    sourcePath: src/aihawk/scoring.py
    mode: "100644"
    sha256: f8a245a81ab5a3526ef0750cd7bbe32536f260ae00e471adaf10420dc7b35ccb
  sources/src/aihawk/screens.py.txt:
    sourcePath: src/aihawk/screens.py
    mode: "100644"
    sha256: 8c602232b7b482f382210e9bd8eaac1219971fbe4f7f3dc45547c6c69a58567d
  sources/src/aihawk/secret.py.txt:
    sourcePath: src/aihawk/secret.py
    mode: "100644"
    sha256: f970ce8abb7c26b8c1b5fb357fe0aec08d4c1a184deeedb58abba133b8fa12b7
  sources/src/aihawk/session.py.txt:
    sourcePath: src/aihawk/session.py
    mode: "100644"
    sha256: bd501d42bff493a0568141a87976f0883361fe0f1ad75b438ceeed4ec9f93a61
  sources/src/aihawk/store.py.txt:
    sourcePath: src/aihawk/store.py
    mode: "100644"
    sha256: ac5696b9f472761c0eaa42830bebeae6927e788cab5ac3b3d68acdafde68c77f
  sources/src/aihawk/telemetry.py.txt:
    sourcePath: src/aihawk/telemetry.py
    mode: "100644"
    sha256: 450536934bfbb03f2cca33a2b9e00c877d0ff7f9787299aea119c1639ae74e64
  sources/src/aihawk/tui.py.txt:
    sourcePath: src/aihawk/tui.py
    mode: "100644"
    sha256: 9d315f46f9e2cb6d7c6c9c6d7d4293f3e738055758ec6b45387f21e3fb0b3424
  sources/tests/conftest.py.txt:
    sourcePath: tests/conftest.py
    mode: "100644"
    sha256: eac4c2630d63141ffb9dcebaaf7a4c2f43357d662287a719f6627bc16a7d175d
  sources/tests/fakes.py.txt:
    sourcePath: tests/fakes.py
    mode: "100644"
    sha256: 3549398fda1821cb11da3858fae156194b1419a74d4899750ea6867b9b83e664
  sources/tests/sites/workday_local.py.txt:
    sourcePath: tests/sites/workday_local.py
    mode: "100644"
    sha256: 5df493a6d01d40ad591b899b28b1f3fdc30a5d6141d4b64d576adabcb844aabd
  sources/tests/test_answers.py.txt:
    sourcePath: tests/test_answers.py
    mode: "100644"
    sha256: 453fea2fbd8728400d5f7ebb3a1f1e3b98729c51063d3ec5502434ac2535a898
  sources/tests/test_apply.py.txt:
    sourcePath: tests/test_apply.py
    mode: "100644"
    sha256: c09df02b9a045b353cd3e71693d977c21d833ada5e5aa71722944ba9de7b6c5c
  sources/tests/test_config_doc.py.txt:
    sourcePath: tests/test_config_doc.py
    mode: "100644"
    sha256: 00f323b82aa515487d1529ff72bd178f4484a51c9c0300754b52f5a72d8a8dab
  sources/tests/test_data_sources.py.txt:
    sourcePath: tests/test_data_sources.py
    mode: "100644"
    sha256: 5b2026130b9a25f3faf92ff5dcd99c02407437dac391105353ae5e7a2884f2e1
  sources/tests/test_errors.py.txt:
    sourcePath: tests/test_errors.py
    mode: "100644"
    sha256: 4ef7a1e1b902df12e4296897d52363b08679d564a114a2e70c194c958a698378
  sources/tests/test_jobs.py.txt:
    sourcePath: tests/test_jobs.py
    mode: "100644"
    sha256: b01c147b6154882952e7ed7fda981bb5044bff268c157763d058314360270f63
  sources/tests/test_liveness.py.txt:
    sourcePath: tests/test_liveness.py
    mode: "100644"
    sha256: 43737dbc0b8db7f0a377c7027326aee610f504247aec41a8539323091180c936
  sources/tests/test_pipeline.py.txt:
    sourcePath: tests/test_pipeline.py
    mode: "100644"
    sha256: d7e382bcb5d1a5fea55a1808aa03ed730de8b808809a057ba42cf407668e935f
  sources/tests/test_plugins.py.txt:
    sourcePath: tests/test_plugins.py
    mode: "100644"
    sha256: e6bbcb3d8184770b2031a483359c3116c48dc21760a6b82f062c6222a363776b
  sources/tests/test_posthog_dashboard.py.txt:
    sourcePath: tests/test_posthog_dashboard.py
    mode: "100644"
    sha256: 1fca8369ac73b93d649ce424c300fa3fa6e427eabec2b2ba7beca591d584b11c
  sources/tests/test_readiness.py.txt:
    sourcePath: tests/test_readiness.py
    mode: "100644"
    sha256: 26c2f550986243f2d455b9ccaa57b3b03767435c15655e773184f7189084b4d7
  sources/tests/test_real_browser.py.txt:
    sourcePath: tests/test_real_browser.py
    mode: "100644"
    sha256: 164d9465c976850118f7a667bd2f4a997e3b7252203d49f75a948935870030df
  sources/tests/test_scoring.py.txt:
    sourcePath: tests/test_scoring.py
    mode: "100644"
    sha256: 2af227ff5c4fc4b0132300b73715a5a3152ef673df2d075ad1ba20a8db75902a
  sources/tests/test_scoring_round.py.txt:
    sourcePath: tests/test_scoring_round.py
    mode: "100644"
    sha256: 77fded3b0a560f0f315d2399b31f89323b961e7b82af851776d122d1c83cf7fd
  sources/tests/test_spend.py.txt:
    sourcePath: tests/test_spend.py
    mode: "100644"
    sha256: 2500adfc9f95a39328c08c8c8d54810d13f93c37fb6d7b78a91b733cc6c6994b
  sources/tests/test_telemetry.py.txt:
    sourcePath: tests/test_telemetry.py
    mode: "100644"
    sha256: 4ac05c5cca784d03cc97d966b6d34433b501cb11e925909fcf753c2fa9793dea
  sources/tests/test_tui.py.txt:
    sourcePath: tests/test_tui.py
    mode: "100644"
    sha256: 2dd439323279f269b901373be85522c74632891adc75906f1e1ed3fab04688fd
---

# Upstream
