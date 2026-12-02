---
kind: vendored
repository: https://github.com/microsoft/ai-agents-for-beginners
commit: 3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e
sourcePath: .agents/skills/azure-openai-to-responses
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Python 3 for the source scanner
  - Applicable OpenAI SDK and Azure identity libraries for migration
changes: Preserved the original mapped resources.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised. On Windows the packaged detector
  flagged a synthetic Chat Completions call and accepted a Responses API control
  fixture.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example.
catalog:
  kind: skill
  capabilities:
    - Azure OpenAI Responses migration
  compatibility:
    - Codex
  verification: tested
  resources: {}
  omittedResources: []
sourceKind: tree
fileMap:
  SKILL.md:
    sourcePath: .agents/skills/azure-openai-to-responses/SKILL.md
    mode: "100644"
    sha256: d5ca4662b10527e4b04d5be0d3d235da8ceb11ff947a641cbed044bf02345685
  references/cheat-sheet.md:
    sourcePath: .agents/skills/azure-openai-to-responses/references/cheat-sheet.md
    mode: "100644"
    sha256: 6d8d66d6e4c1b91e132193b10a55c3dc129b41a15569ee64a59da47ec9180c92
  references/test-migration.md:
    sourcePath: .agents/skills/azure-openai-to-responses/references/test-migration.md
    mode: "100644"
    sha256: 8108dd065c15f3c33f3ea74381dd1e693c9480898ac65a50f9724063591bc95c
  references/troubleshooting.md:
    sourcePath: .agents/skills/azure-openai-to-responses/references/troubleshooting.md
    mode: "100644"
    sha256: 01b4298368e59231ecbb3eb3987a2b72df6292ce0f1548bbc4572774222670fe
  scripts/detect_legacy.py:
    sourcePath: .agents/skills/azure-openai-to-responses/scripts/detect_legacy.py
    mode: "100644"
    sha256: a70ce04a7bebfa1ba0c50a949f8d2a25825188eca4ace3e9ea1f14adcdfa7a97
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: c2cfccb812fe482101a8f04597dfc5a9991a6b2748266c47ac91b6a5aae15383
---

# Upstream
