---
kind: vendored
repository: https://github.com/cloudflare/security-audit-skill
commit: c1c8a8c1471069fb0e188eeaff69b8e8db6564a8
sourcePath: skills/security-audit
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Node.js built-ins; platform support for non-following safe input file opens
changes: Added a source-only audit and independent evidence review guide.
  Preserved Cloudflare’s schema, validators and synthetic tests, with its native
  penetration-testing workflow excluded.
review: Retained the applicable MIT license and reviewed source types, local
  references, and external execution boundaries.
validation: Reviewed metadata, source pin, regular file modes, bytes, local
  references, and common secret signatures. External services, install hooks and
  target environments were not run. The in-memory validators accepted a
  synthetic empty report and rejected invalid shapes. On Windows the findings
  CLI fails closed without required safe-open primitives. All 65 upstream
  synthetic validator tests passed on Ubuntu under WSL with verified Node
  24.19.0. Windows lacked no-follow and nonblocking input flags, so the findings
  CLI fails closed; seven upstream CLI assertions failed and twelve were skipped
  on Windows.
catalog:
  kind: skill
  capabilities:
    - source-only security audit
    - independent finding verification
    - coverage ledger
    - JSON audit report validation
    - remediation review
  compatibility:
    - Codex
    - Node.js
  verification: tested
  resources:
    validate-findings.cjs:
      description: Check supplied findings against the report schema
      requires:
        - report-schema.json
    validate-coverage-ledger.cjs:
      description: Check an existing audit coverage ledger for consistency
  omittedResources:
    - sourcePath: skills/security-audit/AI-AND-LLM.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/ATTACK-CLASSES.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/CLIENT-SIDE.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/CLOUD-AND-DEPLOYMENT.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/DATA-ISOLATION-AND-LIFECYCLE.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/DESKTOP-MOBILE-AND-LOCAL-IPC.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/HUNTING.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/MEMORY-SAFETY-AND-BINARY.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/PROTOCOLS-RPC-AND-MESSAGING.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/RECONNAISSANCE.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/RESOURCE-EXHAUSTION-AND-AVAILABILITY.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/SKILL.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/SUPPLY-CHAIN-AND-RELEASE.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/VALIDATION-AND-REPORTING.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
    - sourcePath: skills/security-audit/WEB-PROTOCOL-AND-AUTH.md
      reason: Native penetration-testing, exploit-validation or attack playbook
        material is outside this source-only defensive entry.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: e598e694aa506650c7192d5ea3be0e50aca0d356ea00551c53429f0b01eb6391
  report-schema.json:
    sourcePath: skills/security-audit/report-schema.json
    mode: "100644"
    sha256: 6575c9de4a62255699ea052ebf9a49ebfb373a32891bcd89af6f55cc84b35519
  validate-coverage-ledger.cjs:
    sourcePath: skills/security-audit/validate-coverage-ledger.cjs
    mode: "100755"
    sha256: 2eb280bd2e33c002916f86db9b29f9edfedb6454e5db973c766290465b868ac8
  validate-coverage-ledger.test.cjs:
    sourcePath: skills/security-audit/validate-coverage-ledger.test.cjs
    mode: "100644"
    sha256: cfb9df26b03469a4279a70e7664a2a5434dd6f8c2c204e91f9b0aeb9dd71e648
  validate-findings.cjs:
    sourcePath: skills/security-audit/validate-findings.cjs
    mode: "100755"
    sha256: e85f232e36bfac0f866f244da50376692d6b45c690beadcb00608b0e6c8b5283
  validate-findings.test.cjs:
    sourcePath: skills/security-audit/validate-findings.test.cjs
    mode: "100644"
    sha256: b92001117a92c4161d43777a0ba2fa182a8a4d97f2304cc8c0cee5331497b73b
---

# Upstream
