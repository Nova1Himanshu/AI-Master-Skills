---
name: ai-agent-course-reference
description: Select a Microsoft AI Agents for Beginners lesson and turn it into a small exercise about tools, retrieval, evaluation, multi-agent coordination or local inference.
---

# Microsoft AI Agents for Beginners reference

Use the pinned [lesson map](https://github.com/microsoft/ai-agents-for-beginners/blob/3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e/README.md) to find one lesson for the learner's immediate goal. Work from the lesson concept first, then open one corresponding sample if the learner asks for code.

| Goal | Start with | Completion check |
| --- | --- | --- |
| Understand an agent loop | Agent fundamentals and tool use | A mock tool returns a typed result. An invalid argument produces a clear failure without a side effect. |
| Use private reference documents | Retrieval or agentic RAG | A known question cites the source. An uncovered question produces an explicit unknown. |
| Inspect agent behavior | Production and evaluation lessons | Save a short trace with inputs, tool outcomes and failure reasons. Keep credentials and user records out of the trace. |
| Divide work across agents | Multi-agent design patterns | Show which worker owns each input and how the coordinator handles a missing result. |
| Run locally | Local agent lesson and local skill reference | A loopback endpoint returns an installed model. Record the model tag and its limits. |

Name one input, one expected output, and one failure case before writing the exercise. Start with local fixtures and explicit tool boundaries. For runnable samples, read the lesson's setup and lockfiles at the exact commit. Identify any service or credential requirement, and run only the selected sample within the user's authorized environment.

The repository also supplies [native course skills](https://github.com/microsoft/ai-agents-for-beginners/tree/3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e/.agents/skills) for Azure OpenAI migration, scalable deployment, Jupyter, local agents, Microsoft documentation, and testing course samples. Inspect the relevant source for the original project-specific workflow. Keep translations and complete notebooks upstream.
## Retained course material

Start with the [upstream course map](upstream/README.md). Open the matching numbered lesson below. Lesson directories retain their selected code samples. Check the [requirements](requirements.txt), [environment template](config/env.example), and [test catalog](tests/README.md) before running a sample.

- [00-course-setup](00-course-setup/README.md)
- [01-intro-to-ai-agents](01-intro-to-ai-agents/README.md)
- [02-explore-agentic-frameworks](02-explore-agentic-frameworks/README.md)
- [03-agentic-design-patterns](03-agentic-design-patterns/README.md)
- [04-tool-use](04-tool-use/README.md)
- [05-agentic-rag](05-agentic-rag/README.md)
- [06-building-trustworthy-agents](06-building-trustworthy-agents/README.md)
- [07-planning-design](07-planning-design/README.md)
- [08-multi-agent](08-multi-agent/README.md)
- [09-metacognition](09-metacognition/README.md)
- [10-ai-agents-production](10-ai-agents-production/README.md)
- [11-agentic-protocols](11-agentic-protocols/README.md)
- [12-context-engineering](12-context-engineering/README.md)
- [13-agent-memory](13-agent-memory/README.md)
- [14-microsoft-agent-framework](14-microsoft-agent-framework/README.md)
- [15-browser-use](15-browser-use/README.md)
- [16-deploying-scalable-agents](16-deploying-scalable-agents/README.md)
- [17-creating-local-ai-agents](17-creating-local-ai-agents/README.md)
- [18-securing-ai-agents](18-securing-ai-agents/README.md)
