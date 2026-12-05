---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies: []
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
    - entry point analyzer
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
  agents/openai.yaml:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/agents/openai.yaml
    mode: "100644"
    sha256: f80b47966f7f5ae5e11838c5d7b428c05bc80b393ca97d29f3bf2a8383bb94dd
  assets/trail-of-bits-mark.svg:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/assets/trail-of-bits-mark.svg
    mode: "100644"
    sha256: 4bf74c789b38dcf6ad762c136b6832363d27ae19fbaa9a18ec18d66ecce6ca05
  references/cosmwasm.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/cosmwasm.md
    mode: "100644"
    sha256: 9190d53ca121d77568dffb86800157770c5f4bb7bcfb58db012d564f15b49d69
  references/move-aptos.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/move-aptos.md
    mode: "100644"
    sha256: 8e1f8231ab23bc5eabee0f351338926e6b2a6bf0c55caef45e2e2f68e435e87e
  references/move-sui.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/move-sui.md
    mode: "100644"
    sha256: 681aa8b377d3c622935aaed4eed890a4412b6407e7208c082afd67769424eeac
  references/solana.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/solana.md
    mode: "100644"
    sha256: 688de5e95dce753f99c7907566a0dc28fb7c5900156e4cc8b89417a5e7fc3d80
  references/solidity.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/solidity.md
    mode: "100644"
    sha256: 8e075e3de1800f897da8c7cd2ed5468c2e31f50b3722a490677e97fd79578c78
  references/ton.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/ton.md
    mode: "100644"
    sha256: d2cff4dea2757bd11b222117d7920fbcb9add6a9082027a3fcf054ba699f25c6
  references/vyper.md:
    sourcePath: plugins/entry-point-analyzer/skills/entry-point-analyzer/references/vyper.md
    mode: "100644"
    sha256: ad1a4c358a36c57e2329e4fe2bc762fac816d0bdc46b1f395b652fd87ef80334
---

# Upstream
