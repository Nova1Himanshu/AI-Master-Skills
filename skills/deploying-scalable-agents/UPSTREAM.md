---
kind: vendored
repository: https://github.com/microsoft/ai-agents-for-beginners
commit: 3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e
sourcePath: .agents/skills/deploying-scalable-agents
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Microsoft Agent Framework and Azure AI Foundry for deployment
changes: Preserved original instructions as a reference and adapted the active
  entry point to V2 resource paths.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example.
catalog:
  kind: skill
  capabilities:
    - Agent deployment and deployment smoke testing
  compatibility:
    - Codex
  verification: static
  resources:
    16-deploying-scalable-agents/code_samples/16-python-agent-framework.ipynb:
      type: example
  omittedResources:
    - sourcePath: 01-intro-to-ai-agents/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 04-tool-use/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 05-agentic-rag/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 06-building-trustworthy-agents/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 10-ai-agents-production/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 11-agentic-protocols/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 13-agent-memory/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 14-microsoft-agent-framework/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 15-browser-use/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 16-deploying-scalable-agents/images/lesson-16-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 17-creating-local-ai-agents/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
sourceKind: tree
fileMap:
  references/upstream-instructions.md:
    sourcePath: .agents/skills/deploying-scalable-agents/SKILL.md
    mode: "100644"
    sha256: dacdcaca3180e1e5f56cce5c24a92ef70366c383a632a4469baee89b19088dd8
  workflows/smoke-test.yml:
    sourcePath: .github/workflows/smoke-test.yml
    mode: "100644"
    sha256: ff4ea519bbedd46b38079db01999a698172771f32fda88d10267b1d8d4d3cfbf
  16-deploying-scalable-agents/README.md:
    sourcePath: 16-deploying-scalable-agents/README.md
    mode: "100644"
    sha256: 8c5eb9183d39cec503d0871c5092fe894993d6e7e9dc5428d892f39e9e931cc7
  16-deploying-scalable-agents/code_samples/16-python-agent-framework.ipynb:
    sourcePath: 16-deploying-scalable-agents/code_samples/16-python-agent-framework.ipynb
    mode: "100644"
    sha256: 9196cc2e6909e0283eb5d4e1abbed6f5f2fcd8b9e9c64ddcd13d6c0aa8c1e868
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: c2cfccb812fe482101a8f04597dfc5a9991a6b2748266c47ac91b6a5aae15383
  requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 36a69f316ba9f97c27ceabffda201ccaaf3ca7e0b22582fd320e43b5746ff7cc
  tests/README.md:
    sourcePath: tests/README.md
    mode: "100644"
    sha256: 480fbf1d02ff0210b88aa03c90a532171aac3b37d35c20d22282afa810b5ca7f
  tests/lesson-01-smoke-tests.json:
    sourcePath: tests/lesson-01-smoke-tests.json
    mode: "100644"
    sha256: 216818bd10f3cc6890e923718bf9eb7a4059feae3a64b4d128bb13d4baa483b2
  tests/lesson-04-smoke-tests.json:
    sourcePath: tests/lesson-04-smoke-tests.json
    mode: "100644"
    sha256: 3e51ba711449b2bc61a7d811326ce47a1435d3e5b1e51a5e7ed036260b364a1b
  tests/lesson-05-smoke-tests.json:
    sourcePath: tests/lesson-05-smoke-tests.json
    mode: "100644"
    sha256: 3dd7ba46214c06e62f764dcdf5ad1fa072a1e42feb90fdc981ac8b34ac87237c
  tests/lesson-16-smoke-tests.json:
    sourcePath: tests/lesson-16-smoke-tests.json
    mode: "100644"
    sha256: 866cee4abe887467e97e0de6aa552a8c7593c4d6c64079a6c803b9fb7dfc86f2
---

# Upstream
