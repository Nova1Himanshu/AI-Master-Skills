---
name: llm-app-patterns-reference
description: Choose and inspect one pinned example from Awesome LLM Apps for a small RAG, tool-using agent, multi-agent, or MCP prototype.
---

# Awesome LLM Apps reference

Use the pinned [example catalog](https://github.com/Shubhamsaboo/awesome-llm-apps/blob/416f8569c805fcde6125a2531760637be690f678/README.md) to find a project matching the request. Inspect the selected directory's README, dependency file, and entry point before adopting a pattern. Prefer the existing project's provider and runtime when they already support the pattern.

- **Retrieval**. Identify ingestion, search, and answer construction. Test with two small documents, a question with a known source, and a question outside both documents.
- **Tool-using agent**. Keep the tool schema typed. Substitute a mock for the external service during the first run. Check an invalid argument and a simulated timeout as well as success.
- **Multiple agents**. Name what each agent owns, how it signals failure, and how the coordinator merges results. Start with one deterministic handoff before enabling concurrency.
- **MCP interface**. Inspect the tool schema and transport. Test discovery and a read-only tool with synthetic input before adding operations that can write data.

Write a short comparison of the chosen example's input, dependencies, service costs or data transfers, and what the prototype will reuse. Create a minimal original fixture in the user's project. Use the selected example's lockfile or pin the required dependency versions before setup. Reproduce any relevant check locally. Keep API keys out of source, fixtures, and logs. Retrieve code only from the selected pinned directory when needed.
## Retained examples

Open the example README before its source and requirements. Inspect credentials, dependency installation, and external destinations before execution.

- [multi agent trust layer](examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/README.md)
- [trust gated agent team](examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/README.md)
- [dependency upgrade advisor](examples/mcp_ai_agents/dependency_upgrade_advisor/README.md)
- [hybrid search rag](examples/rag_tutorials/hybrid_search_rag/README.md)
- [local hybrid search rag](examples/rag_tutorials/local_hybrid_search_rag/README.md)
- [rag failure diagnostics clinic](examples/rag_tutorials/rag_failure_diagnostics_clinic/README.md)
- [ai data analysis agent](examples/starter_ai_agents/ai_data_analysis_agent/README.md)

The [full upstream catalog](upstream/README.md) links to other projects at the pinned commit.
