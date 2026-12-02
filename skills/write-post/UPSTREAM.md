---
kind: vendored
repository: https://github.com/Arindam200/awesome-ai-apps
commit: 042e7dbd1cd70d2e5637b19b098bb08426962bd0
sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.agents/skills/write-post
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
    - write post
    - Generate a LinkedIn post using the LinkedIn Writer MCP server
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
    references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/routers/prompts.py:
      type: example
      description: prompts from the pinned upstream tree.
    references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/server.py:
      type: example
      description: server from the pinned upstream tree.
    references/upstream-native-skill.md.txt:
      type: documentation
      description: Unchanged upstream instructions for reference.
    SKILL.md:
      type: instructions
      description: Entry point for write post.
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
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/routers/prompts.py
      reason: Research server example is retained in the separate research entry.
    - sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/research/server.py
      reason: Research server example is retained in the separate research entry.
sourceKind: tree
fileMap:
  references/upstream-native-skill.md.txt:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/.agents/skills/write-post/SKILL.md
    mode: "100644"
    sha256: a171ed0c500523c0752d2b6aac205a51139e17b20de65aa84d1b3edca6394b86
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
  references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/routers/prompts.py:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/routers/prompts.py
    mode: "100644"
    sha256: d073388681f9bc6949662aab5fc374aecf52d51932ce0862c86fdb77e9d28139
  references/upstream/advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/server.py:
    sourcePath: advance_ai_agents/deep_research_writing_agents_nebius_okahu/src/writing/server.py
    mode: "100644"
    sha256: b981c026db798aaa57dcc69f968b0bb73c60bcdaf1d12f52d6a0cc20ba2cb166
---

# Upstream
