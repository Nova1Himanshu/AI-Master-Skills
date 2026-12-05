# AI Brain V1 — operational preview

A consolidated offline-first capability engine built on the existing skill catalog. Requires Node.js 22+ and Git. The default demonstration needs no GPU, Python, Ollama, Blender or provider key. It does not retrain GPT or automatically discover novel improvements.

## Windows quick start (PowerShell)

Use a new checkout or a clean working tree; do not overwrite uncommitted changes.

```powershell
git clone --branch codex/ai-brain-v1 https://github.com/Nova1Himanshu/AI-Master-Skills.git
cd AI-Master-Skills
npm ci
npm run brain -- doctor
npm run validate
npm run index:check
npm test
npm run brain -- demo capability-runs/brain-demo
```

The demo runs two coordinated mesh tasks sharing local memory and a separate closed-loop learning benchmark. Inspect capability-runs/brain-demo/status.json, mesh-first/report.json, mesh-repeat/report.json, and learning/decision.json. Each run requires a fresh output path. A passing learning gate demonstrates a known union algorithm against a disconnected negative control, not superiority over the existing active recipe. No lessons are automatically promoted, and the repeated mesh task is not a causal test of memory benefits.

## Individual commands

```powershell
npm run brain -- mesh capabilities/coordinator/example.json capability-runs/memory capability-runs/mesh-1
npm run brain -- memory capability-runs/memory
npm run brain -- proposals capability-runs/memory capability-runs/proposals.json
npm run brain -- verify
```

For real model inference, first install Ollama separately, configure it for offline operation and load a suitable locally installed model. Start the local Ollama server, then substitute the installed model name:

```powershell
npm run brain -- agents YOUR_LOCAL_MODEL capability-runs/memory capability-runs/model-test-1
```

This explicit command may communicate with the locally configured Ollama server. It does not download models. The doctor only reports Node and host memory/CPU; it does not probe Ollama or GPU readiness. The agent benchmark compares two prompt workflows using the same model and measures token usage and procedural geometry. It does not establish independent multi-model intelligence or aesthetic quality. The operator is responsible for ensuring Ollama does not forward requests externally.

## Component references

- [3D benchmark](cap-3d-001.md)
- [Blender experiment](cap-3d-002.md)
- [Capability router](capability-router.md)
- [Experience store](capability-experience.md)
- [Learning gate](capability-learning.md)
- [Coordinator](capability-coordinator.md)
- [Model-backed experiment](capability-agents.md)

## Release review

The seven prior draft PRs are preserved. This branch contains their stacked changes and unified commands. The base CI now runs all existing offline test suites plus router/learning controls and the integration demo on Windows and Ubuntu. The Blender render workflow remains separate. Check results against this exact branch before merging.

Known gaps: no actual local LLM inference verified, no TripoSG neural inference, no independent sealed holdout, no authenticated approval mechanism, no automatic skill activation, no measured causal memory or multi-agent gain, and no cross-domain executor. The existing gate and experience hashes detect ordinary mismatches but are not cryptographic proof of independent evidence or reviewer authorization. Keep memory and real run outputs private; the CI artifacts contain only synthetic examples. Model and lesson text must never be treated as executable code.

Do not merge simply because the smoke tests pass. Review the full stacked diff, verify the release gate, run the live model experiment, inspect raw Blender and learning artifacts, and evaluate new tasks against a strong current baseline. A draft integration PR is a reviewable candidate, not a production release.
