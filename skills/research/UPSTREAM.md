---
kind: vendored
repository: https://github.com/Arindam200/awesome-ai-apps
commit: 042e7dbd1cd70d2e5637b19b098bb08426962bd0
sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.agents/skills/research
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - Pinned Deep Research and Writing Agents workshop checkout
  - Python 3.12+ and uv
  - Reviewed deep-research or linkedin-writer MCP server
changes: Retained the exact upstream instruction text as a reference and adapted
  the entry point for local discovery. Adds the native MCP pipeline and source
  references beyond the collection-level patterns guide.
validation: Verified pinned Git blobs, portable paths, local references and
  license notices. App commands, authenticated services and model execution were
  not run.
review: Inspected the pinned entry and mapped resource types, external calls,
  access to credentials and potential workspace side effects. Use reviewed
  upstream checkout dependencies for app commands. Source license does not cover
  model weights or separately licensed assets.
catalog:
  kind: skill
  capabilities:
    - research
    - Run deep research on any topic using the Deep Research MCP server
  compatibility:
    - Codex
    - MCP
  entryPoints:
    - SKILL.md
  verification: static
  resources:
    references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/README.md:
      description: README from the pinned upstream tree.
    references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/pyproject.toml:
      type: dependency
      description: pyproject.toml from the pinned upstream tree.
    references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/routers/prompts.py:
      type: example
      description: prompts from the pinned upstream tree.
    references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/server.py:
      type: example
      description: server from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for research.
  omittedResources:
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.cursor/mcp.json
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.mcp.json
      reason: Use the pinned configuration from the workshop checkout after separately
        approving optional remote observability.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.vscode/mcp.json
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/examples
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/implement_yourself
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/implement_yourself/README.md
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/media/streamlit_ui.png
      reason: Linked repository material is accessible from the pinned source checkout.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/routers/prompts.py
      reason: Writing server example is retained in the separate write-post entry.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/server.py
      reason: Writing server example is retained in the separate write-post entry.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.agents/skills/research/SKILL.md
    mode: "100644"
    sha256: e8e2e7764baccdc2535916d1f1611656b74c5fd063218c0b7f0fb9de1253587c
  LICENSE:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/LICENSE
    mode: "100644"
    sha256: 1c8ea55b6fd4cf884eeeff928273864ce40ebf8680b0f624b062a018a520f8fd
  references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/README.md:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/README.md
    mode: "100644"
    sha256: fb3916d5bfeb48614da41a54eaec5f184518f96b1ae64254ae1e0b3426b54bae
  references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/pyproject.toml:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/pyproject.toml
    mode: "100644"
    sha256: 84d8afb357c28622ac3f4f8ee077ef6cb4c3ed9bdba1529267390196d7cd51ce
  references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/routers/prompts.py:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/routers/prompts.py
    mode: "100644"
    sha256: 7d5f7435e13f69e5843009c1e34572acf7ee93e11a4399e947b781cc6578e919
  references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/server.py:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/server.py
    mode: "100644"
    sha256: 8c913c6db94c8781cd0be9c34cde814ae9c89580d0da746ca84cd7283e7207ac
---

# Upstream
