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