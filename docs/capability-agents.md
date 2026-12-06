# CAP-AGENT-001 — model-backed role experiment

This adds a real Ollama HTTP adapter and a local-only-by-endpoint model-backed experiment alongside CAP-COORD-001. It is not an integration of the ChatGPT UI or its underlying weights. The same installed model serves each role in a fresh request. No model downloads, cloud API keys, shell execution or tool calls occur through this CLI. The operator must configure Ollama for offline operation and choose a genuinely local installed model; loopback alone cannot guarantee that the server itself never contacts cloud services.

## Run

Use Node 22+ and an already-installed small local model suitable for your hardware. Enable Ollama's local server on port 11434. For a local-only experiment disable cloud functionality in the server and optionally disconnect external networking. The API contract is documented at https://docs.ollama.com/api/chat.

```powershell
node --test capabilities/agents/agents.test.mjs
node capabilities/agents/cli.mjs YOUR_LOCAL_MODEL capability-memory agent-run-1
```

Use a new output directory. The CLI reads up to three reviewed, scoped lessons from private memory and passes only action/guidance plus the fixture skill to both variants. Review these before use; model input and output are untrusted, and the only accepted executable representation is a bounded box array passed to the existing mesh builder. No arbitrary instructions or generated code run.

## Experiment contract

Three public synthetic fixture descriptions, three calls per variant, same model/seed/options, 512 output tokens requested per call, fixed context window, alternate variant order. Single-agent control: draft, self-review, finalize. Role variant: planner, critic, executor. Both have the same task and skill/lesson context. Actual input tokens can differ; report measured provider token counts rather than assuming equal compute. A malformed or failed call stops that trial and is retained as an error. Incomplete paired data produces no aggregate gain. Reference coordinates are not passed as a separate field but the prompts explicitly specify the geometry. The existing evaluator compares the serialized OBJ geometry against the fixture reference. The 0/100 rubric is limited to bounds, silhouettes, connectivity, topology and triangle budget; it does not score aesthetics or complex creative modeling.

Artifacts: plan.json, per-variant OBJ files, result.json with scores, model outputs, reported model tags, token usage and evidence hashes. There is no automatic activation or memory writeback. These fixtures are public and overlap prior fixture families; they do not establish independent generalization.

## Verification limits

Mock-provider tests cover request contract, bounded responses, malformed output, geometry failures, equal call limits and incomplete runs. CI executes these tests without an LLM. Actual inference, local hardware performance and superiority of role separation remain unmeasured until the CLI runs on a real installed model. The current implementation does not support separately configured models per role, parallel agents, arbitrary tasks, or autonomous changes to skills. Review and consolidate earlier stacked PRs before merging this branch.
