---
kind: vendored
repository: https://github.com/trailofbits/skills
commit: 149d7b21f4067765b82e67029730b42d228ef4b4
sourcePath: .
licenses:
  - CC-BY-SA-4.0
licenseFiles:
  - LICENSE
dependencies: []
changes: Added local scoped guidance and preserved the selected upstream resources.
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
    - defensive audit routing
    - false-positive adjudication
    - remediation evidence
    - finding severity
  compatibility:
    - Codex
  verification: static
  resources: {}
  omittedResources:
    - sourcePath: plugins/agentic-actions-auditor/skills/agentic-actions-auditor/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/building-secure-contracts/skills/algorand-vulnerability-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/building-secure-contracts/skills/cairo-vulnerability-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/building-secure-contracts/skills/cosmos-vulnerability-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/building-secure-contracts/skills/solana-vulnerability-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/building-secure-contracts/skills/substrate-vulnerability-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/building-secure-contracts/skills/token-integration-analyzer/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/building-secure-contracts/skills/ton-vulnerability-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/burpsuite-project-parser/skills/burpsuite-project-parser/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/chrome-mcp-troubleshooting/skills/chrome-mcp-troubleshooting/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/code-improver/skills/code-improver/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/code-improver/skills/pr-improver/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/code-improver/skills/skill-improver/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/culture-index/skills/interpreting-culture-index/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/devcontainer-setup/skills/devcontainer-setup/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/differential-review/skills/differential-review/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/dwarf-expert/skills/dwarf-expert/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/firebase-apk-scanner/skills/firebase-apk-scanner/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/fp-check/skills/fp-check/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/gh-cli/skills/gh-cli/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/github-triage/skills/github-triage/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/goal-prompt/skills/goal-prompt/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/let-fate-decide/skills/let-fate-decide/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/mutation-testing/skills/mutation-testing/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/open-sourcing/skills/open-sourcing/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/patching-bugs/skills/implement-patch/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/patching-bugs/skills/patching-bugs/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/patching-bugs/skills/prove-patch/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/patching-bugs/skills/reproduce-bug/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/patching-bugs/skills/validate-bug/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/post-patch-validation/skills/post-patch-validation/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/regression-hunt/skills/adjudicate-regression/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/regression-hunt/skills/hunt-regressions/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/regression-hunt/skills/prepare-regression/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/regression-hunt/skills/regression-hunt/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/regression-hunt/skills/replay-regression/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/regression-hunt/skills/report-regressions/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/regression-hunt/skills/reproduce-regression/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/rust-review/skills/rust-review/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/second-opinion/skills/second-opinion/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/semgrep-rule-creator/skills/semgrep-rule-creator/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/semgrep-rule-variant-creator/skills/semgrep-rule-variant-creator/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/supply-chain-risk-auditor/skills/supply-chain-risk-auditor/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/address-sanitizer/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/aflpp/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/atheris/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/cargo-fuzz/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/testing-handbook-skills/skills/fuzzing-dictionary/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/testing-handbook-skills/skills/fuzzing-obstacles/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/testing-handbook-skills/skills/harness-writing/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/libafl/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/libfuzzer/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/testing-handbook-skills/skills/ossfuzz/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/testing-handbook-skills/skills/ruzzy/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/testing-handbook-skills/skills/testing-handbook-generator/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
    - sourcePath: plugins/trailmark/skills/audit-augmentation/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/crypto-protocol-diagram/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/diagramming-code/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/genotoxic/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/graph-evolution/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/mermaid-to-proverif/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/slicing-code-context/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/taint-trace/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/trailmark-finding-triage/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/trailmark-review-gate/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/trailmark-structural/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/trailmark-summary/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/trailmark-variant-neighborhood/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/trailmark/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/trailmark/skills/vector-forge/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/variant-analysis/skills/variant-analysis/SKILL.md
      reason: Active target testing, exploit development, reproduction, or related
        workflows were held pending a safe defensive separation.
    - sourcePath: plugins/zeroize-audit/skills/zeroize-audit/SKILL.md
      reason: Outside the reviewed defensive subset or requires separate runtime and
        resource review.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297
---

# Upstream
