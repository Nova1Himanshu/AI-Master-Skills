---
kind: vendored
repository: https://github.com/microsoft/ai-agents-for-beginners
commit: 3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e
sourcePath: .agents/skills/local-ai-agents
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Foundry Local, Microsoft Agent Framework and a user-selected model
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
    - Foundry Local agent workflows and local RAG
  compatibility:
    - Codex
  verification: static
  resources:
    17-creating-local-ai-agents/code_samples/17-local-agent-foundry-local.ipynb:
      type: example
  omittedResources:
    - sourcePath: 04-tool-use/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 05-agentic-rag/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 11-agentic-protocols/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 14-microsoft-agent-framework/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 16-deploying-scalable-agents/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: 17-creating-local-ai-agents/images/lesson-17-thumbnail.png
      reason: Linked media remains upstream pending separate asset review.
    - sourcePath: 18-securing-ai-agents/README.md
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
sourceKind: tree
fileMap:
  references/upstream-instructions.md:
    sourcePath: .agents/skills/local-ai-agents/SKILL.md
    mode: "100644"
    sha256: 4999bef4cec45af50632cb3c68f615b891f198d796bce488f5e5ecd8f85277a2
  17-creating-local-ai-agents/README.md:
    sourcePath: 17-creating-local-ai-agents/README.md
    mode: "100644"
    sha256: d726f879286d28a80a2352adaa7a761a7d62085cec96648fcc72abb2fdd3a425
  17-creating-local-ai-agents/code_samples/17-local-agent-foundry-local.ipynb:
    sourcePath: 17-creating-local-ai-agents/code_samples/17-local-agent-foundry-local.ipynb
    mode: "100644"
    sha256: 8524f4a0cea762f55a1b2cf677cbe097b23c96cbcf8b37130c3319e624856e2b
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: c2cfccb812fe482101a8f04597dfc5a9991a6b2748266c47ac91b6a5aae15383
  requirements.txt:
    sourcePath: requirements.txt
    mode: "100644"
    sha256: 36a69f316ba9f97c27ceabffda201ccaaf3ca7e0b22582fd320e43b5746ff7cc
---

# Upstream
